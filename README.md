# RuCare.lk — Diaper & Care Storefront

Static e-commerce storefront for **RuCare.lk**: baby diapers, adult diapers, wipes & care, combo packs and greeting cards, delivered island-wide across Sri Lanka.

Live preview: https://wbapp-ch5skn0dbhkbsykbi0trpm.apps.workbuddy.host/?sharecode=WQB4CVODLW

## Features

- 21-product catalogue with per-size pricing, trial pack and combos
- Category filters, search, sorting and quick-view product modal
- Cart drawer, wishlist, coupons (`WELCOME10`, `BULK15`, `FREEDEL`)
- Subscribe & save 10% (auto-delivery every 2 weeks / monthly / 2 months) with subscription management (pause / resume / cancel)
- Checkout with Sri Lankan district + postal validation, COD / Card / Bank transfer, standard vs same-day delivery (Colombo, Gampaha, Kalutara)
- Order history, product reviews, FAQ, care guides, newsletter
- Greeting cards section (RuCare Greetings)
- Light / dark theme, responsive layout, 3D tilt cards (mouse, touch, stylus), 3D animated icons, scroll reveal, back-to-top
- State persisted in `localStorage` under `rucare_*_v1` keys

## Owner Panel (`admin.html`)

The store owner signs in at `admin.html` (also linked as **Owner login** in the storefront footer).

- Default passcode: `rucare2026` — change it under **Settings → Owner passcode**
- **Dashboard** — total orders, revenue (excluding cancelled), active subscriptions, orders to fulfil, recent orders, top products
- **Orders** — filter by status, search by order ID / customer / phone, expand an order for customer + delivery details, items and totals, change status (Confirmed → Packed → Dispatched → Delivered / Cancelled), call or WhatsApp the customer, export CSV
- **Subscriptions** — pause, resume or cancel auto-delivery plans
- **Products & prices** — edit selling price and MRP per product (and per size); changes highlight in amber until saved; reset to catalog
- **Settings** — delivery fees (standard / same-day), free-delivery threshold, subscriber discount %, same-day districts, coupons (add / edit / remove), contact details, owner passcode, JSON backup download, reset to defaults

How it works: the panel reads and writes the same `localStorage` keys as the storefront (`rucare_orders_v1`, `rucare_subs_v1`, `rucare_settings_v1`), so order statuses and settings show up in the store immediately.

> **Local mode only:** orders, subscriptions and settings live in the browser on the device where they were created. An order placed on a customer's phone will not appear in the owner's panel on another device. Receiving real multi-device orders needs the cloud backend (database + auth) to be enabled and wired into `app.js` / `admin.js`.

## Run locally

No build step or dependencies — open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Files

- `index.html` — storefront markup
- `catalog.js` — base product catalogue (`window.RUCARE_CATALOG`)
- `app.js` — cart, checkout, subscriptions, reviews, tilt engine; applies owner settings at start-up
- `styles.css` — theme, components, 3D tilt + icon animations
- `admin.html` / `admin.css` / `admin.js` — Owner Panel (login, orders, subscriptions, prices, settings)
- `assets/products/p1.jpg … p21.jpg` — product photos (800×800 JPEG)
