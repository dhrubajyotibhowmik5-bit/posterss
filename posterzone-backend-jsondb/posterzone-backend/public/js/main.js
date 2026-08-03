/* ==========================================================================
   Poster Zone — shared interactivity (static mockup, no backend)
   Cart & wishlist persist in localStorage so the UI feels alive.
   ========================================================================== */

const LS_CART = "pz_cart";
const LS_WISH = "pz_wishlist";
const SHIP_THRESHOLD = 999;
const SHIP_COST = 79;

function getCart() {
  try { return JSON.parse(localStorage.getItem(LS_CART)) || []; } catch (e) { return []; }
}
function saveCart(items) { localStorage.setItem(LS_CART, JSON.stringify(items)); renderCart(); updateCounts(); }

function getWishlist() {
  try { return JSON.parse(localStorage.getItem(LS_WISH)) || []; } catch (e) { return []; }
}
function saveWishlist(ids) { localStorage.setItem(LS_WISH, JSON.stringify(ids)); updateCounts(); refreshWishButtons(); }

function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartSubtotal() { return getCart().reduce((s, i) => s + i.qty * i.price, 0); }
function cartShipping() { const sub = cartSubtotal(); return sub === 0 || sub >= SHIP_THRESHOLD ? 0 : SHIP_COST; }
function cartTotal() { return cartSubtotal() + cartShipping(); }

function syncCartToServer() {
  if (typeof PZ_USER === "undefined" || !PZ_USER || typeof pzFetch !== "function") return;
  const items = getCart().map((i) => ({ slug: i.slug, size: i.size, qty: i.qty }));
  pzFetch("/cart", { method: "PUT", body: JSON.stringify({ items }) }).catch(() => {});
}

function addToCart(item) {
  const items = getCart();
  const idx = items.findIndex((i) => i.slug === item.slug && i.size === item.size);
  if (idx > -1) items[idx].qty += item.qty;
  else items.push(item);
  saveCart(items);
  syncCartToServer();
  showToast(`Added to cart — ${item.title} · ${item.size}`);
  openCart();
}
function removeFromCart(slug, size) {
  saveCart(getCart().filter((i) => !(i.slug === slug && i.size === size)));
  syncCartToServer();
}
function updateCartQty(slug, size, qty) {
  const items = getCart();
  const idx = items.findIndex((i) => i.slug === slug && i.size === size);
  if (idx === -1) return;
  if (qty <= 0) { items.splice(idx, 1); } else { items[idx].qty = qty; }
  saveCart(items);
  syncCartToServer();
}

function toggleWishlist(slug) {
  const ids = getWishlist();
  const idx = ids.indexOf(slug);
  const removing = idx > -1;
  if (removing) { ids.splice(idx, 1); showToast("Removed from wishlist"); }
  else { ids.push(slug); showToast("Saved to wishlist"); }
  saveWishlist(ids);
  if (typeof PZ_USER !== "undefined" && PZ_USER && typeof pzFetch === "function") {
    const method = removing ? "DELETE" : "POST";
    pzFetch(`/wishlist/${encodeURIComponent(slug)}`, { method }).catch(() => {});
  }
}
function isWished(slug) { return getWishlist().includes(slug); }

function updateCounts() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    const c = cartCount();
    el.textContent = c;
    el.classList.toggle("hidden", c === 0);
  });
  document.querySelectorAll("[data-wish-count]").forEach((el) => {
    const c = getWishlist().length;
    el.textContent = c;
    el.classList.toggle("hidden", c === 0);
  });
}

function refreshWishButtons() {
  document.querySelectorAll("[data-wish-btn]").forEach((btn) => {
    const slug = btn.getAttribute("data-wish-btn");
    btn.classList.toggle("active", isWished(slug));
  });
}

/* ---- Toast ---- */
let toastTimer = null;
function showToast(msg) {
  let el = document.getElementById("pz-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "pz-toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---- Cart drawer ---- */
function openCart() {
  document.getElementById("cart-overlay")?.classList.add("open");
  document.getElementById("cart-drawer")?.classList.add("open");
  renderCart();
}
function closeCart() {
  document.getElementById("cart-overlay")?.classList.remove("open");
  document.getElementById("cart-drawer")?.classList.remove("open");
}

function renderCart() {
  const body = document.getElementById("cart-body");
  const foot = document.getElementById("cart-foot");
  const titleCount = document.getElementById("cart-title-count");
  if (!body) return;
  const items = getCart();
  if (titleCount) titleCount.textContent = items.reduce((s, i) => s + i.qty, 0) > 0 ? `(${items.reduce((s, i) => s + i.qty, 0)})` : "";

  if (items.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="msg">Your cart is empty.</div>
        <p>Every wall needs a soul.</p>
        <a href="shop.html" class="btn mt-8" style="margin-top:24px;display:inline-flex;">Browse Shop <svg class="hover-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>`;
    if (foot) foot.style.display = "none";
    return;
  }

  body.innerHTML = items.map((i) => `
    <div class="cart-item">
      <div class="thumb"><img src="${i.image}" alt="${i.title}"></div>
      <div class="info">
        <div class="row1">
          <div>
            <div class="title">${i.title}</div>
            <div class="size">${i.size}</div>
          </div>
          <button class="remove-btn" onclick="removeFromCart('${i.slug}','${i.size}')" aria-label="Remove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="row2">
          <div class="qty-box">
            <button onclick="updateCartQty('${i.slug}','${i.size}', ${i.qty - 1})">−</button>
            <span>${i.qty}</span>
            <button onclick="updateCartQty('${i.slug}','${i.size}', ${i.qty + 1})">+</button>
          </div>
          <div style="font-weight:500;">${formatPrice(i.price * i.qty)}</div>
        </div>
      </div>
    </div>
  `).join("");

  const sub = cartSubtotal(), ship = cartShipping(), tot = cartTotal();
  if (foot) {
    foot.style.display = "block";
    foot.innerHTML = `
      <div class="summary-row"><span class="muted">Subtotal</span><span>${formatPrice(sub)}</span></div>
      <div class="summary-row"><span class="muted">Shipping</span><span>${ship === 0 ? "Free" : formatPrice(ship)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(tot)}</span></div>
      <a href="checkout.html" class="btn btn-block">Checkout <svg class="hover-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      ${sub < SHIP_THRESHOLD ? `<p class="ship-note">Add ${formatPrice(SHIP_THRESHOLD - sub)} more for free shipping.</p>` : ""}
    `;
  }
}

/* ---- Mobile drawer ---- */
function openMobileNav() { document.getElementById("mobile-drawer")?.classList.add("open"); }
function closeMobileNav() { document.getElementById("mobile-drawer")?.classList.remove("open"); }

/* ---- Profile menu ---- */
function toggleProfileMenu() { document.getElementById("profile-menu")?.classList.toggle("open"); }

/* ---- Accordion ---- */
function toggleAccordion(id) {
  const trigger = document.getElementById("trig-" + id);
  const content = document.getElementById("cont-" + id);
  trigger.classList.toggle("open");
  content.classList.toggle("open");
}

/* ---- Search ---- */
function submitSearch(e) {
  e.preventDefault();
  const q = document.getElementById("nav-search-input").value.trim();
  if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
  return false;
}

/* ---- Init on every page ---- */
document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  refreshWishButtons();
  renderCart();

  document.addEventListener("click", (e) => {
    const profileWrap = document.querySelector(".profile-wrap");
    if (profileWrap && !profileWrap.contains(e.target)) {
      document.getElementById("profile-menu")?.classList.remove("open");
    }
  });
});
