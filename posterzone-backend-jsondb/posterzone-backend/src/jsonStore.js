const fs = require("fs");
const path = require("path");

// Where the JSON "database" file lives.
// On Render, set DATA_DIR to the mount path of a Persistent Disk (e.g. /data)
// so this file survives restarts/redeploys. Locally it just uses ./data.
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "db.json");

function defaultData() {
  return {
    users: [],
    products: [],
    cart_items: [],
    wishlist_items: [],
    orders: [],
    order_items: [],
    _seq: {
      users: 0,
      products: 0,
      cart_items: 0,
      wishlist_items: 0,
      orders: 0,
      order_items: 0,
    },
  };
}

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData(), null, 2));
  }
}

// Synchronous on purpose: Node won't interleave other requests in the middle
// of a sync call, so this avoids read/write race conditions between requests
// without needing a real locking mechanism.
function readAll() {
  ensureFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const data = JSON.parse(raw);
    // Fill in anything missing (e.g. after adding a new collection later).
    const base = defaultData();
    for (const key of Object.keys(base)) {
      if (!(key in data)) data[key] = base[key];
    }
    return data;
  } catch (err) {
    console.error("Could not read data file, starting fresh:", err);
    return defaultData();
  }
}

function writeAll(data) {
  ensureFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function nextId(data, table) {
  data._seq[table] = (data._seq[table] || 0) + 1;
  return data._seq[table];
}

module.exports = { readAll, writeAll, nextId, DATA_FILE, DATA_DIR };
