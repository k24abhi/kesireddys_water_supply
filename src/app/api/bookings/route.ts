import { NextResponse } from "next/server";

export interface BookingPayload {
  name: string;
  address: string;
  phone: string;
  liters: "5000" | "10000";
  bookingType: "One-time" | "Recurring";
  frequency?: string;
  notes?: string;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function createReferenceId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `KWS-${stamp}${rand}`;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body. Please check your entries and try again." },
      { status: 400 }
    );
  }

  const name = cleanText(body.name, 120);
  const address = cleanText(body.address, 400);
  const rawPhone = cleanText(body.phone, 24);
  const digitsOnly = rawPhone.replace(/\D/g, "");
  const liters = body.liters === "5000" || body.liters === "10000" ? body.liters : null;
  const bookingType =
    body.bookingType === "One-time" || body.bookingType === "Recurring"
      ? body.bookingType
      : null;
  const frequency =
    bookingType === "Recurring" ? cleanText(body.frequency, 40) || "Daily" : "Single load";
  const notes = cleanText(body.notes, 300);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit phone number." },
      { status: 400 }
    );
  }

  if (address.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Please enter the Hyderabad delivery address or landmark." },
      { status: 400 }
    );
  }

  if (!liters || !bookingType) {
    return NextResponse.json(
      { ok: false, error: "Please select both tanker size and booking type." },
      { status: 400 }
    );
  }

  const referenceId = createReferenceId();
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        mode: "unconfigured",
        error:
          "Google Sheets is not connected yet, so nothing was saved. Set GOOGLE_SHEETS_WEBHOOK_URL in your environment or call our dispatch lines directly.",
      },
      { status: 503 }
    );
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timestamp,
        referenceId,
        name,
        phone: rawPhone,
        address,
        liters: Number(liters),
        bookingType,
        frequency,
        notes,
        status: "New",
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not reach the booking sheet right now. Please try again or call dispatch directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "sheets",
      referenceId,
      message: `Booking logged to our dispatch sheet (${referenceId}). Our team will call ${rawPhone} to confirm delivery.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The booking sheet timed out. Please try again in a moment or call dispatch directly.",
      },
      { status: 504 }
    );
  }
}
