require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { attachUser } = require("./src/middleware/auth");
const authRoutes = require("./src/routes/auth");
const productRoutes = require("./src/routes/products");
const cartRoutes = require("./src/routes/cart");
const wishlistRoutes = require("./src/routes/wishlist");
const orderRoutes = require("./src/routes/orders");
const adminRoutes = require("./src/routes/admin");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

// Allow the frontend to be hosted on a different origin if you ever split them.
const allowedOrigin = process.env.CORS_ORIGIN;
app.use(cors({ origin: allowedOrigin || true, credentials: true }));

app.use(attachUser);

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api", productRoutes);
app.use("/api", cartRoutes);
app.use("/api", wishlistRoutes);
app.use("/api", orderRoutes);
app.use("/api/admin", adminRoutes);

// Serve the existing HTML/CSS/JS frontend as static files from the same service.
app.use(express.static(path.join(__dirname, "public")));

// Fallback so direct links like /shop.html still resolve; unknown API routes 404 normally.
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use((req, res) => res.status(404).json({ error: "Not found" }));

app.listen(PORT, () => {
  console.log(`Poster.Zone server listening on port ${PORT}`);
});
