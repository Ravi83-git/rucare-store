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

## Run locally

No build step or dependencies — open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Files

- `index.html` — page markup
- `styles.css` — theme, components, 3D tilt + icon animations
- `app.js` — product catalogue, cart, checkout, subscriptions, reviews, tilt engine
- `assets/products/p1.jpg … p21.jpg` — product photos (800×800 JPEG)
