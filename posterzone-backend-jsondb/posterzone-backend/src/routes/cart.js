const express = require("express");
const { readAll, writeAll, nextId } = require("../jsonStore");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

function userCart(data, userId) {
  return data.cart_items
    .filter((c) => c.user_id === userId)
    .map((c) => ({ slug: c.slug, size: c.size, qty: c.qty }));
}

router.get("/cart", (req, res) => {
  const data = readAll();
  res.json(userCart(data, req.user.id));
});

router.post("/cart", (req, res) => {
  const { slug, size, qty } = req.body || {};
  if (!slug || !size || !qty) return res.status(400).json({ error: "slug, size and qty are required." });

  const data = readAll();
  const existing = data.cart_items.find(
    (c) => c.user_id === req.user.id && c.slug === slug && c.size === size
  );
  if (existing) {
    existing.qty = qty;
  } else {
    data.cart_items.push({ id: nextId(data, "cart_items"), user_id: req.user.id, slug, size, qty });
  }
  writeAll(data);
  res.json(userCart(data, req.user.id));
});

// Replace the whole server-side cart at once (used to sync a guest's local cart after login).
router.put("/cart", (req, res) => {
  try {
    const items = Array.isArray(req.body?.items) ? req.body.items : [];
    const data = readAll();
    data.cart_items = data.cart_items.filter((c) => c.user_id !== req.user.id);
    for (const it of items) {
      if (!it.slug || !it.size || !it.qty) continue;
      data.cart_items.push({
        id: nextId(data, "cart_items"),
        user_id: req.user.id,
        slug: it.slug,
        size: it.size,
        qty: it.qty,
      });
    }
    writeAll(data);
    res.json(userCart(data, req.user.id));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not sync cart." });
  }
});

router.delete("/cart/:slug/:size", (req, res) => {
  const data = readAll();
  data.cart_items = data.cart_items.filter(
    (c) => !(c.user_id === req.user.id && c.slug === req.params.slug && c.size === req.params.size)
  );
  writeAll(data);
  res.json({ ok: true });
});

module.exports = router;
