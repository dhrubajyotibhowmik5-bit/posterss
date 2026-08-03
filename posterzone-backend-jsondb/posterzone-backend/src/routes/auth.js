const express = require("express");
const bcrypt = require("bcryptjs");
const { readAll, writeAll, nextId } = require("../jsonStore");
const { setAuthCookie, clearAuthCookie, requireAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({ error: "Name, email and a password of 6+ characters are required." });
    }
    const normalizedEmail = email.toLowerCase();
    const data = readAll();

    const existing = data.users.find((u) => u.email === normalizedEmail);
    if (existing) return res.status(409).json({ error: "An account with this email already exists." });

    const hash = await bcrypt.hash(password, 10);
    const user = {
      id: nextId(data, "users"),
      name,
      email: normalizedEmail,
      password_hash: hash,
      is_admin: false,
      created_at: new Date().toISOString(),
    };
    data.users.push(user);
    writeAll(data);

    const publicUser = { id: user.id, name: user.name, email: user.email, is_admin: user.is_admin };
    setAuthCookie(res, publicUser);
    res.status(201).json({ user: publicUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not create account." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "Email and password are required." });

    const data = readAll();
    const user = data.users.find((u) => u.email === email.toLowerCase());
    if (!user) return res.status(401).json({ error: "Invalid email or password." });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid email or password." });

    const publicUser = { id: user.id, name: user.name, email: user.email, is_admin: user.is_admin };
    setAuthCookie(res, publicUser);
    res.json({ user: publicUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not sign in." });
  }
});

router.post("/logout", (req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
