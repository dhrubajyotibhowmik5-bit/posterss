/* ==========================================================================
   Poster Zone — page-specific render functions
   ========================================================================== */

function posterCardHTML(p, opts = {}) {
  const tall = opts.tall ? "tall" : "";
  return `
  <div class="${opts.wrapClass || ""}">
    <a href="product.html?slug=${p.slug}" class="poster-tile ${tall}">
      <div class="img-wrap">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        ${p.featured ? '<div class="sale-tag">Featured</div>' : ""}
        <button class="wish-btn" data-wish-btn="${p.slug}" onclick="event.preventDefault(); event.stopPropagation(); toggleWishlist('${p.slug}');" aria-label="Save to wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6Z"/></svg>
        </button>
        <div class="overlay">
          <div class="overlay-cta">View poster <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></div>
        </div>
      </div>
      <div class="info">
        <div class="eyebrow cat">${p.category}</div>
        <div class="title">${p.title}</div>
        <div class="meta">
          <span class="price">${formatPrice(p.price)}</span>
          <span class="from">From A4</span>
        </div>
      </div>
    </a>
  </div>`;
}

/* ---- HOME ---- */
function renderHome() {
  const featured = POSTERS.filter((p) => p.featured).concat(POSTERS.filter((p) => !p.featured)).slice(0, 6);
  const grid = document.getElementById("featured-grid");
  if (grid) {
    grid.innerHTML = featured.map((p, i) =>
      posterCardHTML(p, { tall: i === 0, wrapClass: i === 0 ? "bento-first" : "" })
    ).join("");
    refreshWishButtons();
  }

  const catList = document.getElementById("category-list");
  if (catList) {
    catList.innerHTML = getCategories().map((c) => `
      <a href="shop.html?category=${encodeURIComponent(c.name)}">
        <span class="name">${c.name}</span>
        <span class="count">${c.count} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></span>
      </a>
    `).join("");
  }
}

/* ---- SHOP ---- */
function qs(name) {
  return new URLSearchParams(window.location.search).get(name);
}

let shopState = { category: "all", q: "", sort: "featured" };

function renderShop() {
  shopState.category = qs("category") || "all";
  shopState.q = (qs("q") || "").toLowerCase();
  shopState.sort = qs("sort") || "featured";

  const heading = document.getElementById("shop-heading");
  if (heading) {
    heading.innerHTML = shopState.category === "all"
      ? "All prints."
      : `${shopState.category}<span class="accent">.</span>`;
  }
  const searchNote = document.getElementById("shop-search-note");
  if (searchNote) {
    searchNote.textContent = shopState.q ? `Search results for "${shopState.q}"` : "";
    searchNote.style.display = shopState.q ? "block" : "none";
  }

  // category filter list
  const catFilters = document.getElementById("cat-filters");
  if (catFilters) {
    const cats = getCategories();
    catFilters.innerHTML = `
      <li><button class="cat-filter ${shopState.category === "all" ? "active" : ""}" onclick="setShopCategory('all')">All (${POSTERS.length})</button></li>
      ${cats.map((c) => `<li><button class="cat-filter ${shopState.category === c.name ? "active" : ""}" onclick="setShopCategory('${c.name}')">${c.name} <span class="muted">(${c.count})</span></button></li>`).join("")}
    `;
  }

  let results = POSTERS.filter((p) => {
    const catOk = shopState.category === "all" || p.category === shopState.category;
    const qOk = !shopState.q || p.title.toLowerCase().includes(shopState.q) || p.category.toLowerCase().includes(shopState.q);
    return catOk && qOk;
  });

  if (shopState.sort === "price_asc") results.sort((a, b) => a.price - b.price);
  else if (shopState.sort === "price_desc") results.sort((a, b) => b.price - a.price);
  else if (shopState.sort === "newest") results.reverse();
  else results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  const countEl = document.getElementById("shop-count");
  if (countEl) countEl.textContent = `${results.length} prints`;

  const grid = document.getElementById("shop-grid");
  const empty = document.getElementById("shop-empty");
  if (grid) {
    if (results.length === 0) {
      grid.style.display = "none";
      if (empty) empty.style.display = "block";
    } else {
      grid.style.display = "grid";
      if (empty) empty.style.display = "none";
      grid.innerHTML = results.map((p) => posterCardHTML(p)).join("");
      refreshWishButtons();
    }
  }
}

function setShopCategory(name) {
  const url = new URL(window.location.href);
  if (name === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", name);
  window.location.href = url.toString();
}

function setShopSort(val) {
  const url = new URL(window.location.href);
  url.searchParams.set("sort", val);
  window.location.href = url.toString();
}

/* ---- PRODUCT DETAIL ---- */
let pdpState = { poster: null, size: null, qty: 1 };

function renderProduct() {
  const slug = qs("slug");
  const poster = POSTERS.find((p) => p.slug === slug) || POSTERS[0];
  pdpState.poster = poster;
  pdpState.size = SIZES[0];
  pdpState.qty = 1;

  document.title = `${poster.title} — Poster.Zone`;
  document.getElementById("breadcrumb-cat").textContent = poster.category;
  document.getElementById("breadcrumb-cat").href = `shop.html?category=${encodeURIComponent(poster.category)}`;
  document.getElementById("breadcrumb-title").textContent = poster.title;
  document.getElementById("pdp-main-image").src = poster.image;
  document.getElementById("pdp-main-image").alt = poster.title;
  document.querySelectorAll(".pdp-thumbs img").forEach((img) => { img.src = poster.image; });
  document.getElementById("pdp-eyebrow").textContent = poster.category;
  document.getElementById("pdp-title").textContent = poster.title;
  document.getElementById("pdp-desc").textContent = poster.description;

  renderSizeOptions();
  updatePdpPrice();
  updateWishToggle();

  // related
  const related = POSTERS.filter((p) => p.category === poster.category && p.slug !== poster.slug).slice(0, 4);
  const relSection = document.getElementById("related-section");
  const relGrid = document.getElementById("related-grid");
  if (related.length > 0 && relGrid) {
    document.getElementById("related-cat").textContent = poster.category;
    relGrid.innerHTML = related.map((p) => posterCardHTML(p)).join("");
    relSection.style.display = "block";
    refreshWishButtons();
  } else if (relSection) {
    relSection.style.display = "none";
  }
}

function renderSizeOptions() {
  const wrap = document.getElementById("pdp-sizes");
  wrap.innerHTML = SIZES.map((s) => `
    <button class="size-opt ${pdpState.size.label === s.label ? "selected" : ""}" onclick="selectSize('${s.label}')">
      ${s.label}${s.delta > 0 ? `<span class="delta">+${formatPrice(s.delta)}</span>` : ""}
    </button>
  `).join("");
}

function selectSize(label) {
  pdpState.size = SIZES.find((s) => s.label === label);
  renderSizeOptions();
  updatePdpPrice();
}

function updatePdpPrice() {
  const unit = pdpState.poster.price + pdpState.size.delta;
  document.getElementById("pdp-price").textContent = formatPrice(unit);
  document.getElementById("pdp-qty").textContent = pdpState.qty;
}

function changeQty(delta) {
  pdpState.qty = Math.max(1, pdpState.qty + delta);
  document.getElementById("pdp-qty").textContent = pdpState.qty;
}

function addPdpToCart() {
  const unit = pdpState.poster.price + pdpState.size.delta;
  addToCart({
    slug: pdpState.poster.slug,
    title: pdpState.poster.title,
    image: pdpState.poster.image,
    size: pdpState.size.label,
    qty: pdpState.qty,
    price: unit,
  });
}

function updateWishToggle() {
  const btn = document.getElementById("pdp-wish-toggle");
  if (!btn) return;
  btn.classList.toggle("active", isWished(pdpState.poster.slug));
}

function togglePdpWish() {
  toggleWishlist(pdpState.poster.slug);
  updateWishToggle();
}

/* ---- WISHLIST PAGE ---- */
function renderWishlistPage() {
  const ids = getWishlist();
  const items = POSTERS.filter((p) => ids.includes(p.slug));
  const grid = document.getElementById("wishlist-grid");
  const empty = document.getElementById("wishlist-empty");
  if (items.length === 0) {
    grid.style.display = "none";
    empty.style.display = "block";
  } else {
    grid.style.display = "grid";
    empty.style.display = "none";
    grid.innerHTML = items.map((p) => posterCardHTML(p)).join("");
    refreshWishButtons();
  }
}

/* ---- CHECKOUT PAGE ---- */
function renderCheckout() {
  const items = getCart();
  const emptyBox = document.getElementById("checkout-empty");
  const layout = document.getElementById("checkout-layout");
  if (items.length === 0) {
    if (emptyBox) emptyBox.style.display = "block";
    if (layout) layout.style.display = "none";
    return;
  }
  if (emptyBox) emptyBox.style.display = "none";
  if (layout) layout.style.display = "grid";

  const itemsWrap = document.getElementById("checkout-items");
  itemsWrap.innerHTML = items.map((i) => `
    <div class="summary-item">
      <div class="thumb"><img src="${i.image}" alt=""></div>
      <div class="info"><div class="t">${i.title}</div><div class="s">${i.size} × ${i.qty}</div></div>
      <div class="price">${formatPrice(i.price * i.qty)}</div>
    </div>
  `).join("");

  const sub = cartSubtotal(), ship = cartShipping(), tot = cartTotal();
  document.getElementById("checkout-subtotal").textContent = formatPrice(sub);
  document.getElementById("checkout-shipping").textContent = ship === 0 ? "Free" : formatPrice(ship);
  document.getElementById("checkout-total").textContent = formatPrice(tot);
  document.getElementById("upi-amount").textContent = formatPrice(tot);
}

async function submitCheckout(e) {
  e.preventDefault();
  const items = getCart().map((i) => ({ slug: i.slug, size: i.size, qty: i.qty }));
  if (items.length === 0) { showToast("Your cart is empty."); return false; }

  const shipping = {
    name: document.getElementById("ship-name").value.trim(),
    email: document.getElementById("ship-email").value.trim(),
    phone: document.getElementById("ship-phone").value.trim(),
    pincode: document.getElementById("ship-pincode").value.trim(),
    address: document.getElementById("ship-address").value.trim(),
    city: document.getElementById("ship-city").value.trim(),
    state: document.getElementById("ship-state").value.trim(),
  };

  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.textContent = "Placing order..."; }

  try {
    const data = await pzFetch("/orders", { method: "POST", body: JSON.stringify({ items, shipping }) });
    saveCart([]); // clear cart now that the order has been recorded server-side
    document.getElementById("checkout-layout").style.display = "none";
    document.getElementById("checkout-empty").style.display = "none";
    document.getElementById("success-order-code").textContent = data.order.order_code;
    document.getElementById("checkout-success").style.display = "block";
  } catch (err) {
    showToast(err.message || "Could not place order.");
    if (btn) { btn.disabled = false; btn.textContent = "Place order & pay by UPI"; }
  }
  return false;
}
