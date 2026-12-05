# Connecting NotunSkill Forms to Google Sheets

Both the **Contact Form** and the **Enrollment Modal** submit data to `/api/submit`, which forwards each submission to your Google Sheet via a Google Apps Script Web App.

## 3-Step Setup

1. **Create a Google Sheet**
   - Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet (e.g., `NotunSkill Leads`).
   - Optionally add headers in Row 1:
     `Timestamp | Type | Name | Phone | Email | Contact | Package | Price | Message | Language`

2. **Add the Apps Script**
   - In your Google Sheet, click **Extensions → Apps Script**.
   - Replace the default code with:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Type",
      "Name",
      "Phone",
      "Email",
      "Contact",
      "Package",
      "Price",
      "Message",
      "Language",
    ]);
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.type || "",
    data.name || "",
    data.phone || "",
    data.email || "",
    data.contact || "",
    data.packageName || "",
    data.packagePrice || "",
    data.message || "",
    data.language || "en",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

   - Click **Deploy → New deployment**.
   - Select **Web app**, set **Execute as: Me** and **Who has access: Anyone**.
   - Click **Deploy** and copy the **Web app URL**.

3. **Add the URL to `.env.local`**
   - Create `.env.local` in the project root (or copy `.env.example`):

```env
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYED_ID/exec
```

   - Restart `npm run dev` so Next.js loads the new environment variable.
