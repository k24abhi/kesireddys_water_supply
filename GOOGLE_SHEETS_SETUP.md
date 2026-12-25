# Connecting Google Sheets for Automatic Tanker Bookings

Every booking submitted through the website form posts to `/api/bookings`, which validates the entries on the server and appends a new row to your Google Sheet automatically.

## Columns created automatically

- `Timestamp (IST)`
- `Reference ID`
- `Name`
- `Phone Number`
- `Address`
- `Tanker Size (Liters)` — `5000` or `10000`
- `Booking Type` — `One-time` or `Recurring`
- `Frequency` — `Single load`, `Daily`, `Alternate days`, or `Weekly`
- `Notes`
- `Status` — defaults to `New`

## Quick setup (about 2 minutes)

1. Open [Google Sheets](https://sheets.new) and name the sheet **Kesireddy Water Supply Bookings**.
2. Click **Extensions → Apps Script**.
3. Replace the starter code with the contents of [`google-apps-script.js`](./google-apps-script.js) and save.
4. Click **Deploy → New deployment**.
5. Choose type **Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Authorize the script when prompted and copy the generated Web app URL (`/exec`).
7. Copy `.env.example` to `.env.local` and paste the URL:
   ```env
   GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
8. Restart `npm run dev` (or redeploy on Vercel with the same environment variable).

## Updating the dummy phone numbers

Edit the `phones` array in [`src/lib/site.ts`](./src/lib/site.ts) once to update both dispatch numbers everywhere across the site.
