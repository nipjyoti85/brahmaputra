# 🌊 Brahmaputra — Online Marketplace

A fully responsive e-commerce website inspired by modern Indian online marketplaces,
celebrating the spirit of Northeast India.

---

## 📁 File Structure

```
brahmaputra/
├── index.html        ← Main webpage (open this in a browser)
├── styles.css        ← All CSS styles
├── app.js            ← JavaScript (products, cart, checkout logic)
├── config.js         ← ⚙️  EDIT THIS to connect Google Sheets
├── apps-script.gs    ← Paste this into Google Apps Script
└── README.md         ← This file
```

---

## 🚀 How to Run Locally

### Option 1 — Just open the file (quickest)
1. Double-click `index.html` — it opens directly in your browser.
2. Everything works offline **except** Google Sheets order saving.

### Option 2 — Use VS Code Live Server (recommended)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension (ritwickdey.liveserver)
3. Open the `brahmaputra` folder in VS Code
4. Right-click `index.html` → **Open with Live Server**
5. The site opens at `http://127.0.0.1:5500`

### Option 3 — Python simple server
```bash
# Python 3
cd path/to/brahmaputra
python -m http.server 8000
# Open http://localhost:8000
```

---

## ☁️ Google Sheets Setup — 9 Steps (Sheet is Created Automatically!)

> You do **NOT** need to create a Google Sheet manually.
> The script creates it for you in Step 6.

---

### Step 1 — Open Google Apps Script
Go to 👉 **[script.google.com](https://script.google.com)**
(sign in with your Google account)

---

### Step 2 — Create a New Project
Click **"New project"** (top left)

---

### Step 3 — Paste the Script
1. Delete ALL the existing code in the editor (Ctrl+A, Delete)
2. Open `apps-script.gs` from this folder
3. Copy everything (Ctrl+A, Ctrl+C)
4. Paste it into the Apps Script editor (Ctrl+V)

---

### Step 4 — Save the Project
Click the 💾 **Save** icon — name the project **"Brahmaputra Backend"**

---

### Step 5 — Select the Setup Function
At the top of the editor, find the function dropdown (it may say `doPost`).
Click it and select **`setupSheet`**

---

### Step 6 — Run setupSheet (Creates Your Google Sheet!)
Click the ▶ **Run** button.

The first time, Google asks for permissions:
- Click **"Review permissions"**
- Click **"Advanced"** (bottom left of the popup)
- Click **"Go to Brahmaputra Backend (unsafe)"**
- Click **"Allow"**

After running, click **"Execution log"** at the bottom.
You will see:
```
✅ Google Sheet CREATED!
📄 Your Google Sheet URL:
https://docs.google.com/spreadsheets/d/XXXXXX/edit
```
→ **Click that URL** to see your new Sheet with all columns and formatting already set up!

---

### Step 7 — Deploy as Web App
1. Click **Deploy** (top right) → **New Deployment**
2. Click the ⚙️ gear icon → select **"Web App"**
3. Fill in:
   - **Description:** Brahmaputra Orders API
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**
5. Google may ask permissions again — approve them
6. Copy the **Web App URL** shown (looks like `https://script.google.com/macros/s/AKfycbx.../exec`)

---

### Step 8 — Paste URL into config.js
Open `config.js` and change these two lines:

```js
APPS_SCRIPT_URL: "https://script.google.com/macros/s/YOUR_ID/exec",  // ← paste here
GOOGLE_SHEETS_ENABLED: true,   // ← change false to true
```

---

### Step 9 — Test It!
1. Open `index.html` in your browser
2. Add products to cart
3. Click Checkout → fill the form → Place Order
4. Open your Google Sheet — the order appears instantly! ✅

---

### What Your Google Sheet Will Look Like

| Order ID | Customer Name | Phone | Email | Product Name | Category | Qty | Unit Price | Item Total | Order Total | Payment | Address | Date & Time | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BRM4X2A | Rani Das | 9876543210 | rani@... | Assam Tea 500g | Grocery | 2 | ₹399 | ₹798 | ₹847 | COD | Guwahati... | 25/06/2025 14:30 | Pending |

A **Summary tab** is also created automatically showing total orders, revenue, COD vs UPI counts.

---

## 🌐 How to Deploy (Free Hosting)

### Option A — GitHub Pages
1. Create a free account at [github.com](https://github.com)
2. Create a new **public** repository
3. Upload all 5 files (`index.html`, `styles.css`, `app.js`, `config.js`, `apps-script.gs`)
4. Go to **Settings → Pages → Source: main branch / root**
5. Your site will be live at `https://YOUR_USERNAME.github.io/REPO_NAME`

### Option B — Netlify (drag & drop, no account needed)
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `brahmaputra` folder onto the page
3. Your site is live instantly at a random `.netlify.app` URL
4. Click **"Claim your site"** to get a custom subdomain

### Option C — Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` inside the folder and follow the prompts
3. Live at `https://your-project.vercel.app`

---

## 🛒 Features

| Feature | Status |
|---|---|
| 10 product categories | ✅ |
| 50 products (5 per category) | ✅ |
| Product cards with name, price, rating, description | ✅ |
| Add to cart / remove from cart | ✅ |
| Quantity increase / decrease | ✅ |
| Cart sidebar with live total | ✅ |
| Free delivery above ₹499 | ✅ |
| Checkout form with validation | ✅ |
| Cash on Delivery + UPI selection | ✹ |
| Google Sheets order saving | ✅ (needs setup) |
| Search + category filter | ✅ |
| Success confirmation screen | ✅ |
| Fully responsive (mobile/tablet/desktop) | ✅ |
| Works offline (no backend needed) | ✅ |

---

## ⚙️ Customisation

### Change store name / currency
Edit `config.js`:
```js
STORE_NAME: "Brahmaputra",
CURRENCY: "₹",
FREE_DELIVERY_ABOVE: 499,
```

### Add more products
Open `app.js` and add entries to the matching category's `products` array:
```js
{
  id: "elec-06",                          // unique ID
  name: "Smart Watch Pro",
  price: 2999,
  was:   3999,                            // original price (for discount %)
  desc:  "Health tracking, 7-day battery",
  rating: 4.3,
  reviews: 1200,
  emoji: "⌚",                            // displayed as the product image
  badge: "new",                           // hot | new | deal | local | bestseller
},
```

### Change colours
Open `styles.css` and edit the `:root` block at the top:
```css
:root {
  --primary:   #0b5394;   /* main blue  */
  --secondary: #e69011;   /* amber gold */
  --accent:    #1a7a4c;   /* green      */
}
```

---

## 🐛 Troubleshooting

| Problem | Fix |
|---|---|
| Cart disappears on refresh | Uses localStorage — check browser privacy settings |
| Google Sheets not receiving orders | Re-deploy the Apps Script (any code edit needs a new deployment) |
| "Access blocked" from Apps Script | Re-authorise — go to script.google.com and click Run on `doGet` |
| Fonts not loading | You need internet access for Google Fonts; offline mode uses system fonts |
| Images not showing | The site uses emoji as product images — they always work offline |

---

## 📄 Legal Notes

This is an **original creative work** — not a clone of any existing platform.
- No Amazon/Flipkart branding, logos, or assets are used.
- All product data is fictional and for demonstration purposes.
- The Brahmaputra name and river-wave logo are original.
- Before launching publicly, replace placeholder products with real inventory.

---

*Built with ❤️ for Northeast India — by developers who love the Brahmaputra.*
