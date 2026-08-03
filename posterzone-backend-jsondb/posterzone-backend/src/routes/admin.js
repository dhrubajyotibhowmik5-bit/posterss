const express = require("express");
const { readAll, writeAll, nextId } = require("../jsonStore");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.get("/stats", (req, res) => {
  const data = readAll();
  const categories = new Set(data.products.map((p) => p.category));
  const revenue = data.orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  res.json({
    products: data.products.length,
    categories: categories.size,
    orders: data.orders.length,
    revenue,
  });
});

router.get("/products", (req, res) => {
  const data = readAll();
  const products = [...data.products].sort((a, b) => b.id - a.id);
  res.json(products);
});

router.post("/products", (req, res) => {
  try {
    const { slug, title, category, price, featured, image, description, stock } = req.body || {};
    if (!slug || !title || !category || price == null || !image) {
      return res.status(400).json({ error: "slug, title, category, price and image are required." });
    }
    const data = readAll();
    if (data.products.some((p) => p.slug === slug)) {
      return res.status(409).json({ error: "A product with this slug already exists." });
    }
    const product = {
      id: nextId(data, "products"),
      slug,
      title,
      category,
      price,
      featured: !!featured,
      image,
      description: description || "",
      stock: stock ?? 100,
      created_at: new Date().toISOString(),
    };
    data.products.push(product);
    writeAll(data);
    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not create product." });
  }
});

router.put("/products/:id", (req, res) => {
  const { title, category, price, featured, image, description, stock } = req.body || {};
  const data = readAll();
  const product = data.products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found." });

  if (title != null) product.title = title;
  if (category != null) product.category = category;
  if (price != null) product.price = price;
  if (featured != null) product.featured = featured;
  if (image != null) product.image = image;
  if (description != null) product.description = description;
  if (stock != null) product.stock = stock;

  writeAll(data);
  res.json(product);
});

router.delete("/products/:id", (req, res) => {
  const data = readAll();
  data.products = data.products.filter((p) => p.id !== Number(req.params.id));
  writeAll(data);
  res.json({ ok: true });
});

router.get("/orders", (req, res) => {
  const data = readAll();
  const orders = [...data.orders]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 200);
  res.json(
    orders.map((o) => ({
      ...o,
      items: data.order_items.filter((it) => it.order_id === o.id),
    }))
  );
});

router.put("/orders/:id/status", (req, res) => {
  const { status } = req.body || {};
  const allowed = ["pending_payment", "placed", "shipped", "delivered", "cancelled"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${allowed.join(", ")}` });
  }
  const data = readAll();
  const order = data.orders.find((o) => o.id === Number(req.params.id));
  if (!order) return res.status(404).json({ error: "Order not found." });
  order.status = status;
  writeAll(data);
  res.json(order);
});

module.exports = router;
