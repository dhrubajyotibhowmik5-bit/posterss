const express = require("express");
const { readAll, writeAll, nextId } = require("../jsonStore");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);

router.get("/wishlist", (req, res) => {
  const data = readAll();
  const slugs = data.wishlist_items.filter((w) => w.user_id === req.user.id).map((w) => w.slug);
  res.json(slugs);
});

router.post("/wishlist/:slug", (req, res) => {
  const data = readAll();
  const exists = data.wishlist_items.some((w) => w.user_id === req.user.id && w.slug === req.params.slug);
  if (!exists) {
    data.wishlist_items.push({ id: nextId(data, "wishlist_items"), user_id: req.user.id, slug: req.params.slug });
    writeAll(data);
  }
  res.json({ ok: true });
});

router.delete("/wishlist/:slug", (req, res) => {
  const data = readAll();
  data.wishlist_items = data.wishlist_items.filter(
    (w) => !(w.user_id === req.user.id && w.slug === req.params.slug)
  );
  writeAll(data);
  res.json({ ok: true });
});

module.exports = router;
