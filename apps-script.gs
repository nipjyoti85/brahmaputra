/**
 * ============================================================
 * BRAHMAPUTRA — Google Apps Script (Auto-Setup Backend)
 * ============================================================
 *
 * HOW TO USE (takes about 3 minutes):
 *
 * STEP 1 — Go to https://script.google.com
 * STEP 2 — Click "New project"
 * STEP 3 — Delete all existing code in the editor
 * STEP 4 — Paste THIS ENTIRE FILE
 * STEP 5 — Click the 💾 Save icon  (name it "Brahmaputra Backend")
 * STEP 6 — At the top, change the function dropdown to "setupSheet"
 *           then click ▶ Run
 *           → Approve the permissions popup (click "Advanced" → "Go to...")
 *           → It will CREATE your Google Sheet automatically!
 * STEP 7 — Click "Execution log" (bottom panel) — copy the Sheet URL shown
 * STEP 8 — Click Deploy → New Deployment → Web App
 *           Execute as: Me  |  Who has access: Anyone  → Deploy
 * STEP 9 — Copy the Web App URL and paste it into config.js
 * ============================================================
 */

// ── Configuration ─────────────────────────────────────────────
const SPREADSHEET_NAME = "Brahmaputra Orders";
const SHEET_TAB_NAME   = "Orders";

const COLUMN_HEADERS = [
  "Order ID",
  "Customer Name",
  "Phone",
  "Email",
  "Product Name",
  "Category",
  "Quantity",
  "Unit Price (₹)",
  "Item Total (₹)",
  "Order Total (₹)",
  "Payment Method",
  "Delivery Address",
  "Order Date & Time",
  "Status",
];

// ── STEP 6 function: run this ONCE to create your Google Sheet ─
function setupSheet() {
  const props = PropertiesService.getScriptProperties();

  // Check if sheet already created
  let spreadsheetId = props.getProperty("BRAHMAPUTRA_SHEET_ID");
  let ss;

  if (spreadsheetId) {
    try {
      ss = SpreadsheetApp.openById(spreadsheetId);
      Logger.log("✅ Sheet already exists: " + ss.getUrl());
    } catch (e) {
      spreadsheetId = null; // will recreate below
    }
  }

  if (!spreadsheetId) {
    // CREATE the spreadsheet
    ss = SpreadsheetApp.create(SPREADSHEET_NAME);
    props.setProperty("BRAHMAPUTRA_SHEET_ID", ss.getId());
    Logger.log("✅ Google Sheet CREATED!");
  }

  // Get or create the Orders tab
  let sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_TAB_NAME);
    // Delete the default Sheet1 if it exists
    const defaultSheet = ss.getSheetByName("Sheet1");
    if (defaultSheet) ss.deleteSheet(defaultSheet);
  }

  // Clear and re-add headers
  sheet.clearContents();
  sheet.appendRow(COLUMN_HEADERS);

  // Style the header row
  const headerRange = sheet.getRange(1, 1, 1, COLUMN_HEADERS.length);
  headerRange
    .setBackground("#0b5394")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setFontSize(10);

  // Freeze header row so it stays visible while scrolling
  sheet.setFrozenRows(1);

  // Auto-resize columns
  sheet.autoResizeColumns(1, COLUMN_HEADERS.length);

  // Add a summary tab
  let summarySheet = ss.getSheetByName("Summary");
  if (!summarySheet) {
    summarySheet = ss.insertSheet("Summary");
    summarySheet.appendRow(["Brahmaputra Orders — Summary"]);
    summarySheet.getRange("A1").setFontSize(14).setFontWeight("bold").setFontColor("#0b5394");
    summarySheet.appendRow([]);
    summarySheet.appendRow(["Total Orders",    `=COUNTA(Orders!A2:A)`]);
    summarySheet.appendRow(["Total Revenue ₹", `=SUM(Orders!J2:J)`]);
    summarySheet.appendRow(["COD Orders",      `=COUNTIF(Orders!K2:K,"Cash on Delivery")`]);
    summarySheet.appendRow(["UPI Orders",      `=COUNTIF(Orders!K2:K,"UPI Payment")`]);
    summarySheet.autoResizeColumns(1, 2);
  }

  // Move Orders tab to first position
  ss.setActiveSheet(sheet);
  ss.moveActiveSheet(1);

  const url = ss.getUrl();
  Logger.log("==============================================");
  Logger.log("✅ Setup complete!");
  Logger.log("📄 Your Google Sheet URL:");
  Logger.log(url);
  Logger.log("==============================================");
  Logger.log("Next: Deploy as Web App (see instructions above)");

  // Show a popup in the Apps Script editor
  SpreadsheetApp.openById(ss.getId()); // open to trigger UI
  return "Sheet ready: " + url;
}

// ── Handle incoming orders (POST from the website) ─────────────
function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);

    // Get the saved spreadsheet ID
    const props = PropertiesService.getScriptProperties();
    const sheetId = props.getProperty("BRAHMAPUTRA_SHEET_ID");

    if (!sheetId) {
      return jsonResponse({
        success: false,
        error: "Sheet not set up. Run setupSheet() first.",
      });
    }

    const ss    = SpreadsheetApp.openById(sheetId);
    const sheet = ss.getSheetByName(SHEET_TAB_NAME)
                  || ss.insertSheet(SHEET_TAB_NAME);

    // Add headers if somehow missing
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMN_HEADERS);
      sheet.getRange(1, 1, 1, COLUMN_HEADERS.length)
           .setBackground("#0b5394").setFontColor("#fff").setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      "dd/MM/yyyy HH:mm:ss"
    );

    // Write one row per cart item (makes filtering easy)
    payload.items.forEach(function (item) {
      sheet.appendRow([
        payload.orderId,          // Order ID
        payload.customerName,     // Customer Name
        payload.phone,            // Phone
        payload.email,            // Email
        item.name,                // Product Name
        item.category,            // Category
        item.quantity,            // Quantity
        item.price,               // Unit Price
        item.quantity * item.price, // Item Total
        payload.orderTotal,       // Order Total
        payload.paymentMethod,    // Payment Method
        payload.address,          // Delivery Address
        timestamp,                // Date & Time
        "Pending",                // Status
      ]);
    });

    // Highlight new rows alternately for readability
    const lastRow   = sheet.getLastRow();
    const firstNew  = lastRow - payload.items.length + 1;
    const rowColor  = (Math.floor(firstNew / 2)) % 2 === 0 ? "#f0f4ff" : "#ffffff";
    sheet.getRange(firstNew, 1, payload.items.length, COLUMN_HEADERS.length)
         .setBackground(rowColor);

    sheet.autoResizeColumns(1, COLUMN_HEADERS.length);

    return jsonResponse({
      success: true,
      orderId: payload.orderId,
      message: "Order saved to Google Sheet",
    });

  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}

// ── Health check — open the Web App URL in browser to verify ───
function doGet(e) {
  const props   = PropertiesService.getScriptProperties();
  const sheetId = props.getProperty("BRAHMAPUTRA_SHEET_ID");
  const status  = sheetId ? "✅ Ready — Sheet ID: " + sheetId : "⚠️ Run setupSheet() first";
  return ContentService.createTextOutput(
    "Brahmaputra Orders API\nStatus: " + status
  );
}

// ── Helper ─────────────────────────────────────────────────────
function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
