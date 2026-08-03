const express = require("express");
const { readAll, writeAll, nextId } = require("../jsonStore");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const SHIP_THRESHOLD = 999;
const SHIP_COST = 79;

function genOrderCode() {
  const n = Math.floor(10000 + Math.random() * 89999);
  return `PZ-${n}`;
}

function itemsForOrder(data, orderId) {
  return data.order_items.filter((it) => it.order_id === orderId);
}

// Create an order from a cart payload. Works for guests and signed-in users;
// prices are recalculated server-side from the product table (never trust the client).
router.post("/orders", (req, res) => {
  try {
    const { items, shipping: shipInfo } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Cart is empty." });
    }
    const required = ["name", "email", "phone", "address", "city", "state", "pincode"];
    for (const f of required) {
      if (!shipInfo || !shipInfo[f]) return res.status(400).json({ error: `Missing shipping field: ${f}` });
    }

    const data = readAll();

    // Look up current prices for every slug referenced in the cart.
    const bySlug = Object.fromEntries(data.products.map((p) => [p.slug, p]));
    const sizeDelta = { "A4 (8x11 in)": 0, "A3 (12x17 in)": 200, "A2 (17x23 in)": 500 };

    let subtotal = 0;
    const lineItems = [];
    for (const it of items) {
      const product = bySlug[it.slug];
      if (!product) return res.status(400).json({ error: `Unknown product: ${it.slug}` });
      const qty = Math.max(1, parseInt(it.qty, 10) || 1);
      const delta = sizeDelta[it.size] ?? 0;
      const unitPrice = product.price + delta;
      subtotal += unitPrice * qty;
      lineItems.push({
        slug: product.slug,
        title: product.title,
        image: product.image,
        size: it.size || "A4 (8x11 in)",
        price: unitPrice,
        qty,
      });
    }
    const shipping = subtotal === 0 || subtotal >= SHIP_THRESHOLD ? 0 : SHIP_COST;
    const total = subtotal + shipping;

    const orderCode = genOrderCode();
    const order = {
      id: nextId(data, "orders"),
      order_code: orderCode,
      user_id: req.user ? req.user.id : null,
      name: shipInfo.name,
      email: shipInfo.email,
      phone: shipInfo.phone,
      address: shipInfo.address,
      city: shipInfo.city,
      state: shipInfo.state,
      pincode: shipInfo.pincode,
      subtotal,
      shipping,
      total,
      status: "pending_payment",
      created_at: new Date().toISOString(),
    };
    data.orders.push(order);

    for (const li of lineItems) {
      data.order_items.push({
        id: nextId(data, "order_items"),
        order_id: order.id,
        slug: li.slug,
        title: li.title,
        image: li.image,
        size: li.size,
        price: li.price,
        qty: li.qty,
      });
    }

    writeAll(data);
    res.status(201).json({ order, items: lineItems });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not place order." });
  }
});

// Signed-in user's own order history.
router.get("/orders/mine", requireAuth, (req, res) => {
  try {
    const data = readAll();
    const orders = data.orders
      .filter((o) => o.user_id === req.user.id)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.json(orders.map((o) => ({ ...o, items: itemsForOrder(data, o.id) })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load orders." });
  }
});

// Look up a single order by its public order code (used on the order-confirmation view).
router.get("/orders/:code", (req, res) => {
  try {
    const data = readAll();
    const order = data.orders.find((o) => o.order_code === req.params.code);
    if (!order) return res.status(404).json({ error: "Order not found." });
    res.json({ ...order, items: itemsForOrder(data, order.id) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load order." });
  }
});

module.exports = router;
