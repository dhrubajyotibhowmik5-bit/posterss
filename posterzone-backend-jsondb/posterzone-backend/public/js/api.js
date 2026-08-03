/* ==========================================================================
   Poster Zone — talks to the backend API (/api/...)
   Loaded before data.js / main.js / partials.js on every page.
   ========================================================================== */

const PZ_API = "/api";
let PZ_USER = null; // populated by refreshAuthUI()

async function pzFetch(path, opts = {}) {
  const res = await fetch(PZ_API + path, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  let data = null;
  try { data = await res.json(); } catch (e) { /* no body */ }
  if (!res.ok) throw new Error((data && data.error) || `Request failed (${res.status})`);
  return data;
}

async function fetchMe() {
  try {
    const data = await pzFetch("/auth/me");
    return data.user;
  } catch (e) {
    return null;
  }
}

// Called by mountChrome() on every page load to reflect signed-in state
// in the header, and to pull a signed-in user's cart/wishlist down from
// the server the first time they land after logging in on another device.
async function refreshAuthUI() {
  PZ_USER = await fetchMe();

  const guestBox = document.getElementById("profile-guest");
  const userBox = document.getElementById("profile-user");
  if (guestBox && userBox) {
    if (PZ_USER) {
      guestBox.style.display = "none";
      userBox.style.display = "block";
      const nameEl = document.getElementById("profile-user-name");
      if (nameEl) nameEl.textContent = PZ_USER.name;
      const adminLink = document.getElementById("profile-admin-link");
      if (adminLink) adminLink.style.display = PZ_USER.is_admin ? "flex" : "none";
    } else {
      guestBox.style.display = "block";
      userBox.style.display = "none";
    }
  }
}

async function pzLogout(e) {
  if (e) e.preventDefault();
  try { await pzFetch("/auth/logout", { method: "POST" }); } catch (e) {}
  window.location.href = "index.html";
}

// Push the guest's localStorage cart/wishlist up to the server right after
// login/signup, so it's available from the server from then on.
async function pzSyncLocalDataToServer() {
  try {
    const items = getCart().map((i) => ({ slug: i.slug, size: i.size, qty: i.qty }));
    await pzFetch("/cart", { method: "PUT", body: JSON.stringify({ items }) });
  } catch (e) { /* non-fatal */ }
  try {
    const ids = getWishlist();
    await Promise.all(ids.map((slug) => pzFetch(`/wishlist/${encodeURIComponent(slug)}`, { method: "POST" })));
  } catch (e) { /* non-fatal */ }
}
