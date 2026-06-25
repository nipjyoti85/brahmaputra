/* ============================================================
   BRAHMAPUTRA - Main Application Script
   ============================================================ */

// ── Product Catalogue ────────────────────────────────────────
const CATALOGUE = [
  {
    id: "electronics",
    name: "Electronics",
    emoji: "💻",
    bgColor: "#dbeafe",
    navColor: "#1a6b9a",
    products: [
      {
        id: "elec-01", name: "Smart LED TV 43\"", price: 32999, was: 41990,
        desc: "Full HD display with built-in WiFi, smart streaming apps & voice control",
        rating: 4.4, reviews: 2341, emoji: "📺", badge: "bestseller",
      },
      {
        id: "elec-02", name: "Wireless Bluetooth Earbuds", price: 1299, was: 1999,
        desc: "True wireless stereo, 30hr battery life, IPX5 water resistance",
        rating: 4.3, reviews: 5892, emoji: "🎧", badge: "hot",
      },
      {
        id: "elec-03", name: "Adjustable Laptop Stand", price: 899, was: 1299,
        desc: "Ergonomic aluminium stand, 6 adjustable heights, foldable design",
        rating: 4.5, reviews: 1203, emoji: "💻", badge: "deal",
      },
      {
        id: "elec-04", name: "65W USB-C Fast Charger", price: 599, was: 799,
        desc: "GaN technology, charges phone & laptop simultaneously",
        rating: 4.2, reviews: 3110, emoji: "⚡", badge: "new",
      },
      {
        id: "elec-05", name: "20000mAh Power Bank", price: 1499, was: 1999,
        desc: "Dual USB + USB-C output, LED battery indicator, airline-safe",
        rating: 4.6, reviews: 4780, emoji: "🔋", badge: "bestseller",
      },
    ],
  },
  {
    id: "fashion",
    name: "Fashion",
    emoji: "👗",
    bgColor: "#fce7f3",
    navColor: "#c5456a",
    products: [
      {
        id: "fash-01", name: "Men's Cotton Kurta", price: 799, was: 1299,
        desc: "Premium cotton fabric, traditional Indian design, machine washable",
        rating: 4.3, reviews: 1890, emoji: "👘", badge: "deal",
      },
      {
        id: "fash-02", name: "Women's Silk Saree", price: 2499, was: 3499,
        desc: "Pure silk with zari border, vibrant colours, blouse piece included",
        rating: 4.7, reviews: 982, emoji: "🥻", badge: "bestseller",
      },
      {
        id: "fash-03", name: "Kids' T-Shirt Pack (3 pcs)", price: 549, was: 799,
        desc: "100% cotton, colourfast printing, sizes 2–14 years available",
        rating: 4.2, reviews: 3200, emoji: "👕", badge: "deal",
      },
      {
        id: "fash-04", name: "Men's Formal Shirt", price: 999, was: 1499,
        desc: "Wrinkle-resistant poly-cotton blend, full sleeves, slim fit",
        rating: 4.1, reviews: 2150, emoji: "👔", badge: "new",
      },
      {
        id: "fash-05", name: "Women's Ethnic Kurti", price: 1199, was: 1799,
        desc: "Rayon fabric, block print, A-line fit, sizes XS–3XL",
        rating: 4.5, reviews: 3340, emoji: "👗", badge: "hot",
      },
    ],
  },
  {
    id: "grocery",
    name: "Grocery",
    emoji: "🛒",
    bgColor: "#dcfce7",
    navColor: "#2d8f4e",
    products: [
      {
        id: "groc-01", name: "Assam Premium Tea 500g", price: 399, was: 449,
        desc: "First-flush Assam CTC tea, strong malty flavour, direct from gardens",
        rating: 4.8, reviews: 7820, emoji: "🍵", badge: "local",
      },
      {
        id: "groc-02", name: "Organic Rice 5kg", price: 549, was: 649,
        desc: "Hand-pounded aromatic rice, pesticide-free, straight from Assam farms",
        rating: 4.4, reviews: 2104, emoji: "🌾", badge: "local",
      },
      {
        id: "groc-03", name: "Cold Pressed Mustard Oil 1L", price: 299, was: 349,
        desc: "Kachi ghani pure mustard oil, preservative-free, traditional extraction",
        rating: 4.5, reviews: 4510, emoji: "🫙", badge: "deal",
      },
      {
        id: "groc-04", name: "Mixed Nuts & Dry Fruits 500g", price: 649, was: 799,
        desc: "Premium almonds, cashews, raisins & pistachios in resealable pouch",
        rating: 4.3, reviews: 1780, emoji: "🥜", badge: "new",
      },
      {
        id: "groc-05", name: "Organic Forest Honey 500g", price: 449, was: 499,
        desc: "Raw, unfiltered honey from Northeast India forests, no added sugar",
        rating: 4.7, reviews: 3300, emoji: "🍯", badge: "local",
      },
    ],
  },
  {
    id: "home-kitchen",
    name: "Home & Kitchen",
    emoji: "🍳",
    bgColor: "#ffedd5",
    navColor: "#c2660a",
    products: [
      {
        id: "home-01", name: "Non-Stick Cookware Set (5 pcs)", price: 1899, was: 2799,
        desc: "PFOA-free coating, induction compatible, tempered glass lids",
        rating: 4.4, reviews: 2890, emoji: "🍳", badge: "hot",
      },
      {
        id: "home-02", name: "Bamboo Chopping Board", price: 399, was: 549,
        desc: "Eco-friendly, knife-friendly surface, anti-bacterial natural bamboo",
        rating: 4.3, reviews: 1450, emoji: "🎋", badge: "local",
      },
      {
        id: "home-03", name: "Stainless Steel Water Bottle 1L", price: 349, was: 499,
        desc: "Double-wall insulated, keeps cold 24hr/hot 12hr, leak-proof cap",
        rating: 4.6, reviews: 5100, emoji: "🍶", badge: "bestseller",
      },
      {
        id: "home-04", name: "Electric Kettle 1.5L", price: 899, was: 1199,
        desc: "1500W fast boil, auto shut-off, concealed heating element",
        rating: 4.5, reviews: 3340, emoji: "🫖", badge: "deal",
      },
      {
        id: "home-05", name: "Aluminium Pressure Cooker 5L", price: 1299, was: 1699,
        desc: "ISI-marked, multi-layer safety valve, suitable for all cooktops",
        rating: 4.4, reviews: 2200, emoji: "🥘", badge: "new",
      },
    ],
  },
  {
    id: "beauty",
    name: "Beauty & Personal Care",
    emoji: "💄",
    bgColor: "#f3e8ff",
    navColor: "#7c3aed",
    products: [
      {
        id: "beau-01", name: "Herbal Face Wash 150ml", price: 249, was: 349,
        desc: "Neem & turmeric formula, gentle for all skin types, SLS-free",
        rating: 4.3, reviews: 4200, emoji: "🧴", badge: "deal",
      },
      {
        id: "beau-02", name: "Coconut Hair Oil 500ml", price: 199, was: 299,
        desc: "Cold-pressed virgin coconut, with curry leaf & amla extracts",
        rating: 4.5, reviews: 6780, emoji: "🥥", badge: "bestseller",
      },
      {
        id: "beau-03", name: "Organic Aloe Vera Gel 200g", price: 179, was: 249,
        desc: "99% pure aloe vera, soothes sunburn, doubles as hair gel",
        rating: 4.4, reviews: 3890, emoji: "🌿", badge: "new",
      },
      {
        id: "beau-04", name: "Activated Charcoal Face Mask", price: 299, was: 449,
        desc: "Deep pore cleansing, kaolin clay + charcoal, 10 single-use sheets",
        rating: 4.2, reviews: 1980, emoji: "✨", badge: "hot",
      },
      {
        id: "beau-05", name: "Herbal Shampoo 400ml", price: 349, was: 499,
        desc: "Shikakai & bhringraj blend, sulfate-free, reduces hair fall",
        rating: 4.3, reviews: 2540, emoji: "🧖", badge: "deal",
      },
    ],
  },
  {
    id: "books",
    name: "Books",
    emoji: "📚",
    bgColor: "#fef9c3",
    navColor: "#92400e",
    products: [
      {
        id: "book-01", name: "The Art of Thinking Clearly", price: 399, was: 499,
        desc: "By Rolf Dobelli — 99 cognitive biases that stop you from thinking smart",
        rating: 4.5, reviews: 3120, emoji: "🧠", badge: "bestseller",
      },
      {
        id: "book-02", name: "Atomic Habits", price: 499, was: 599,
        desc: "By James Clear — Build good habits, break bad ones, transform your life",
        rating: 4.8, reviews: 9210, emoji: "⚛️", badge: "hot",
      },
      {
        id: "book-03", name: "Assam: History & Culture", price: 349, was: 449,
        desc: "Illustrated guide to Assam's rich heritage, tribes, festivals & cuisine",
        rating: 4.6, reviews: 780, emoji: "📜", badge: "local",
      },
      {
        id: "book-04", name: "Python Programming Complete Guide", price: 549, was: 699,
        desc: "Beginner to advanced, 500+ exercises, real-world project-based learning",
        rating: 4.4, reviews: 2890, emoji: "🐍", badge: "new",
      },
      {
        id: "book-05", name: "Northeast India Travel Guide", price: 299, was: 399,
        desc: "Hidden gems, trekking routes, festivals & local food — 7 states covered",
        rating: 4.5, reviews: 1100, emoji: "🗺️", badge: "local",
      },
    ],
  },
  {
    id: "toys-baby",
    name: "Toys & Baby",
    emoji: "🧸",
    bgColor: "#fee2e2",
    navColor: "#b91c1c",
    products: [
      {
        id: "toys-01", name: "Educational Building Blocks 100 pcs", price: 699, was: 999,
        desc: "BPA-free plastic, STEM learning, compatible with major block brands",
        rating: 4.5, reviews: 2780, emoji: "🧱", badge: "bestseller",
      },
      {
        id: "toys-02", name: "Baby Soft Toy Gift Set", price: 499, was: 699,
        desc: "Set of 3 plush animals, hypoallergenic stuffing, washable, 0–3 yrs",
        rating: 4.7, reviews: 1560, emoji: "🧸", badge: "new",
      },
      {
        id: "toys-03", name: "Kids' Drawing & Art Kit", price: 399, was: 549,
        desc: "120 pcs — crayons, sketch pens, watercolours & acrylic paints",
        rating: 4.4, reviews: 2100, emoji: "🎨", badge: "deal",
      },
      {
        id: "toys-04", name: "Remote Control Stunt Car", price: 899, was: 1299,
        desc: "2.4GHz RC, 360° rotations, rechargeable battery, 50m range",
        rating: 4.3, reviews: 1890, emoji: "🚗", badge: "hot",
      },
      {
        id: "toys-05", name: "Baby Bath Essentials Kit", price: 649, was: 849,
        desc: "6-piece set: tub, thermometer, soft sponge, baby soap & shampoo",
        rating: 4.6, reviews: 1340, emoji: "🛁", badge: "new",
      },
    ],
  },
  {
    id: "sports",
    name: "Sports & Fitness",
    emoji: "🏋️",
    bgColor: "#d1fae5",
    navColor: "#065f46",
    products: [
      {
        id: "sprt-01", name: "Anti-Slip Yoga Mat 6mm", price: 799, was: 999,
        desc: "TPE foam, non-toxic, excellent grip, includes carrying strap & bag",
        rating: 4.5, reviews: 4230, emoji: "🧘", badge: "bestseller",
      },
      {
        id: "sprt-02", name: "Resistance Bands Set (5 levels)", price: 499, was: 699,
        desc: "Natural latex, door anchor + handles included, full-body workout",
        rating: 4.4, reviews: 3110, emoji: "💪", badge: "deal",
      },
      {
        id: "sprt-03", name: "Cast Iron Dumbbell Pair 5kg", price: 1299, was: 1799,
        desc: "Rubber-coated ends, ergonomic grip handle, rust-resistant coating",
        rating: 4.6, reviews: 2890, emoji: "🏋️", badge: "hot",
      },
      {
        id: "sprt-04", name: "Speed Jump Rope", price: 299, was: 399,
        desc: "Adjustable steel cable, ball-bearing handles, calorie counter app",
        rating: 4.3, reviews: 1780, emoji: "🪢", badge: "new",
      },
      {
        id: "sprt-05", name: "Sports Water Bottle 1L", price: 349, was: 499,
        desc: "BPA-free Tritan, flip-top leak-proof lid, graduated measurements",
        rating: 4.4, reviews: 3560, emoji: "💧", badge: "deal",
      },
    ],
  },
  {
    id: "mobile-accessories",
    name: "Mobile Accessories",
    emoji: "📱",
    bgColor: "#e2e8f0",
    navColor: "#334155",
    products: [
      {
        id: "mob-01", name: "Tempered Glass Screen Protector", price: 149, was: 249,
        desc: "9H hardness, oleophobic coating, fits most popular phone models",
        rating: 4.2, reviews: 8100, emoji: "📱", badge: "deal",
      },
      {
        id: "mob-02", name: "Premium Shockproof Phone Case", price: 299, was: 449,
        desc: "Military-grade drop protection, raised bezels, wireless-charging compatible",
        rating: 4.4, reviews: 5230, emoji: "🛡️", badge: "bestseller",
      },
      {
        id: "mob-03", name: "Universal Car Phone Mount", price: 399, was: 599,
        desc: "One-touch lock, 360° rotation, fits windshield & AC vent",
        rating: 4.3, reviews: 3890, emoji: "🚗", badge: "new",
      },
      {
        id: "mob-04", name: "10W Wireless Charging Pad", price: 699, was: 999,
        desc: "Qi-certified, fast charge for iPhone & Android, non-slip surface",
        rating: 4.5, reviews: 2670, emoji: "⚡", badge: "hot",
      },
      {
        id: "mob-05", name: "Bluetooth Car Speaker FM", price: 849, was: 1299,
        desc: "Hands-free calling, FM transmitter, USB port, 10hr battery",
        rating: 4.2, reviews: 1980, emoji: "🔊", badge: "deal",
      },
    ],
  },
  {
    id: "local-assam",
    name: "Local Assam Products",
    emoji: "🌿",
    bgColor: "#fef9c3",
    navColor: "#78350f",
    products: [
      {
        id: "assm-01", name: "Assam Muga Silk Fabric (1m)", price: 1299, was: 1499,
        desc: "Authentic golden muga silk, GI-tagged, woven by master artisans",
        rating: 4.8, reviews: 540, emoji: "🧵", badge: "local",
      },
      {
        id: "assm-02", name: "Handmade Cane Bamboo Basket", price: 599, was: 699,
        desc: "100% natural bamboo, traditional Assamese weave, multipurpose storage",
        rating: 4.6, reviews: 780, emoji: "🧺", badge: "local",
      },
      {
        id: "assm-03", name: "Traditional Assamese Gamosa", price: 249, was: 299,
        desc: "Handwoven cotton, red-bordered, used in festivals & as gifting cloth",
        rating: 4.7, reviews: 1120, emoji: "🎀", badge: "local",
      },
      {
        id: "assm-04", name: "Assam Lemon Tea (250g)", price: 199, was: 249,
        desc: "Garden-fresh CTC tea with natural lemon extract, refreshing taste",
        rating: 4.5, reviews: 2340, emoji: "🍋", badge: "local",
      },
      {
        id: "assm-05", name: "Handcrafted Cane Chair", price: 3499, was: 4499,
        desc: "Artisan-made split-cane chair, natural finish, supports rural craftsmen",
        rating: 4.9, reviews: 320, emoji: "🪑", badge: "local",
      },
    ],
  },
];

// ── Cart State ────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem("brahmaputra_cart") || "[]");

// ── Helpers ───────────────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function saveCart() {
  localStorage.setItem("brahmaputra_cart", JSON.stringify(cart));
}

function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function discount(price, was) {
  return Math.round(((was - price) / was) * 100);
}

function generateOrderId() {
  return "BRM" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
}

function starsHTML(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function showToast(msg, type = "") {
  const t = $("#toast");
  t.textContent = msg;
  t.className = "toast" + (type ? " " + type : "");
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

// ── Render helpers ────────────────────────────────────────────
function badgeHTML(badge) {
  if (!badge) return "";
  const labels = {
    hot: "🔥 Hot",
    new: "New",
    deal: "Deal",
    local: "Local",
    bestseller: "Best Seller",
  };
  return `<span class="p-badge badge-${badge}">${labels[badge] || badge}</span>`;
}

function productCardHTML(p, catName, catBg) {
  const off = discount(p.price, p.was);
  const inCart = cart.some((c) => c.id === p.id);
  return `
    <div class="product-card" data-id="${p.id}">
      ${badgeHTML(p.badge)}
      <div class="product-img-box" style="background:${catBg}">${p.emoji}</div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating">
          <span class="stars" title="${p.rating}">${starsHTML(p.rating)}</span>
          <span class="rating-val">${p.rating}</span>
          <span class="rating-count">(${p.reviews.toLocaleString("en-IN")})</span>
        </div>
        <div class="product-price">
          <span class="price-now">${formatPrice(p.price)}</span>
          <span class="price-was">${formatPrice(p.was)}</span>
          <span class="price-off">${off}% off</span>
        </div>
        <button class="btn-add-cart ${inCart ? "in-cart" : ""}"
                onclick="handleAddToCart('${p.id}', this)"
                data-catname="${catName}">
          ${inCart ? "✔ Added" : "🛒 Add to Cart"}
        </button>
      </div>
    </div>`;
}

// ── Build the page ────────────────────────────────────────────
function buildNavLinks() {
  const nav = $("#categoryNav");
  nav.innerHTML = CATALOGUE.map(
    (c) =>
      `<span class="nav-link" data-catid="${c.id}" onclick="scrollToSection('${c.id}')">
         <span class="cat-emoji">${c.emoji}</span>${c.name}
       </span>`
  ).join("");
}

function buildSearchSelect() {
  const sel = $("#searchCategory");
  sel.innerHTML =
    '<option value="">All Categories</option>' +
    CATALOGUE.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");
}

function buildCategories() {
  const grid = $("#categoriesGrid");
  grid.innerHTML = CATALOGUE.map(
    (c) =>
      `<div class="cat-card" data-catid="${c.id}" onclick="scrollToSection('${c.id}')">
         <div class="cat-icon-wrap" style="background:${c.bgColor}">${c.emoji}</div>
         <div class="cat-name">${c.name}</div>
         <div class="cat-sub">${c.products.length} products</div>
       </div>`
  ).join("");
}

function buildProducts() {
  const main = $("#productSections");
  main.innerHTML = CATALOGUE.map(
    (cat) =>
      `<section class="section-wrap" id="section-${cat.id}">
        <div class="container">
          <div class="section-title-row">
            <h2 class="section-heading">
              <span class="s-icon">${cat.emoji}</span>${cat.name}
            </h2>
          </div>
          <div class="section-bar"></div>
          <div class="products-grid" id="grid-${cat.id}">
            ${cat.products.map((p) => productCardHTML(p, cat.name, cat.bgColor)).join("")}
          </div>
        </div>
      </section>`
  ).join("");
}

function scrollToSection(catId) {
  const el = document.getElementById("section-" + catId);
  if (el) {
    const offset = 130;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

// ── Search ────────────────────────────────────────────────────
function handleSearch(e) {
  if (e) e.preventDefault();
  const query    = ($("#searchInput").value || "").trim().toLowerCase();
  const filterCat = $("#searchCategory").value;
  const infoEl   = $("#searchInfo");

  if (!query && !filterCat) {
    // Reset — show everything
    CATALOGUE.forEach((cat) => {
      const sec = document.getElementById("section-" + cat.id);
      if (sec) sec.style.display = "";
      const grid = document.getElementById("grid-" + cat.id);
      if (grid)
        grid.innerHTML = cat.products
          .map((p) => productCardHTML(p, cat.name, cat.bgColor))
          .join("");
    });
    infoEl.textContent = "";
    return;
  }

  let totalFound = 0;

  CATALOGUE.forEach((cat) => {
    const sec = document.getElementById("section-" + cat.id);
    if (!sec) return;

    // Skip entire category if a different one is selected
    if (filterCat && cat.id !== filterCat) {
      sec.style.display = "none";
      return;
    }

    const matched = cat.products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query)
    );

    if (matched.length === 0) {
      sec.style.display = "none";
    } else {
      sec.style.display = "";
      totalFound += matched.length;
      const grid = document.getElementById("grid-" + cat.id);
      grid.innerHTML = matched
        .map((p) => productCardHTML(p, cat.name, cat.bgColor))
        .join("");
    }
  });

  infoEl.innerHTML = totalFound
    ? `Showing <strong>${totalFound}</strong> result${totalFound !== 1 ? "s" : ""} for "<strong>${query || filterCat}</strong>"`
    : `<span style="color:var(--danger)">No products found. <a href="#" onclick="clearSearch()" style="color:var(--primary)">Clear search</a></span>`;
}

function clearSearch() {
  $("#searchInput").value = "";
  $("#searchCategory").value = "";
  handleSearch(null);
  return false;
}

// ── Cart ──────────────────────────────────────────────────────
function handleAddToCart(productId, btn) {
  // Find product in catalogue
  let product = null;
  let catName = "";
  for (const cat of CATALOGUE) {
    const found = cat.products.find((p) => p.id === productId);
    if (found) {
      product = found;
      catName = cat.name;
      break;
    }
  }
  if (!product) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty += 1;
    showToast(`${product.name} — quantity updated`, "info");
  } else {
    cart.push({ ...product, catName, qty: 1 });
    showToast(`${product.name} added to cart 🛒`, "success");
  }

  saveCart();
  updateCartBadge();
  renderCartSidebar();

  if (btn) {
    btn.textContent = "✔ Added";
    btn.classList.add("in-cart");
  }
}

function removeFromCart(productId) {
  cart = cart.filter((c) => c.id !== productId);
  saveCart();
  updateCartBadge();
  renderCartSidebar();

  // Update any visible product card button
  const btn = document.querySelector(`.product-card[data-id="${productId}"] .btn-add-cart`);
  if (btn) {
    btn.textContent = "🛒 Add to Cart";
    btn.classList.remove("in-cart");
  }
  showToast("Item removed from cart");
}

function changeQty(productId, delta) {
  const item = cart.find((c) => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCartSidebar();
}

function clearCart() {
  if (!cart.length) return;
  if (!confirm("Remove all items from cart?")) return;
  cart = [];
  saveCart();
  updateCartBadge();
  renderCartSidebar();
  // Reset all card buttons
  $$(".btn-add-cart.in-cart").forEach((b) => {
    b.textContent = "🛒 Add to Cart";
    b.classList.remove("in-cart");
  });
  showToast("Cart cleared");
}

function cartTotal() {
  return cart.reduce((s, c) => s + c.price * c.qty, 0);
}

function cartCount() {
  return cart.reduce((s, c) => s + c.qty, 0);
}

function updateCartBadge() {
  const n = cartCount();
  const badge = $("#cartBadge");
  badge.textContent = n;
  badge.style.display = n ? "flex" : "none";
}

function renderCartSidebar() {
  const list = $("#cartItemsList");
  const footer = $("#cartFoot");

  if (!cart.length) {
    list.innerHTML = `
      <div class="cart-empty-state">
        <div class="ce-icon">🛒</div>
        <p>Your cart is empty</p>
        <small>Add products to get started</small>
      </div>`;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "";

  list.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="ci-img" style="background:${getCatBg(item.id)}">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name" title="${item.name}">${item.name}</div>
        <div class="ci-cat">${item.catName}</div>
        <div class="ci-price">${formatPrice(item.price * item.qty)}</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
    </div>`
    )
    .join("");

  const total = cartTotal();
  const delivery = total >= CONFIG.FREE_DELIVERY_ABOVE ? 0 : 49;
  const subtotal = total;

  $("#cartSubtotal").textContent = formatPrice(subtotal);
  $("#cartDelivery").textContent = delivery === 0 ? "FREE" : formatPrice(delivery);
  $("#cartTotal").textContent = formatPrice(subtotal + delivery);

  const freeRow = $("#cartFreeDelivery");
  if (delivery === 0) {
    freeRow.textContent = "🎉 Free delivery applied!";
    freeRow.style.display = "";
  } else {
    const needed = CONFIG.FREE_DELIVERY_ABOVE - total;
    freeRow.textContent = `Add ${formatPrice(needed)} more for FREE delivery`;
    freeRow.style.display = "";
  }
}

function getCatBg(productId) {
  for (const cat of CATALOGUE) {
    if (cat.products.find((p) => p.id === productId)) return cat.bgColor;
  }
  return "#f0f0f0";
}

// ── Cart sidebar open/close ───────────────────────────────────
function openCart() {
  $("#cartOverlay").classList.add("open");
  $("#cartSidebar").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#cartOverlay").classList.remove("open");
  $("#cartSidebar").classList.remove("open");
  document.body.style.overflow = "";
}

// ── Checkout ──────────────────────────────────────────────────
function openCheckout() {
  if (!cart.length) {
    showToast("Your cart is empty!", "error");
    return;
  }
  closeCart();
  renderOrderSummary();
  $("#checkoutModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  $("#checkoutModal").classList.remove("open");
  document.body.style.overflow = "";
}

function renderOrderSummary() {
  const el = $("#orderSummaryItems");
  el.innerHTML = cart
    .map(
      (item) =>
        `<div class="os-item-row">
          <span>${item.name} × ${item.qty}</span>
          <span>${formatPrice(item.price * item.qty)}</span>
        </div>`
    )
    .join("");

  const total = cartTotal();
  const delivery = total >= CONFIG.FREE_DELIVERY_ABOVE ? 0 : 49;
  $("#orderSummaryTotal").textContent = formatPrice(total + delivery);
}

function selectPayment(method) {
  $$(".payment-opt").forEach((el) => el.classList.remove("selected"));
  const chosen = document.querySelector(`.payment-opt[data-method="${method}"]`);
  if (chosen) chosen.classList.add("selected");
  const radio = document.querySelector(`input[name="payment"][value="${method}"]`);
  if (radio) radio.checked = true;
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name    = $("#co-name").value.trim();
  const phone   = $("#co-phone").value.trim();
  const email   = $("#co-email").value.trim();
  const address = $("#co-address").value.trim();
  const payment = document.querySelector('input[name="payment"]:checked');

  // Simple validation
  let valid = true;
  const show = (id, msg) => {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; valid = false; }
  };
  const clear = (id) => { const el = document.getElementById(id); if (el) el.textContent = ""; };

  clear("err-name"); clear("err-phone"); clear("err-email"); clear("err-address"); clear("err-payment");

  if (!name)                show("err-name", "Please enter your full name.");
  if (!/^[6-9]\d{9}$/.test(phone)) show("err-phone", "Enter a valid 10-digit Indian mobile number.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) show("err-email", "Enter a valid email address.");
  if (!address || address.length < 10) show("err-address", "Please enter your full delivery address.");
  if (!payment) show("err-payment", "Please select a payment method.");

  if (!valid) return;

  const btn = $("#btnPlaceOrder");
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span> Placing Order…`;

  const orderId = generateOrderId();
  const total   = cartTotal();
  const delivery = total >= CONFIG.FREE_DELIVERY_ABOVE ? 0 : 49;

  const payload = {
    orderId,
    customerName: name,
    phone,
    email,
    address,
    paymentMethod: payment.value,
    orderTotal: total + delivery,
    items: cart.map((item) => ({
      name: item.name,
      category: item.catName,
      quantity: item.qty,
      price: item.price,
    })),
  };

  // Send to Google Sheets if configured
  if (CONFIG.GOOGLE_SHEETS_ENABLED && CONFIG.APPS_SCRIPT_URL !== "YOUR_APPS_SCRIPT_URL_HERE") {
    try {
      await fetch(CONFIG.APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",  // required for Apps Script Web Apps
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (CONFIG.DEBUG) console.log("[Brahmaputra] Order sent to Google Sheets:", orderId);
    } catch (err) {
      // Still proceed — show success even if Sheets fails
      if (CONFIG.DEBUG) console.error("[Brahmaputra] Sheets error:", err);
    }
  } else if (CONFIG.DEBUG) {
    console.log("[Brahmaputra] Google Sheets disabled. Order payload:", payload);
  }

  // Success
  closeCheckout();
  showSuccessScreen(orderId, name, payment.value);

  // Clear cart after successful order
  cart = [];
  saveCart();
  updateCartBadge();
  renderCartSidebar();
  $$(".btn-add-cart.in-cart").forEach((b) => {
    b.textContent = "🛒 Add to Cart";
    b.classList.remove("in-cart");
  });

  btn.disabled = false;
  btn.innerHTML = "✅ Place Order";
}

function showSuccessScreen(orderId, name, payMethod) {
  const payLabel = payMethod === "cod" ? "Cash on Delivery" : "UPI Payment";
  $("#successOrderId").textContent = "Order ID: " + orderId;
  $("#successMsg").innerHTML =
    `Thank you, <strong>${name}</strong>! Your order has been placed successfully.<br>
     Payment via <strong>${payLabel}</strong>. You'll receive a confirmation soon.`;
  $("#successOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeSuccess() {
  $("#successOverlay").classList.remove("open");
  document.body.style.overflow = "";
  // Reset checkout form
  $("#checkoutForm").reset();
  $$(".payment-opt").forEach((el) => el.classList.remove("selected"));
}

// ── Scroll spy for nav ────────────────────────────────────────
function updateActiveNav() {
  const sections = $$(".section-wrap[id^='section-']");
  const navLinks = $$(".nav-link[data-catid]");
  const offset = 180;
  let current = "";

  sections.forEach((sec) => {
    if (sec.getBoundingClientRect().top <= offset) {
      current = sec.id.replace("section-", "");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.catid === current);
  });
}

// ── Hero "Shop Now" button ────────────────────────────────────
function heroShopNow() {
  const el = $("#categoriesSection");
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  buildNavLinks();
  buildSearchSelect();
  buildCategories();
  buildProducts();
  updateCartBadge();
  renderCartSidebar();

  // Search form submit
  $("#searchForm").addEventListener("submit", handleSearch);

  // Cart sidebar
  $("#cartOverlay").addEventListener("click", closeCart);

  // Checkout modal close on backdrop
  $("#checkoutModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeCheckout();
  });

  // Checkout form
  $("#checkoutForm").addEventListener("submit", handleCheckoutSubmit);

  // Payment option click
  $$(".payment-opt").forEach((el) => {
    el.addEventListener("click", () => selectPayment(el.dataset.method));
  });

  // Keyboard: Escape closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeCheckout();
    }
  });

  // Scroll spy
  window.addEventListener("scroll", updateActiveNav, { passive: true });
});
