const jwt = require("jsonwebtoken");
const { readAll } = require("../jsonStore");

const COOKIE_NAME = "pz_token";
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

function signToken(user) {
  return jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "30d" });
}

function setAuthCookie(res, user) {
  const token = signToken(user);
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME);
}

// Attaches req.user if a valid cookie is present, but does not block the request.
function attachUser(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) return next();
    const payload = jwt.verify(token, JWT_SECRET);
    const data = readAll();
    const user = data.users.find((u) => u.id === payload.id);
    if (user) {
      req.user = { id: user.id, name: user.name, email: user.email, is_admin: user.is_admin };
    }
  } catch (err) {
    // invalid/expired token -> treat as logged out
  }
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: "Not signed in" });
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || !req.user.is_admin) return res.status(403).json({ error: "Admin access required" });
  next();
}

module.exports = { attachUser, requireAuth, requireAdmin, setAuthCookie, clearAuthCookie, COOKIE_NAME };
