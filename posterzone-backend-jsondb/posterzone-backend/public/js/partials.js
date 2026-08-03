/* ==========================================================================
   Poster Zone — shared header / footer / drawers
   Injected into every page via #chrome-header and #chrome-footer slots.
   ========================================================================== */

function renderHeader(active) {
  const navItem = (href, label, key) =>
    `<a href="${href}" class="${active === key ? "active" : ""}">${label}</a>`;

  return `
  <header class="site-header">
    <div class="wrap bar">
      <button class="hamburger" onclick="openMobileNav()" aria-label="Menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>

      <a href="index.html" class="brand">Poster<span class="dot">.</span>Zone</a>

      <nav class="main-nav">
        ${navItem("shop.html", "Shop", "shop")}
        ${navItem("shop.html?category=Movies", "Movies", "")}
        ${navItem("shop.html?category=Anime", "Anime", "")}
        ${navItem("shop.html?category=Minimal", "Minimal", "")}
        ${navItem("shop.html?category=Abstract", "Abstract", "")}
        ${navItem("about.html", "About", "about")}
      </nav>

      <div class="nav-actions">
        <form class="search-form" onsubmit="return submitSearch(event)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="nav-search-input" type="text" placeholder="Search posters">
        </form>

        <div class="profile-wrap">
          <button class="icon-btn" onclick="toggleProfileMenu()" aria-label="Account">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>
          </button>
          <div class="profile-menu" id="profile-menu">
            <div id="profile-guest">
              <a href="login.html">Login</a>
              <a href="signup.html">Create Account</a>
            </div>
            <div id="profile-user" style="display:none;">
              <div style="padding:6px 14px 2px; font-size:12px; color:var(--ink-2);">Signed in as <strong id="profile-user-name" style="color:var(--ink);"></strong></div>
              <a href="account.html">My Orders</a>
              <a href="admin.html" id="profile-admin-link" style="display:none;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z"/></svg>
                Admin
              </a>
              <div style="border-top:1px solid var(--border); margin:6px 0;"></div>
              <a href="#" onclick="return pzLogout(event)">Sign out</a>
            </div>
          </div>
        </div>

        <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6Z"/></svg>
          <span class="badge hidden" data-wish-count>0</span>
        </a>

        <button class="icon-btn" onclick="openCart()" aria-label="Cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <span class="badge hidden" data-cart-count>0</span>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobile-drawer">
    <div class="backdrop"></div>
    <div class="accent-line"></div>
    <div class="panel">
      <div class="top-row">
        <a href="index.html" class="brand" style="font-size:24px;">Poster<span class="dot">.</span>Zone</a>
        <button class="close-btn" onclick="closeMobileNav()" aria-label="Close menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="eyebrow">Explore the collection</div>
      <nav>
        <a href="shop.html">Shop all <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
        <a href="shop.html?category=Movies">Movies <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
        <a href="shop.html?category=Anime">Anime <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a
        ><a href="shop.html?category=Music">Music <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
        <a href="shop.html?category=Minimal">Minimal <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
        <a href="shop.html?category=Abstract">Abstract <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
        <a href="about.html">About <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
        <a href="contact.html">Contact <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
      </nav>
      <div class="foot">
        <div style="display:flex; gap:16px;">
          <a href="wishlist.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6Z"/></svg> Wishlist</a>
          <a href="#" onclick="closeMobileNav(); setTimeout(openCart,300); return false;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> Cart</a>
        </div>
        <div style="text-transform:uppercase; letter-spacing:0.14em; font-size:10px;">hello@posterzone.in</div>
      </div>
    </div>
  </div>

  <div class="cart-overlay" id="cart-overlay" onclick="closeCart()"></div>
  <div class="cart-drawer" id="cart-drawer">
    <div class="head">
      <h2>Your Cart <span id="cart-title-count" style="color:var(--ink-2); font-size:18px;"></span></h2>
      <button onclick="closeCart()" aria-label="Close cart">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="body" id="cart-body"></div>
    <div class="foot" id="cart-foot"></div>
  </div>
  `;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="wrap footer-top">
      <div class="footer-brand">
        <div class="brand">Poster<span class="dot">.</span>Zone</div>
        <p>Curated wall art for the modern space. Museum-grade prints, obsessively packed and shipped worldwide.</p>
        <form class="newsletter" onsubmit="event.preventDefault(); showToast('Subscribed! Welcome to Poster Zone.'); this.reset();">
          <input type="email" placeholder="your@email.com" required>
          <button type="submit">Subscribe</button>
        </form>
      </div>
      <div class="footer-col">
        <div class="eyebrow">Shop</div>
        <ul>
          <li><a href="shop.html?category=Movies">Movies</a></li>
          <li><a href="shop.html?category=Anime">Anime</a></li>
          <li><a href="shop.html?category=Music">Music</a></li>
          <li><a href="shop.html?category=Motivational">Motivational</a></li>
          <li><a href="shop.html?category=Abstract">Abstract</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <div class="eyebrow">Company</div>
        <ul>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="shop.html">All Prints</a></li>
        </ul>
        <div class="social-row">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
          <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 5.8c-.7.3-1.5.6-2.3.7a4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.5 1 4 4 0 0 0-6.9 3.6A11.4 11.4 0 0 1 3.9 4.9a4 4 0 0 0 1.2 5.3 4 4 0 0 1-1.8-.5v.1a4 4 0 0 0 3.2 3.9 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.4a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6.1 11.3-11.3v-.5A8 8 0 0 0 22 5.8Z"/></svg></a>
          <a href="#" aria-label="Youtube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/></svg></a>
          <a href="mailto:hello@posterzone.in" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/></svg></a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="wrap">
        <div>© ${new Date().getFullYear()} Poster Zone. All rights reserved.</div>
        <div>Printed. Shipped. From India, worldwide.</div>
      </div>
    </div>
  </footer>
  `;
}

function mountChrome(active) {
  const h = document.getElementById("chrome-header");
  const f = document.getElementById("chrome-footer");
  if (h) h.innerHTML = renderHeader(active);
  if (f) f.innerHTML = renderFooter();
  updateCounts();
  refreshWishButtons();
  renderCart();
  if (typeof refreshAuthUI === "function") refreshAuthUI();
}
