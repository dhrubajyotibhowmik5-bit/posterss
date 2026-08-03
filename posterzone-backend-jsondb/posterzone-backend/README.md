# Poster.Zone — backend

A Node.js/Express + PostgreSQL backend for the Poster.Zone storefront, built
to sit behind the existing HTML/CSS/JS you already had. It serves the
frontend and the API from a single service, so it deploys to Render as one
web app + one managed Postgres database.

## What's included

- **Auth** — signup/login/logout with hashed passwords (bcrypt) and a JWT
  stored in an httpOnly cookie.
- **Products** — public read endpoints; the storefront now fetches its
  catalog from `/api/products` instead of a hardcoded file, so anything you
  add/edit/delete in the admin panel shows up on the site.
- **Cart & wishlist** — kept in `localStorage` for guests (unchanged from
  before), and also persisted server-side once a user is signed in, so it
  follows them across devices.
- **Checkout / orders** — placing an order recalculates prices server-side
  from the database (never trusts the client), stores the order + line
  items, and shows an order confirmation with an order code.
- **Admin dashboard** — real stats, product create/edit/delete, and order
  status updates, gated behind `is_admin`.

## Project layout

```
server.js              Express app entry point
db/schema.sql           Table definitions
db/seed.js               Creates tables, loads the poster catalog, creates the admin user
src/db.js                 Postgres connection pool
src/middleware/auth.js     JWT cookie auth
src/routes/*.js            auth, products, cart, wishlist, orders, admin
public/                    Your original HTML/CSS/JS (lightly wired to the API)
render.yaml               Render Blueprint (web service + Postgres)
```

## Run it locally

Requires Node 18+ and a Postgres database (local Postgres, or a free one
from [Render](https://render.com), [Neon](https://neon.tech), [Supabase](https://supabase.com), etc).

```bash
npm install
cp .env.example .env
# edit .env: set DATABASE_URL to your Postgres connection string

npm run seed     # creates tables, loads posters, creates the admin login
npm start        # http://localhost:3000
```

The seed script prints the admin email/password it created (defaults to
`admin@posterzone.test` / `admin123` unless you set `ADMIN_EMAIL` /
`ADMIN_PASSWORD` in `.env` first). Sign in at `/login.html`, then visit
`/admin.html`.

## Deploy to Render

**Option A — Blueprint (recommended)**

1. Push this project to a GitHub/GitLab repo.
2. In Render: **New → Blueprint**, point it at the repo. `render.yaml`
   provisions a free Postgres database and a free web service wired
   together automatically.
3. Once it's live, open the Render **Shell** for the web service (or run it
   once locally against the same `DATABASE_URL`) and run:
   ```bash
   npm run seed
   ```
   This creates the tables, loads the catalog, and creates the admin login.
   Set `ADMIN_PASSWORD` as an env var on the service beforehand if you don't
   want the default.

**Option B — Manual setup**

1. Create a **PostgreSQL** instance on Render, copy its **Internal
   Connection String**.
2. Create a **Web Service** from the repo:
   - Build command: `npm install`
   - Start command: `npm start`
   - Env vars: `DATABASE_URL` (from step 1), `JWT_SECRET` (any long random
     string), `NODE_ENV=production`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. After the first deploy, open the **Shell** tab on the service and run
   `npm run seed`.

The whole site (frontend + API) is served from the one Render URL — no
separate frontend hosting needed, and no CORS setup required.

## API summary

| Method | Path                          | Notes                              |
|--------|-------------------------------|-------------------------------------|
| POST   | /api/auth/signup              | name, email, password               |
| POST   | /api/auth/login               | email, password                     |
| POST   | /api/auth/logout              |                                      |
| GET    | /api/auth/me                  | current user (requires cookie)      |
| GET    | /api/products                 | full catalog                        |
| GET    | /api/products/:slug           | one product                         |
| GET    | /api/categories               | category name + count               |
| GET/POST/PUT/DELETE | /api/cart, /api/wishlist | requires sign-in       |
| POST   | /api/orders                   | place an order from a cart payload  |
| GET    | /api/orders/mine              | signed-in user's order history      |
| GET    | /api/orders/:code             | look up one order by its order code |
| \*     | /api/admin/...                | products & orders CRUD, admin only  |

## Notes / next steps

- **Add your real GPay QR**: drop your actual QR code image in as
  `public/images/gpay-qr.png` (same filename, replacing the placeholder) —
  it's already wired into both the checkout page and the order-confirmation
  screen, so no HTML changes are needed. Also worth double-checking the
  "Pay to" / UPI ID text in `checkout.html` matches your real UPI ID.
- Payment is still the UPI "scan and we confirm manually" flow from the
  original mockup — orders are created as `pending_payment` and you move
  them to `placed` / `shipped` from the admin panel. Wiring a real payment
  gateway (Razorpay, Stripe) would replace that step.
- CSV bulk-import in the admin panel wasn't wired up (the "Add product"
  button now works, one product at a time); happy to add CSV import next if
  useful.
- Google sign-in on the login page is still a placeholder.
