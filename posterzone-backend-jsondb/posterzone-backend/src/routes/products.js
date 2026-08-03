const express = require("express");
const { readAll } = require("../jsonStore");

const router = express.Router();

router.get("/products", (req, res) => {
  try {
    const data = readAll();
    const products = [...data.products].sort((a, b) => a.id - b.id);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load products." });
  }
});

router.get("/products/:slug", (req, res) => {
  try {
    const data = readAll();
    const product = data.products.find((p) => p.slug === req.params.slug);
    if (!product) return res.status(404).json({ error: "Product not found." });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load product." });
  }
});

router.get("/categories", (req, res) => {
  try {
    const data = readAll();
    const counts = {};
    for (const p of data.products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    const categories = Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load categories." });
  }
});

module.exports = router;
