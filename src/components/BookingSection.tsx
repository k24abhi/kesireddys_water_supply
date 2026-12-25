"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

type TankerSize = "5000" | "10000";
type BookingType = "One-time" | "Recurring";
type StatusKind = "ok" | "warn" | "err" | null;

interface FieldErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export function BookingSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [liters, setLiters] = useState<TankerSize>("10000");
  const [bookingType, setBookingType] = useState<BookingType>("One-time");
  const [frequency, setFrequency] = useState("Daily");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusKind, setStatusKind] = useState<StatusKind>(null);
  const [statusMessage, setStatusMessage] = useState("");

  // Allow fleet lane buttons to preselect tanker capacity cleanly.
  useEffect(() => {
    const handleSelectSize = (event: Event) => {
      const customEvent = event as CustomEvent<TankerSize>;
      if (customEvent.detail === "5000" || customEvent.detail === "10000") {
        setLiters(customEvent.detail);
      }
    };

    window.addEventListener("kws:select-liters", handleSelectSize);
    return () => window.removeEventListener("kws:select-liters", handleSelectSize);
  }, []);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (address.trim().length < 8) {
      nextErrors.address = "Enter the delivery address or landmark in Hyderabad.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusKind(null);
    setStatusMessage("");

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidId = nextErrors.name
        ? "booking-name"
        : nextErrors.phone
          ? "booking-phone"
          : "booking-address";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          liters,
          bookingType,
          frequency: bookingType === "Recurring" ? frequency : "Single load",
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        mode?: string;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatusKind("ok");
        setStatusMessage(
          data.message || "Your booking has been logged to our dispatch sheet."
        );
        setName("");
        setPhone("");
        setAddress("");
        setNotes("");
      } else if (data.mode === "unconfigured") {
        setStatusKind("warn");
        setStatusMessage(
          data.error ||
            "Google Sheets is not connected yet, so nothing was sent. Call our dispatch lines to book immediately."
        );
      } else {
        setStatusKind("err");
        setStatusMessage(
          data.error ||
            "We could not save your booking right now. Please try again or call dispatch."
        );
      }
    } catch {
      setStatusKind("err");
      setStatusMessage(
        "Network error while submitting. Please check your connection or call dispatch directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="book" className="section section--band" aria-labelledby="book-heading">
      <div className="container">
        <div className="booking-grid">
          <div className="booking-info">
            <h2 id="book-heading">Book a tanker</h2>
            <p className="booking-info__lead">
              Fill in your delivery details to append the order straight to our
              Google Sheet dispatch log.
            </p>

            <div className="dispatch-lines" aria-label="Direct dispatch phone numbers">
              {SITE_CONFIG.phones.map((item) => (
                <a key={item.href} href={item.href} className="dispatch-line">
                  <span className="dispatch-line__label">{item.note}</span>
                  <span className="dispatch-line__number">{item.label}</span>
                </a>
              ))}
            </div>

            <p className="booking-note">
              Serving commercial establishments and HMWSSB-coordinated supply across
              Hyderabad. Replace the placeholder phone numbers above in{" "}
              <code>src/lib/site.ts</code> before launch.
            </p>
          </div>

          <div className="clear-panel booking-panel">
            <form
              className="booking-form"
              onSubmit={handleSubmit}
              noValidate
              data-endpoint="/api/bookings"
            >
              <div className="form-row">
                <div className="field">
                  <label htmlFor="booking-name" className="field__label">
                    Name
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Full name"
                    className="field__control"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "booking-name-error" : undefined}
                  />
                  <span id="booking-name-error" className="field__error" role="alert">
                    {errors.name || ""}
                  </span>
                </div>

                <div className="field">
                  <label htmlFor="booking-phone" className="field__label">
                    Phone number
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="+91 98480 00001"
                    className="field__control"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                  />
                  <span id="booking-phone-error" className="field__error" role="alert">
                    {errors.phone || ""}
                  </span>
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-address" className="field__label">
                  Delivery address
                </label>
                <textarea
                  id="booking-address"
                  name="address"
                  autoComplete="street-address"
                  required
                  placeholder="Building name, street, area, and landmark in Hyderabad"
                  className="field__control"
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    if (errors.address) {
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? "booking-address-error" : undefined}
                />
                <span id="booking-address-error" className="field__error" role="alert">
                  {errors.address || ""}
                </span>
              </div>

              <div className="form-row">
                <div className="field">
                  <span className="field__label" id="liters-label">
                    Tanker size
                  </span>
                  <div
                    className="segmented"
                    role="group"
                    aria-labelledby="liters-label"
                  >
                    <button
                      type="button"
                      className="segmented__btn"
                      aria-pressed={liters === "5000"}
                      onClick={() => setLiters("5000")}
                    >
                      5,000 liters
                    </button>
                    <button
                      type="button"
                      className="segmented__btn"
                      aria-pressed={liters === "10000"}
                      onClick={() => setLiters("10000")}
                    >
                      10,000 liters
                    </button>
                  </div>
                </div>

                <div className="field">
                  <span className="field__label" id="type-label">
                    Booking type
                  </span>
                  <div
                    className="segmented"
                    role="group"
                    aria-labelledby="type-label"
                  >
                    <button
                      type="button"
                      className="segmented__btn"
                      aria-pressed={bookingType === "One-time"}
                      onClick={() => setBookingType("One-time")}
                    >
                      One-time
                    </button>
                    <button
                      type="button"
                      className="segmented__btn"
                      aria-pressed={bookingType === "Recurring"}
                      onClick={() => setBookingType("Recurring")}
                    >
                      Recurring
                    </button>
                  </div>
                </div>
              </div>

              {bookingType === "Recurring" && (
                <div className="field">
                  <label htmlFor="booking-frequency" className="field__label">
                    Delivery frequency
                  </label>
                  <select
                    id="booking-frequency"
                    name="frequency"
                    className="field__control"
                    value={frequency}
                    onChange={(event) => setFrequency(event.target.value)}
                  >
                    <option value="Daily">Daily</option>
                    <option value="Alternate days">Alternate days</option>
                    <option value="Weekly">Weekly</option>
                  </select>
                </div>
              )}

              <div className="field">
                <label htmlFor="booking-notes" className="field__label">
                  Notes (optional)
                </label>
                <input
                  id="booking-notes"
                  name="notes"
                  type="text"
                  placeholder="Preferred time window, gate access, or HMWSSB reference"
                  className="field__control"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={submitting}
                >
                  {submitting && (
                    <Loader2 size={16} aria-hidden="true" className="animate-spin" />
                  )}
                  {submitting ? "Submitting…" : "Submit booking"}
                </button>
                <span className="form-hint">
                  Logs to Google Sheets automatically when connected
                </span>
              </div>

              {statusKind && statusMessage && (
                <div
                  className={`form-status form-status--${statusKind}`}
                  role={statusKind === "err" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
