/**
 * ============================================================
 * BRAHMAPUTRA — Configuration File
 * ============================================================
 *
 * To connect Google Sheets, follow these 9 steps in README.md.
 * After setup, only ONE value needs to be pasted here:
 *   → APPS_SCRIPT_URL (your deployed Web App URL)
 *
 * The Google Sheet is created AUTOMATICALLY by the script.
 * You do NOT need to create a Sheet manually.
 * ============================================================
 */

const CONFIG = {

  // ── PASTE YOUR WEB APP URL HERE after Step 8 in README ────
  // Looks like: "https://script.google.com/macros/s/AKfycbx.../exec"
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyzHA_HLOGgwZPixiLbBym7A7GiJDYs8AiTeCvTWHkIsq68fiTMLtfLb7fllIBwInfIBg/exec",

  // ── Set this to true after pasting the URL above ──────────
  GOOGLE_SHEETS_ENABLED: true,

  // ── Store settings ─────────────────────────────────────────
  STORE_NAME:            "Brahmaputra",
  CURRENCY:              "₹",
  FREE_DELIVERY_ABOVE:   499,   // free delivery threshold in ₹

  // ── Debug mode — set true to see logs in browser console ──
  DEBUG: false,
};
