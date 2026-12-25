/**
 * Google Apps Script for Kesireddy's Water Supply Booking Sheet
 *
 * Setup:
 * 1. Create a new Google Sheet named "Kesireddy Water Supply Bookings"
 * 2. Go to Extensions -> Apps Script
 * 3. Paste this entire file and save
 * 4. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL into `.env.local` as:
 *    GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

const HEADERS = [
  "Timestamp (IST)",
  "Reference ID",
  "Name",
  "Phone Number",
  "Address",
  "Tanker Size (Liters)",
  "Booking Type",
  "Frequency",
  "Notes",
  "Status",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.referenceId || "",
      data.name || "",
      "'" + (data.phone || ""),
      data.address || "",
      data.liters || "",
      data.bookingType || "",
      data.frequency || "",
      data.notes || "",
      data.status || "New",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, referenceId: data.referenceId || "" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "Kesireddy's Water Supply Booking Webhook" })
  ).setMimeType(ContentService.MimeType.JSON);
}
