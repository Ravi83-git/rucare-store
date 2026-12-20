/* ============================================================
   RuCare.lk — baby & adult care storefront + RuCare Greetings
   Vanilla JS, no dependencies. Data persisted in localStorage.
   ============================================================ */
(() => {
  'use strict';

  /* ---------------- Catalog ---------------- */
  const PRODUCTS = [
    /* ----- Baby Diapers ----- */
    {
      id: 'p1', name: 'RuCare Baby Diapers — Tape', category: 'Baby Diapers',
      emoji: '👶', grad: 'linear-gradient(135deg,#6366f1,#0ea5e9)',
      rating: 4.8, ratingCount: 214, badge: 'Bestseller', stock: 80, sold: 1240,
      sizes: [
        { label: 'Newborn', sub: 'up to 5 kg', price: 1290, mrp: 1590 },
        { label: 'S', sub: '4–8 kg', price: 1490, mrp: 1790 },
        { label: 'M', sub: '6–11 kg', price: 1690, mrp: 1990 },
        { label: 'L', sub: '9–14 kg', price: 1890, mrp: 2190 },
        { label: 'XL', sub: '12–17 kg', price: 2090, mrp: 2390 },
        { label: 'XXL', sub: '15+ kg', price: 2290, mrp: 2590 }
      ],
      desc: 'Ultra-soft, breathable tape diapers with a 12-hour leak-lock core and wetness indicator — gentle on newborn skin and easy to adjust at every change.',
      features: ['Up to 12 hours absorption', 'Wetness indicator strip', 'Dermatologically tested, chlorine-free'],
      tags: ['tape', 'baby', 'newborn', 'diapers', 'nappies', 's', 'm', 'l', 'xl', 'xxl']
    },
    {
      id: 'p2', name: 'RuCare Baby Diapers — Pants', category: 'Baby Diapers',
      emoji: '🍼', grad: 'linear-gradient(135deg,#14b8a6,#0ea5e9)',
      rating: 4.7, ratingCount: 189, badge: 'Bestseller', stock: 75, sold: 980,
      sizes: [
        { label: 'M', sub: '6–11 kg', price: 1790, mrp: 2090 },
        { label: 'L', sub: '9–14 kg', price: 1990, mrp: 2290 },
        { label: 'XL', sub: '12–17 kg', price: 2190, mrp: 2490 },
        { label: 'XXL', sub: '15–20 kg', price: 2390, mrp: 2690 },
        { label: 'XXXL', sub: '18+ kg', price: 2590, mrp: 2890 }
      ],
      desc: 'Easy pull-up pants with a 360° stretchy waistband and tear-away sides — perfect for active babies and quick changes on the go.',
      features: ['360° stretchy waistband', 'Tear-away sides for easy removal', 'Breathable cotton-soft cover'],
      tags: ['pants', 'pull-up', 'baby', 'diapers', 'nappies', 'm', 'l', 'xl', 'xxl']
    },
    {
      id: 'p3', name: 'NightDry Overnight Diapers — Pants', category: 'Baby Diapers',
      emoji: '🌙', grad: 'linear-gradient(135deg,#312e81,#6366f1)',
      rating: 4.6, ratingCount: 92, badge: 'New', stock: 40, sold: 410,
      sizes: [
        { label: 'L', sub: '9–14 kg', price: 2390, mrp: 2790 },
        { label: 'XL', sub: '12–17 kg', price: 2590, mrp: 2990 },
        { label: 'XXL', sub: '15–20 kg', price: 2790, mrp: 3190 }
      ],
      desc: 'Extra-thick absorbent core for up to 12 hours of dry sleep. Fewer night changes mean better sleep for baby — and for you.',
      features: ['Overnight absorbency core', 'Soft quilted inner layer', 'Up to 12 hours dry sleep'],
      tags: ['night', 'overnight', 'pants', 'baby', 'diapers']
    },
    {
      id: 'p4', name: 'Newborn Trial Pack (3 Diapers)', category: 'Baby Diapers',
      emoji: '🧪', grad: 'linear-gradient(135deg,#f472b6,#fb923c)',
      rating: 4.7, ratingCount: 64, badge: 'Trial', stock: 200, sold: 560,
      sizes: [
        { label: 'Newborn', sub: 'up to 5 kg', price: 190, mrp: 290 },
        { label: 'S', sub: '4–8 kg', price: 190, mrp: 290 },
        { label: 'M', sub: '6–11 kg', price: 190, mrp: 290 }
      ],
      desc: 'New to RuCare or not sure which size fits? Try 3 diapers in your chosen size for just Rs. 190 — limited to one per customer.',
      features: ['3 diapers in your chosen size', 'One trial pack per customer', 'Perfect way to test fit & absorbency'],
      tags: ['trial', 'sample', 'pack', 'newborn', 'baby', 'diapers']
    },

    /* ----- Adult Diapers ----- */
    {
      id: 'p5', name: 'RuCare Adult Diapers — Tape', category: 'Adult Diapers',
      emoji: '🧓', grad: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
      rating: 4.6, ratingCount: 128, badge: 'Bestseller', stock: 55, sold: 690,
      sizes: [
        { label: 'M', sub: 'waist 65–95 cm', price: 1690, mrp: 1990 },
        { label: 'L', sub: 'waist 85–120 cm', price: 1890, mrp: 2190 },
        { label: 'XL', sub: 'waist 110–150 cm', price: 2090, mrp: 2390 }
      ],
      desc: 'Discreet, high-absorbency adult tape diapers designed for comfort and dignity at home or in care — with refastenable tabs for easy changes.',
      features: ['Up to 10 hours protection', 'Odour-lock technology', 'Soft cotton-feel back sheet'],
      tags: ['adult', 'senior', 'elderly', 'tape', 'diapers', 'incontinence', 'care']
    },
    {
      id: 'p6', name: 'RuCare Adult Pull-Up Pants', category: 'Adult Diapers',
      emoji: '🩲', grad: 'linear-gradient(135deg,#0d9488,#10b981)',
      rating: 4.5, ratingCount: 96, badge: null, stock: 48, sold: 470,
      sizes: [
        { label: 'M', sub: 'waist 65–95 cm', price: 1790, mrp: 2090 },
        { label: 'L', sub: 'waist 85–120 cm', price: 1990, mrp: 2290 },
        { label: 'XL', sub: 'waist 110–150 cm', price: 2190, mrp: 2490 }
      ],
      desc: 'Pull-up style for active seniors — looks and feels like regular underwear, with a discreet fit that makes daily life easier.',
      features: ['Discreet underwear-like fit', '360° stretch waistband', 'Tear-away sides for easy removal'],
      tags: ['adult', 'senior', 'pull-up', 'pants', 'diapers', 'incontinence']
    },
    {
      id: 'p7', name: 'Adult Disposable Underpads (10 pcs)', category: 'Adult Diapers',
      emoji: '🛏️', grad: 'linear-gradient(135deg,#0ea5e9,#38bdf8)',
      price: 1190, mrp: 1490, rating: 4.5, ratingCount: 54, badge: null, stock: 60, sold: 310,
      desc: 'Absorbent bed-protector sheets (60 × 90 cm) with a waterproof backing — keeps bedding and mattresses clean and dry at home or in care homes.',
      features: ['10 pads per pack (60 × 90 cm)', 'Super-absorbent core + waterproof back', 'Ideal for home & senior care'],
      tags: ['underpads', 'bed', 'adult', 'senior', 'care', 'disposable']
    },

    /* ----- Wipes & Care ----- */
    {
      id: 'p8', name: 'RuCare Baby Wipes (80 pcs × 2)', category: 'Wipes & Care',
      emoji: '🧻', grad: 'linear-gradient(135deg,#10b981,#84cc16)',
      price: 790, mrp: 990, rating: 4.7, ratingCount: 143, badge: 'Bestseller', stock: 90, sold: 890,
      desc: '99% water, fragrance-free wipes with aloe vera — thick, gentle and safe for newborn skin, hands and faces.',
      features: ['80 sheets × 2 packs', '99% water-based', 'Paraben & alcohol free'],
      tags: ['wipes', 'baby', 'aloe', 'water', 'care', 'cleaning']
    },
    {
      id: 'p9', name: 'RuCare Diaper Rash Cream (50 g)', category: 'Wipes & Care',
      emoji: '🧴', grad: 'linear-gradient(135deg,#f59e0b,#f97316)',
      price: 690, mrp: 890, rating: 4.6, ratingCount: 87, badge: null, stock: 70, sold: 520,
      desc: 'Zinc oxide barrier cream that soothes redness and helps prevent nappy rash from the very first application. Paediatrician tested.',
      features: ['Zinc oxide barrier formula', 'Soothes & prevents nappy rash', 'Paediatrician tested, 50 g tube'],
      tags: ['rash', 'cream', 'baby', 'nappy', 'zinc', 'care']
    },
    {
      id: 'p10', name: 'Gentle Baby Massage Oil (100 ml)', category: 'Wipes & Care',
      emoji: '🌼', grad: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
      price: 850, mrp: 1050, rating: 4.5, ratingCount: 61, badge: null, stock: 50, sold: 280,
      desc: 'Light, non-sticky cold-pressed coconut and almond oil for daily baby massage — absorbs quickly and keeps skin soft.',
      features: ['Cold-pressed coconut & almond oil', 'Non-sticky, fast absorbing', 'Dermatologically tested, 100 ml'],
      tags: ['oil', 'massage', 'baby', 'skin', 'care']
    },
    {
      id: 'p11', name: 'RuCare Gentle Baby Wash (200 ml)', category: 'Wipes & Care',
      emoji: '🛁', grad: 'linear-gradient(135deg,#38bdf8,#818cf8)',
      price: 950, mrp: 1190, rating: 4.5, ratingCount: 38, badge: null, stock: 45, sold: 190,
      desc: 'Tear-free, pH-balanced head-to-toe wash with oat extract — cleanses gently without drying delicate baby skin.',
      features: ['Tear-free & pH balanced', 'With soothing oat extract', 'Free from parabens & sulphates'],
      tags: ['wash', 'baby', 'bath', 'shampoo', 'care']
    },
    {
      id: 'p12', name: 'Adult Wet Wipes (80 pcs)', category: 'Wipes & Care',
      emoji: '💧', grad: 'linear-gradient(135deg,#14b8a6,#22c55e)',
      price: 590, mrp: 750, rating: 4.4, ratingCount: 43, badge: null, stock: 65, sold: 260,
      desc: 'Large, aloe-infused cleansing wipes for comfortable senior care — gentle on fragile skin and easy to use anywhere.',
      features: ['80 large sheets', 'Aloe-infused & alcohol free', 'Resealable pack for freshness'],
      tags: ['wipes', 'adult', 'senior', 'cleansing', 'care']
    },

    /* ----- Combo Packs ----- */
    {
      id: 'p13', name: 'Newborn Essential Combo', category: 'Combo Packs',
      emoji: '🎁', grad: 'linear-gradient(135deg,#f59e0b,#ef4444)',
      rating: 4.8, ratingCount: 76, badge: 'Combo', stock: 35, sold: 340,
      sizes: [
        { label: 'Newborn', sub: 'diaper pack: Newborn', price: 2690, mrp: 3370 },
        { label: 'S', sub: 'diaper pack: S', price: 2890, mrp: 3570 },
        { label: 'M', sub: 'diaper pack: M', price: 3090, mrp: 3770 },
        { label: 'L', sub: 'diaper pack: L', price: 3290, mrp: 3970 }
      ],
      desc: 'Everything a new parent needs in the first weeks: one pack of RuCare tape diapers + baby wipes (80 × 2) + diaper rash cream (50 g) — one box, one price, big savings.',
      features: ['1 × baby diaper pack (choose size)', '1 × baby wipes (80 × 2)', '1 × diaper rash cream 50 g', 'Save up to Rs. 680'],
      tags: ['combo', 'bundle', 'newborn', 'essential', 'gift', 'baby']
    },
    {
      id: 'p14', name: 'Active Baby Pants Combo', category: 'Combo Packs',
      emoji: '🎀', grad: 'linear-gradient(135deg,#ec4899,#8b5cf6)',
      price: 3290, mrp: 4070, rating: 4.7, ratingCount: 52, badge: 'Combo', stock: 28, sold: 210,
      desc: 'For busy little movers: one pack of RuCare baby pants (size L) + baby wipes (80 × 2) + gentle baby wash (200 ml) — everything for bath time and change time.',
      features: ['1 × baby pants pack (size L)', '1 × baby wipes (80 × 2)', '1 × gentle baby wash 200 ml', 'Save Rs. 780'],
      tags: ['combo', 'bundle', 'pants', 'active', 'baby', 'gift']
    },
    {
      id: 'p15', name: 'Senior Care Bundle', category: 'Combo Packs',
      emoji: '🧺', grad: 'linear-gradient(135deg,#6366f1,#14b8a6)',
      price: 3590, mrp: 4470, rating: 4.6, ratingCount: 41, badge: 'Combo', stock: 24, sold: 160,
      desc: 'A complete home-care kit for elderly parents: adult tape diapers (size L) + disposable underpads (10 pcs) + adult wet wipes (80 pcs) — comfort, dignity and convenience in one box.',
      features: ['1 × adult tape diapers (size L)', '1 × disposable underpads (10 pcs)', '1 × adult wet wipes (80 pcs)', 'Save Rs. 880'],
      tags: ['combo', 'bundle', 'senior', 'adult', 'elderly', 'care', 'gift']
    },

    /* ----- Greeting Cards (second business) ----- */
    {
      id: 'p16', name: 'Handmade Birthday Card', category: 'Greeting Cards',
      emoji: '🎂', grad: 'linear-gradient(135deg,#fb7185,#f97316)',
      price: 450, mrp: 590, rating: 4.6, ratingCount: 24, badge: 'New', stock: 120, sold: 140,
      desc: 'Hand-illustrated birthday card printed on premium textured paper with a blank envelope — add a handwritten note and make their day.',
      features: ['A6 size, premium 300 gsm paper', 'Blank envelope included', 'Hand-illustrated design'],
      tags: ['greeting', 'card', 'birthday', 'gift', 'handmade']
    },
    {
      id: 'p17', name: 'Wedding Wishes Card', category: 'Greeting Cards',
      emoji: '💍', grad: 'linear-gradient(135deg,#f59e0b,#eab308)',
      price: 550, mrp: 690, rating: 4.7, ratingCount: 18, badge: null, stock: 80, sold: 95,
      desc: 'Elegant gold-foil wedding card with a heartfelt message inside — a keepsake for the newlyweds.',
      features: ['Gold-foil detailing', 'Includes matching envelope', 'Blank space for your message'],
      tags: ['greeting', 'card', 'wedding', 'gift', 'foil']
    },
    {
      id: 'p18', name: 'New Baby Congratulations Card', category: 'Greeting Cards',
      emoji: '🍼', grad: 'linear-gradient(135deg,#38bdf8,#a78bfa)',
      price: 450, mrp: 590, rating: 4.8, ratingCount: 31, badge: 'Bestseller', stock: 100, sold: 160,
      desc: 'A sweet keepsake card to welcome the newest arrival — pairs perfectly with a RuCare gift box or combo.',
      features: ['A6 size, pastel envelope included', 'Sweet illustrated design', 'Great add-on to a nappy cake or combo'],
      tags: ['greeting', 'card', 'new baby', 'congratulations', 'gift']
    },
    {
      id: 'p19', name: 'Anniversary Love Card', category: 'Greeting Cards',
      emoji: '💐', grad: 'linear-gradient(135deg,#f472b6,#fb7185)',
      price: 499, mrp: 649, rating: 4.5, ratingCount: 16, badge: null, stock: 90, sold: 88,
      desc: 'Warm, modern anniversary card with a rose-gold heart motif and space for your own message.',
      features: ['Rose-gold foil heart', 'Premium textured card', 'Blank inside for your words'],
      tags: ['greeting', 'card', 'anniversary', 'love', 'gift']
    },
    {
      id: 'p20', name: 'Get Well Soon Card', category: 'Greeting Cards',
      emoji: '🌷', grad: 'linear-gradient(135deg,#34d399,#22d3ee)',
      price: 399, mrp: 499, rating: 4.4, ratingCount: 12, badge: null, stock: 70, sold: 60,
      desc: 'A gentle pick-me-up card with a soothing botanical illustration — send warm wishes to someone recovering.',
      features: ['Botanical watercolour design', 'A6 size with kraft envelope', 'Blank inside'],
      tags: ['greeting', 'card', 'get well', 'recovery', 'gift']
    },
    {
      id: 'p21', name: 'Thank You Cards (Pack of 5)', category: 'Greeting Cards',
      emoji: '💌', grad: 'linear-gradient(135deg,#a78bfa,#ec4899)',
      price: 1190, mrp: 1450, rating: 4.6, ratingCount: 20, badge: 'Sale', stock: 60, sold: 74,
      desc: 'Assorted thank-you cards in a kraft envelope set — perfect for gifting, baby showers and thank-you notes.',
      features: ['5 assorted cards + envelopes', 'Kraft paper envelopes', 'Great value pack'],
      tags: ['greeting', 'card', 'thank you', 'pack', 'gift']
    }
  ];

  /* attach generated product photos (p1.jpg … p21.jpg, in catalog order) */
  PRODUCTS.forEach((p, i) => { p.img = 'assets/products/p' + (i + 1) + '.jpg'; });

  const CATEGORIES = ['All', 'Baby Diapers', 'Adult Diapers', 'Wipes & Care', 'Combo Packs', 'Greeting Cards'];
  const CATEGORY_EMOJI = { 'All': '🛍️', 'Baby Diapers': '👶', 'Adult Diapers': '🧓', 'Wipes & Care': '🧴', 'Combo Packs': '🎁', 'Greeting Cards': '💌' };
  const CATEGORY_GRAD = {
    'Baby Diapers': '#14b8a6,#0ea5e9', 'Adult Diapers': '#6366f1,#8b5cf6',
    'Wipes & Care': '#10b981,#84cc16', 'Combo Packs': '#f59e0b,#f97316', 'Greeting Cards': '#ec4899,#f43f5e'
  };

  const COUPONS = {
    WELCOME10: { type: 'percent', value: 10, max: 500, min: 2500, label: '10% off (up to Rs. 500)' },
    BULK15: { type: 'percent', value: 15, max: 2000, min: 10000, label: '15% off (up to Rs. 2,000) above Rs. 10,000' },
    FREEDEL: { type: 'shipping', label: 'Free standard delivery' }
  };

  const FREE_SHIP_THRESHOLD = 5000;
  const SHIP_STANDARD = 350;
  const SHIP_SAMEDAY = 600;
  const SUB_DISCOUNT = 0.10;
  const SAME_DAY_DISTRICTS = ['Colombo', 'Gampaha', 'Kalutara'];

  const FREQ = {
    '2weeks': { label: 'Every 2 weeks', short: '2 weeks', days: 14 },
    'monthly': { label: 'Every month', short: 'month', days: 30 },
    '2months': { label: 'Every 2 months', short: '2 months', days: 60 }
  };

  const DISTRICTS = ['Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara', 'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee', 'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla', 'Monaragala', 'Ratnapura', 'Kegalle'];

  const K = {
    cart: 'rucare_cart_v1',
    wish: 'rucare_wish_v1',
    orders: 'rucare_orders_v1',
    subs: 'rucare_subs_v1',
    reviews: 'rucare_reviews_v1',
    coupon: 'rucare_coupon_v1',
    theme: 'rucare_theme_v1',
    dealEnd: 'rucare_deal_end_v1',
    delivery: 'rucare_delivery_v1'
  };

  /* ---------------- Icons ---------------- */
  const ICON = {
    heart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2px"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
  };

  /* ---------------- Helpers ---------------- */
  const store = {
    get(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ }
    }
  };

  const state = {
    cart: store.get(K.cart, []),
    wishlist: store.get(K.wish, []),
    orders: store.get(K.orders, []),
    subs: store.get(K.subs, []),
    reviews: store.get(K.reviews, {}),
    coupon: store.get(K.coupon, null),
    theme: store.get(K.theme, 'light'),
    delivery: store.get(K.delivery, 'standard'),
    query: '',
    category: 'All',
    sort: 'featured'
  };
  if (!Array.isArray(state.cart)) state.cart = [];
  if (!Array.isArray(state.wishlist)) state.wishlist = [];
  if (!Array.isArray(state.orders)) state.orders = [];
  if (!Array.isArray(state.subs)) state.subs = [];
  if (!state.reviews || typeof state.reviews !== 'object') state.reviews = {};
  if (state.delivery !== 'sameday') state.delivery = 'standard';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmt = n => 'Rs. ' + Number(n).toLocaleString('en-US');
  const byId = id => PRODUCTS.find(p => p.id === id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const starsHTML = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  const pad2 = n => String(n).padStart(2, '0');
  const dateFmt = d => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  function hasSizes(p) { return !!(p.sizes && p.sizes.length); }

  function priceOf(p, size) {
    if (hasSizes(p)) {
      const s = p.sizes.find(x => x.label === size) || p.sizes[0];
      return { price: s.price, mrp: s.mrp };
    }
    return { price: p.price, mrp: p.mrp };
  }

  function variesPrice(p) {
    return hasSizes(p) && new Set(p.sizes.map(s => s.price)).size > 1;
  }

  function discountPct(price, mrp) {
    return Math.round((mrp - price) / mrp * 100);
  }

  function scrollToShop() {
    const el = $('#shop');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Toast ---------------- */
  function toast(msg, type = 'success') {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast toast-' + type;
    const glyph = type === 'error' ? '!' : type === 'info' ? 'i' : '✓';
    el.innerHTML = '<span class="toast-ic">' + glyph + '</span><span>' + esc(msg) + '</span>';
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  /* ---------------- Layers ---------------- */
  function openLayer(el) {
    $$('.drawer.open, .modal.open').forEach(x => {
      if (x !== el) { x.classList.remove('open'); x.setAttribute('aria-hidden', 'true'); }
    });
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    const ov = $('#overlay');
    if (ov) ov.classList.add('show');
    document.body.classList.add('no-scroll');
    const focusable = el.querySelector('button, input, select, textarea, a[href]');
    if (focusable) setTimeout(() => { try { focusable.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }

  function closeLayers() {
    $$('.drawer.open, .modal.open').forEach(el => {
      el.classList.remove('open');
      el.setAttribute('aria-hidden', 'true');
    });
    const ov = $('#overlay');
    if (ov) ov.classList.remove('show');
    document.body.classList.remove('no-scroll');
  }

  /* ---------------- Cart ---------------- */
  const lineKey = item => item.id + '|' + (item.size || '') + '|' + (item.freq || '');

  function saveCart() { store.set(K.cart, state.cart); }
  function cartCount() { return state.cart.reduce((s, i) => s + i.qty, 0); }

  function lineInfo(item) {
    const p = byId(item.id);
    if (!p) return null;
    const base = priceOf(p, item.size);
    const unit = item.freq && FREQ[item.freq] ? Math.round(base.price * (1 - SUB_DISCOUNT)) : base.price;
    return {
      key: lineKey(item), id: item.id, size: item.size || '', qty: item.qty,
      freq: item.freq && FREQ[item.freq] ? item.freq : null,
      product: p, price: base.price, mrp: base.mrp, unit, lineTotal: unit * item.qty
    };
  }

  function addToCart(id, qty = 1, opts = {}) {
    const p = byId(id);
    if (!p) return;
    const size = hasSizes(p) ? (opts.size || p.sizes[0].label) : '';
    const freq = opts.freq && FREQ[opts.freq] ? opts.freq : null;
    const maxQty = Math.min(p.stock, 10);
    const key = lineKey({ id, size, freq });
    const existing = state.cart.find(i => lineKey(i) === key);
    if (existing) existing.qty = Math.min(existing.qty + qty, maxQty);
    else state.cart.push({ id, size, qty: Math.min(qty, maxQty), freq });
    saveCart();
    renderCart();
    updateBadges();
    if (!opts.silent) toast(p.name + (size && hasSizes(p) ? ' (' + size + ')' : '') + (freq ? ' · subscription' : '') + ' added to cart', 'success');
  }

  function setQty(key, qty) {
    const item = state.cart.find(i => lineKey(i) === key);
    if (!item) return;
    const p = byId(item.id);
    const maxQty = p ? Math.min(p.stock, 10) : 10;
    if (qty <= 0) state.cart = state.cart.filter(i => lineKey(i) !== key);
    else item.qty = Math.min(qty, maxQty);
    saveCart();
    renderCart();
    updateBadges();
  }

  function removeFromCart(key) {
    const item = state.cart.find(i => lineKey(i) === key);
    const p = item ? byId(item.id) : null;
    state.cart = state.cart.filter(i => lineKey(i) !== key);
    saveCart();
    renderCart();
    updateBadges();
    if (p) toast(p.name + ' removed from cart', 'info');
  }

  function getTotals() {
    const items = state.cart.map(lineInfo).filter(Boolean);
    const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);

    let discount = 0;
    let freeShip = false;
    let coupon = null;
    if (state.coupon && COUPONS[state.coupon] && subtotal > 0) {
      const c = COUPONS[state.coupon];
      if (c.type === 'percent' && subtotal >= c.min) {
        discount = Math.min(Math.round(subtotal * c.value / 100), c.max);
        coupon = state.coupon;
      } else if (c.type === 'shipping') {
        freeShip = true;
        coupon = state.coupon;
      }
    }
    const afterDiscount = subtotal - discount;
    let shipping = 0;
    if (subtotal > 0) {
      if (state.delivery === 'sameday') shipping = SHIP_SAMEDAY;
      else shipping = (freeShip || afterDiscount >= FREE_SHIP_THRESHOLD) ? 0 : SHIP_STANDARD;
    }
    return {
      items, subtotal, discount, shipping,
      total: afterDiscount + shipping, coupon,
      delivery: state.delivery,
      freeShip: subtotal > 0 && shipping === 0
    };
  }

  function applyCoupon(code) {
    code = String(code || '').trim().toUpperCase();
    if (!code) { toast('Enter a coupon code', 'error'); return; }
    const c = COUPONS[code];
    if (!c) { toast('Invalid coupon code: ' + code, 'error'); return; }
    const subtotal = state.cart.map(lineInfo).filter(Boolean).reduce((s, i) => s + i.lineTotal, 0);
    if (subtotal <= 0) { toast('Add something to your cart first', 'error'); return; }
    if (c.type === 'percent' && subtotal < c.min) {
      toast('Add items worth ' + fmt(c.min - subtotal) + ' more to use ' + code, 'error');
      return;
    }
    state.coupon = code;
    store.set(K.coupon, code);
    renderCart();
    toast('Coupon ' + code + ' applied — ' + c.label, 'success');
  }

  /* ---------------- Wishlist ---------------- */
  function toggleWishlist(id) {
    const p = byId(id);
    if (!p) return;
    const i = state.wishlist.indexOf(id);
    if (i >= 0) { state.wishlist.splice(i, 1); toast('Removed from wishlist', 'info'); }
    else { state.wishlist.push(id); toast(p.name + ' added to wishlist', 'success'); }
    store.set(K.wish, state.wishlist);
    updateBadges();
    renderProducts();
    renderWishlist();
  }

  /* ---------------- Reviews ---------------- */
  const REVIEW_NAMES = ['Nadeesha P.', 'Kasun F.', 'Ishara J.', 'Tharindu S.', 'Dilani W.', 'Chamara R.', 'Sanduni K.', 'Ruwan A.'];
  const REVIEW_TEXTS = [
    'Exactly as described — great quality and fast delivery to my area. Very happy with the purchase.',
    'Been using it for a few weeks now. Absorbent, soft and no leaks at all. Totally worth it.',
    'Well packed and sealed. Cash on delivery made it so easy — will order again.',
    'Great value for money. The team was helpful on WhatsApp when I had a question about sizes.',
    'Bought this for my family and it was a big help. Highly recommend RuCare.'
  ];

  function getReviews(p) {
    const idx = PRODUCTS.findIndex(x => x.id === p.id);
    const seed = [
      { name: REVIEW_NAMES[idx % REVIEW_NAMES.length], rating: 5, text: REVIEW_TEXTS[idx % REVIEW_TEXTS.length], date: '12 Nov 2026' },
      { name: REVIEW_NAMES[(idx + 3) % REVIEW_NAMES.length], rating: idx % 3 === 0 ? 4 : 5, text: REVIEW_TEXTS[(idx + 2) % REVIEW_TEXTS.length], date: '28 Oct 2026' }
    ];
    const mine = (state.reviews[p.id] || []).map(r => ({ ...r, date: r.date || 'Recently' }));
    return [...mine, ...seed];
  }

  function reviewsHTML(p) {
    const reviews = getReviews(p);
    return `
      <div class="rv-head">
        <h3>Customer reviews <span class="muted">(${p.ratingCount + (state.reviews[p.id] || []).length})</span></h3>
        <div class="rv-score">
          <strong>${p.rating}</strong>
          <div><span class="stars">${starsHTML(p.rating)}</span><small>${p.ratingCount} verified ratings</small></div>
        </div>
      </div>
      <div class="rv-list">
        ${reviews.slice(0, 4).map(r => `
          <div class="rv-item">
            <div class="rv-avatar">${esc(String(r.name || 'A').charAt(0).toUpperCase())}</div>
            <div class="rv-body">
              <div class="rv-top"><strong>${esc(r.name)}</strong><span class="stars small">${starsHTML(r.rating)}</span></div>
              <p>${esc(r.text)}</p>
              <small class="muted">${esc(r.date)}</small>
            </div>
          </div>`).join('')}
      </div>
      <form id="reviewForm" class="rv-form" data-id="${p.id}" novalidate>
        <h4>Write a review</h4>
        <div class="form-grid">
          <div class="field"><label for="rvName">Your name</label><input id="rvName" placeholder="e.g. Nimali" maxlength="40"></div>
          <div class="field"><label for="rvRating">Rating</label>
            <select id="rvRating">
              <option value="5">★★★★★ — Excellent</option>
              <option value="4">★★★★☆ — Good</option>
              <option value="3">★★★☆☆ — Average</option>
              <option value="2">★★☆☆☆ — Poor</option>
              <option value="1">★☆☆☆☆ — Terrible</option>
            </select>
          </div>
          <div class="field span-2"><label for="rvText">Your review</label><textarea id="rvText" rows="3" placeholder="What did you like or dislike?" maxlength="600"></textarea></div>
        </div>
        <button type="submit" class="btn btn-dark btn-sm">Submit review</button>
      </form>`;
  }

  function submitReview(form) {
    const id = form.dataset.id;
    const p = byId(id);
    if (!p) return;
    const name = ($('#rvName') && $('#rvName').value.trim()) || 'Anonymous';
    const rating = parseInt($('#rvRating') && $('#rvRating').value, 10) || 5;
    const text = ($('#rvText') && $('#rvText').value.trim()) || '';
    if (text.length < 5) { toast('Please write a few words about the product', 'error'); return; }
    if (!state.reviews[id]) state.reviews[id] = [];
    state.reviews[id].unshift({
      name, rating, text,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    });
    store.set(K.reviews, state.reviews);
    const box = $('#pmReviews');
    if (box) box.innerHTML = reviewsHTML(p);
    toast('Thanks! Your review has been posted', 'success');
  }

  /* ---------------- Render: categories ---------------- */
  function categoryCounts() {
    const counts = {};
    PRODUCTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return counts;
  }

  function renderCategories() {
    const grid = $('#categoryGrid');
    if (!grid) return;
    const counts = categoryCounts();
    grid.innerHTML = CATEGORIES.filter(c => c !== 'All').map(c => {
      const rep = PRODUCTS.find(p => p.category === c);
      return `
      <button type="button" class="cat-card tilt" data-goto-cat="${esc(c)}">
        <span class="cat-ic"><img src="${rep ? rep.img : ''}" alt="${esc(c)}" loading="lazy"></span>
        <span class="cat-name">${esc(c)}</span>
        <span class="cat-count">${counts[c] || 0} products</span>
        <span class="tilt-glare" aria-hidden="true"></span>
      </button>`;
    }).join('');
  }

  function renderCategoryPills() {
    const wrap = $('#categoryPills');
    if (!wrap) return;
    const counts = categoryCounts();
    wrap.innerHTML = CATEGORIES.map(c => `
      <button type="button" class="pill ${state.category === c ? 'active' : ''}" data-cat="${esc(c)}">
        ${esc(c)}${c !== 'All' ? `<span>${counts[c] || 0}</span>` : ''}
      </button>`).join('');
  }

  /* ---------------- Render: products ---------------- */
  function productCard(p) {
    const first = priceOf(p, null);
    const off = discountPct(first.price, first.mrp);
    const wished = state.wishlist.includes(p.id);
    const badgeCls = p.badge ? 'badge-' + p.badge.toLowerCase() : '';
    return `
      <article class="pc tilt" data-id="${p.id}">
        <div class="pc-art" data-action="open" style="--grad:${p.grad}">
          ${p.badge ? `<span class="pc-badge ${badgeCls}">${p.badge}</span>` : ''}
          <button type="button" class="wish-btn ${wished ? 'active' : ''}" data-action="wish" aria-label="${wished ? 'Remove from' : 'Add to'} wishlist">${ICON.heart}</button>
          <img class="pc-img" src="${p.img}" alt="${esc(p.name)}" loading="lazy" decoding="async">
          <span class="pc-quick">Quick view</span>
        </div>
        <div class="pc-body">
          <div class="pc-cat">${esc(p.category)}</div>
          <h3 class="pc-name" data-action="open">${esc(p.name)}</h3>
          <div class="pc-rating"><span class="star">★</span> ${p.rating} <span class="muted">(${p.ratingCount})</span></div>
          <div class="pc-price">
            <span class="price">${variesPrice(p) ? '<small class="from">from</small> ' : ''}${fmt(first.price)}</span>
            <s class="mrp">${fmt(first.mrp)}</s>
            <span class="off">${off}% off</span>
          </div>
          ${hasSizes(p) && p.sizes.length > 1 ? `<div class="pc-sizes-hint">${p.sizes.length} sizes available</div>` : ''}
          <button type="button" class="btn btn-primary pc-add" data-action="add">${ICON.cart} Add to cart</button>
        </div>
        <span class="tilt-glare" aria-hidden="true"></span>
      </article>`;
  }

  function filteredProducts() {
    const q = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter(p => {
      if (state.category !== 'All' && p.category !== state.category) return false;
      if (!q) return true;
      const sizeLabels = hasSizes(p) ? p.sizes.map(s => s.label + ' ' + (s.sub || '')).join(' ') : '';
      const hay = (p.name + ' ' + p.category + ' ' + p.desc + ' ' + sizeLabels + ' ' + (p.tags || []).join(' ')).toLowerCase();
      return hay.includes(q);
    });
    switch (state.sort) {
      case 'price-asc': list = [...list].sort((a, b) => priceOf(a, null).price - priceOf(b, null).price); break;
      case 'price-desc': list = [...list].sort((a, b) => priceOf(b, null).price - priceOf(a, null).price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'discount': {
        const d = p => { const x = priceOf(p, null); return discountPct(x.price, x.mrp); };
        list = [...list].sort((a, b) => d(b) - d(a));
        break;
      }
      case 'newest': list = [...list].reverse(); break;
      default: break;
    }
    return list;
  }

  function renderProducts() {
    const grid = $('#productGrid');
    if (!grid) return;
    const list = filteredProducts();
    grid.innerHTML = list.map(productCard).join('');
    const total = PRODUCTS.length;
    const q = state.query.trim();
    const rc = $('#resultCount');
    if (rc) {
      rc.innerHTML = q
        ? `Showing <strong>${list.length}</strong> of ${total} results for “${esc(q)}”`
        : `Showing <strong>${list.length}</strong> of ${total} products`;
    }
    const empty = $('#emptyState');
    if (empty) empty.hidden = list.length !== 0;
    const clear = $('#clearFilters');
    if (clear) clear.hidden = !(q || state.category !== 'All' || state.sort !== 'featured');
  }

  /* ---------------- Render: cart ---------------- */
  function updateBadges() {
    const c = cartCount();
    const w = state.wishlist.length;
    const cb = $('#cartCount');
    const wb = $('#wishlistCount');
    if (cb) { cb.textContent = c; cb.classList.toggle('zero', c === 0); }
    if (wb) { wb.textContent = w; wb.classList.toggle('zero', w === 0); }
  }

  function metaTags(it) {
    let html = '';
    if (it.size && hasSizes(it.product)) html += `<span class="meta-pill">Size: ${esc(it.size)}</span>`;
    if (it.freq && FREQ[it.freq]) html += `<span class="meta-pill sub">🔁 ${FREQ[it.freq].label} · −10%</span>`;
    return html ? `<div class="ci-meta">${html}</div>` : '';
  }

  function renderCart() {
    const t = getTotals();
    const countEl = $('#cartDrawerCount');
    if (countEl) countEl.textContent = cartCount();

    /* shipping progress */
    const sp = $('#shipProgress');
    if (sp) {
      if (!t.subtotal) {
        sp.innerHTML = '';
      } else if (t.delivery === 'sameday') {
        sp.innerHTML = `
          <div class="sp-text">🛵 <strong>Same-day delivery</strong> selected (Colombo &amp; suburbs) — ${fmt(SHIP_SAMEDAY)}</div>
          <div class="sp-bar"><span style="width:100%"></span></div>`;
      } else {
        const base = Math.max(0, t.subtotal - t.discount);
        const free = t.shipping === 0;
        const pct = free ? 100 : Math.min(100, Math.round(base / FREE_SHIP_THRESHOLD * 100));
        sp.innerHTML = `
          <div class="sp-text">${free
            ? 'You have unlocked <strong>FREE standard delivery</strong>!'
            : `Add <strong>${fmt(FREE_SHIP_THRESHOLD - base)}</strong> more to unlock <strong>FREE delivery</strong>`}</div>
          <div class="sp-bar"><span style="width:${pct}%"></span></div>`;
      }
    }

    /* items */
    const itemsEl = $('#cartItems');
    if (itemsEl) {
      if (!t.items.length) {
        itemsEl.innerHTML = `
          <div class="empty-state">
            <div class="empty-ic">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add diapers, wipes or a care combo to get started.</p>
            <button type="button" class="btn btn-primary" data-action="go-shop">Start shopping ${ICON.arrow}</button>
          </div>`;
      } else {
        itemsEl.innerHTML = t.items.map(it => {
          const p = it.product;
          return `
          <div class="cart-item" data-key="${esc(it.key)}">
            <div class="ci-art" style="--grad:${p.grad}"><img src="${p.img}" alt="" loading="lazy"></div>
            <div class="ci-info">
              <div class="ci-name">${esc(p.name)}</div>
              ${metaTags(it)}
              <div class="ci-price">${fmt(it.unit)}${it.freq ? ` <s>${fmt(it.price)}</s>` : ` <s>${fmt(it.mrp)}</s>`}</div>
              <div class="ci-controls">
                <div class="qty-stepper">
                  <button type="button" data-action="dec" data-key="${esc(it.key)}" aria-label="Decrease quantity">−</button>
                  <span>${it.qty}</span>
                  <button type="button" data-action="inc" data-key="${esc(it.key)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="ci-remove" data-action="remove" data-key="${esc(it.key)}" aria-label="Remove ${esc(p.name)}">${ICON.trash}</button>
              </div>
            </div>
            <div class="ci-total">${fmt(it.lineTotal)}</div>
          </div>`;
        }).join('');
      }
    }

    /* footer */
    const foot = $('#cartFoot');
    if (foot) {
      if (!t.items.length) {
        foot.innerHTML = '';
      } else {
        const hasSub = t.items.some(i => i.freq);
        foot.innerHTML = `
          <div class="coupon-box">
            ${t.coupon
              ? `<div class="coupon-applied">${ICON.check}<span><strong>${esc(t.coupon)}</strong> applied</span><button type="button" data-action="remove-coupon" aria-label="Remove coupon">${ICON.close}</button></div>`
              : `<div class="coupon-row">
                   <input id="couponInput" type="text" placeholder="Enter coupon code" autocomplete="off" aria-label="Coupon code">
                   <button type="button" class="btn btn-dark btn-sm" data-action="apply-coupon">Apply</button>
                 </div>
                 <div class="coupon-hints">Try:
                   ${Object.keys(COUPONS).map(c => `<button type="button" class="coupon-chip" data-action="use-coupon" data-code="${c}">${c}</button>`).join('')}
                 </div>`}
          </div>
          <div class="summary">
            <div class="sum-row"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
            ${t.discount ? `<div class="sum-row discount"><span>Coupon discount</span><span>−${fmt(t.discount)}</span></div>` : ''}
            <div class="sum-row"><span>${t.delivery === 'sameday' ? 'Same-day delivery' : 'Standard delivery'}</span><span>${t.shipping === 0 ? '<span class="free-tag">FREE</span>' : fmt(t.shipping)}</span></div>
            <div class="sum-row total"><span>Total</span><span>${fmt(t.total)}</span></div>
          </div>
          ${hasSub ? '<p class="sub-cart-note">🔁 Subscription items renew automatically — manage them anytime in “My Subscriptions”.</p>' : ''}
          <button type="button" class="btn btn-primary btn-block" data-action="checkout">Proceed to checkout ${ICON.arrow}</button>
          <p class="secure-note">${ICON.shield} Cash on Delivery · Card · Bank transfer</p>`;
      }
    }
  }

  /* ---------------- Render: wishlist ---------------- */
  function renderWishlist() {
    const el = $('#wishlistItems');
    const foot = $('#wishlistFoot');
    const countEl = $('#wishlistDrawerCount');
    if (countEl) countEl.textContent = state.wishlist.length;
    if (!el) return;

    if (!state.wishlist.length) {
      el.innerHTML = `
        <div class="empty-state">
          <div class="empty-ic">💝</div>
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart on any product to save it for later.</p>
          <button type="button" class="btn btn-primary" data-action="go-shop">Browse products ${ICON.arrow}</button>
        </div>`;
      if (foot) foot.innerHTML = '';
      return;
    }

    el.innerHTML = state.wishlist.map(id => {
      const p = byId(id);
      if (!p) return '';
      const first = priceOf(p, null);
      return `
        <div class="cart-item wish-item" data-id="${p.id}">
          <div class="ci-art" style="--grad:${p.grad}"><img src="${p.img}" alt="" loading="lazy"></div>
          <div class="ci-info">
            <button type="button" class="ci-name" style="text-align:left" data-action="open-wish" data-id="${p.id}">${esc(p.name)}</button>
            <div class="ci-price">${variesPrice(p) ? '<small class="from">from</small> ' : ''}${fmt(first.price)} <s>${fmt(first.mrp)}</s></div>
            <div class="ci-controls">
              <button type="button" class="btn btn-dark btn-sm" data-action="move-to-cart" data-id="${p.id}">${ICON.cart} Move to cart</button>
              <button type="button" class="ci-remove" data-action="remove-wish" data-id="${p.id}" aria-label="Remove from wishlist">${ICON.trash}</button>
            </div>
          </div>
        </div>`;
    }).join('');

    if (foot) {
      foot.innerHTML = `<button type="button" class="btn btn-primary btn-block" data-action="wish-add-all">Add all to cart ${ICON.cart}</button>`;
    }
  }

  /* ---------------- Product modal ---------------- */
  function sizeChipsHTML(p) {
    if (!hasSizes(p)) return '';
    return `
      <div class="pm-sizes">
        <span class="pm-label">Select size</span>
        <div class="size-chips" id="pmSizes">
          ${p.sizes.map((s, i) => `
            <button type="button" class="size-chip ${i === 0 ? 'active' : ''}" data-action="size" data-size="${esc(s.label)}">
              <strong>${esc(s.label)}</strong><small>${esc(s.sub || '')}</small>
            </button>`).join('')}
        </div>
      </div>`;
  }

  function openProduct(id) {
    const p = byId(id);
    if (!p) return;
    const first = priceOf(p, null);
    const off = discountPct(first.price, first.mrp);
    const wished = state.wishlist.includes(p.id);
    const badgeCls = p.badge ? 'badge-' + p.badge.toLowerCase() : '';
    const card = $('#productModalCard');
    if (!card) return;
    card.innerHTML = `
      <button type="button" class="modal-close icon-btn" data-close aria-label="Close product">${ICON.close}</button>
      <div class="pm-grid">
        <div class="pm-art" style="--grad:${p.grad}">
          ${p.badge ? `<span class="pc-badge ${badgeCls}">${p.badge}</span>` : ''}
          <img class="pm-img" src="${p.img}" alt="${esc(p.name)}">
          <span class="pm-off" id="pmOff">${off}% OFF</span>
        </div>
        <div class="pm-info">
          <div class="pm-cat">${esc(p.category)}</div>
          <h2 class="pm-name">${esc(p.name)}</h2>
          <div class="pm-rating">
            <span class="stars">${starsHTML(p.rating)}</span>
            <strong>${p.rating}</strong>
            <span class="muted">· ${p.ratingCount} ratings</span>
          </div>
          <div class="pm-price">
            <span class="price" id="pmPrice">${fmt(first.price)}</span>
            <s class="mrp" id="pmMrp">${fmt(first.mrp)}</s>
          </div>
          <p class="pm-desc">${esc(p.desc)}</p>
          ${sizeChipsHTML(p)}
          <ul class="pm-features">
            ${p.features.map(f => `<li>${ICON.check} ${esc(f)}</li>`).join('')}
          </ul>
          <div class="pm-sub-box">
            <label class="sub-switch" for="pmSub">
              <input type="checkbox" id="pmSub">
              <span class="switch-ui"></span>
              <span class="sub-switch-text"><strong>Subscribe &amp; save 10%</strong><small>Automatic delivery — pause or cancel anytime</small></span>
            </label>
            <select id="pmFreq" class="freq-select" aria-label="Delivery frequency">
              ${Object.keys(FREQ).map(k => `<option value="${k}">${FREQ[k].label}</option>`).join('')}
            </select>
            <div class="pm-sub-note" id="pmSubNote" hidden></div>
          </div>
          <div class="pm-stock">
            ${p.stock <= 10 ? `<span class="low">Only ${p.stock} left in stock</span>` : '<span class="in">In stock</span>'}
            <span class="muted">· ${p.sold}+ sold</span>
          </div>
          <div class="pm-actions">
            <div class="qty-stepper qty-lg">
              <button type="button" data-action="qty-dec" aria-label="Decrease quantity">−</button>
              <span id="pmQty" data-qty="1">1</span>
              <button type="button" data-action="qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary" data-action="pm-add" data-id="${p.id}">${ICON.cart} Add to cart</button>
            <button type="button" class="btn btn-ghost wish-toggle ${wished ? 'active' : ''}" data-action="pm-wish" data-id="${p.id}">${ICON.heart}<span>${wished ? 'Saved' : 'Wishlist'}</span></button>
          </div>
          <button type="button" class="btn btn-dark btn-block" data-action="pm-buy" data-id="${p.id}">Buy now ${ICON.arrow}</button>
        </div>
      </div>
      <div class="pm-reviews" id="pmReviews">${reviewsHTML(p)}</div>`;
    card.scrollTop = 0;
    openLayer($('#productModal'));
  }

  function selectedPmSize(p) {
    const active = $('#productModal .size-chip.active');
    if (active) return active.dataset.size;
    return hasSizes(p) ? p.sizes[0].label : '';
  }

  function updatePmPrice() {
    const modal = $('#productModal');
    const addBtn = modal && modal.querySelector('[data-action="pm-add"]');
    if (!addBtn) return;
    const p = byId(addBtn.dataset.id);
    if (!p) return;
    const size = selectedPmSize(p);
    const base = priceOf(p, size);
    const subOn = !!($('#pmSub') && $('#pmSub').checked);
    const unit = subOn ? Math.round(base.price * (1 - SUB_DISCOUNT)) : base.price;
    const priceEl = $('#pmPrice'), mrpEl = $('#pmMrp'), offEl = $('#pmOff'), noteEl = $('#pmSubNote');
    if (priceEl) priceEl.textContent = fmt(unit);
    if (mrpEl) mrpEl.textContent = fmt(base.mrp);
    if (offEl) offEl.textContent = discountPct(base.price, base.mrp) + '% OFF';
    if (noteEl) {
      if (subOn) {
        const freq = $('#pmFreq') ? $('#pmFreq').value : 'monthly';
        noteEl.hidden = false;
        noteEl.innerHTML = `You save <strong>${fmt(base.price - unit)}</strong> per pack · ${FREQ[freq].label} · first auto-delivery in ${FREQ[freq].short}`;
      } else {
        noteEl.hidden = true;
        noteEl.innerHTML = '';
      }
    }
  }

  /* ---------------- Checkout ---------------- */
  const payOption = (name, value, title, emoji, sub, checked) => `
    <label class="pay-opt">
      <input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''}>
      <span class="pay-radio"></span>
      <span class="pay-ic">${emoji}</span>
      <span class="pay-txt"><strong>${title}</strong><small>${sub}</small></span>
    </label>`;

  function renderPayExtra(method) {
    const el = $('#payExtra');
    if (!el) return;
    const total = getTotals().total;
    if (method === 'COD') {
      el.innerHTML = `<p class="pay-note">Pay <strong>${fmt(total)}</strong> in cash when your order arrives. Our courier will call you before delivery — please keep exact change ready.</p>`;
    } else if (method === 'Card') {
      el.innerHTML = `
        <div class="form-grid">
          <div class="field span-2"><label for="payCard">Card number</label><input id="payCard" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456"></div>
          <div class="field"><label for="payExp">Expiry</label><input id="payExp" maxlength="5" placeholder="MM/YY"></div>
          <div class="field"><label for="payCvv">CVV</label><input id="payCvv" type="password" maxlength="4" placeholder="•••"></div>
        </div>
        <p class="pay-note">Visa &amp; Mastercard accepted. Demo mode — card details are not stored or charged.</p>`;
    } else if (method === 'Bank') {
      el.innerHTML = `
        <div class="bank-box">
          <div><small>Bank</small><strong>Commercial Bank of Ceylon</strong></div>
          <div><small>Account name</small><strong>RuCare (Pvt) Ltd</strong></div>
          <div><small>Account number</small><strong>8001 2345 6789</strong></div>
          <div><small>Branch</small><strong>Colombo 07</strong></div>
        </div>
        <p class="pay-note">Transfer <strong>${fmt(total)}</strong> and send the slip to our WhatsApp (+94 77 123 4567). Your order is confirmed once payment is received.</p>`;
    }
  }

  function checkoutSummaryHTML(t) {
    return `
      <h3>Order summary</h3>
      <div class="co-items">
        ${t.items.map(it => {
          const p = it.product;
          return `
          <div class="co-item">
            <div class="co-thumb" style="--grad:${p.grad}"><img src="${p.img}" alt="" loading="lazy"><span class="co-qty">${it.qty}</span></div>
            <div class="co-name">${esc(p.name)}
              ${it.size && hasSizes(p) ? `<small class="co-meta">Size: ${esc(it.size)}</small>` : ''}
              ${it.freq ? `<small class="co-meta sub">🔁 ${FREQ[it.freq].label} · −10%</small>` : ''}
            </div>
            <div class="co-price">${fmt(it.lineTotal)}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="summary">
        <div class="sum-row"><span>Subtotal</span><span id="coSubtotal">${fmt(t.subtotal)}</span></div>
        <div class="sum-row discount" id="coDiscountRow" ${t.discount ? '' : 'hidden'}><span>Coupon discount</span><span id="coDiscount">−${fmt(t.discount)}</span></div>
        <div class="sum-row"><span id="coShipLabel">${t.delivery === 'sameday' ? 'Same-day delivery' : 'Standard delivery'}</span><span id="coShipping">${t.shipping === 0 ? '<span class="free-tag">FREE</span>' : fmt(t.shipping)}</span></div>
        <div class="sum-row total"><span>Total</span><span id="coTotal">${fmt(t.total)}</span></div>
      </div>
      <button type="submit" form="checkoutForm" class="btn btn-primary btn-block" id="coPlaceBtn">Place order · ${fmt(t.total)}</button>
      <p class="secure-note">${ICON.shield} Your details are safe with us</p>`;
  }

  function renderCheckout() {
    const t = getTotals();
    const card = $('#checkoutCard');
    if (!card) return;
    card.innerHTML = `
      <button type="button" class="modal-close icon-btn" data-close aria-label="Close checkout">${ICON.close}</button>
      <div class="checkout-grid">
        <div class="checkout-form-wrap">
          <div class="modal-eyebrow">Secure checkout</div>
          <h2 class="modal-title">Delivery &amp; payment</h2>
          <form id="checkoutForm" novalidate>
            <div class="form-section">
              <h3>Contact &amp; shipping address</h3>
              <div class="form-grid">
                <div class="field"><label for="ckName">Full name</label><input id="ckName" placeholder="e.g. Nimali Perera" autocomplete="name"><small class="err" data-err="name"></small></div>
                <div class="field"><label for="ckPhone">Mobile number</label><input id="ckPhone" inputmode="numeric" maxlength="10" placeholder="07X XXX XXXX" autocomplete="tel"><small class="err" data-err="phone"></small></div>
                <div class="field span-2"><label for="ckEmail">Email</label><input id="ckEmail" type="email" placeholder="you@example.com" autocomplete="email"><small class="err" data-err="email"></small></div>
                <div class="field span-2"><label for="ckAddress">Address</label><input id="ckAddress" placeholder="House no., street, area" autocomplete="street-address"><small class="err" data-err="address"></small></div>
                <div class="field"><label for="ckCity">City / Town</label><input id="ckCity" placeholder="e.g. Dehiwala"><small class="err" data-err="city"></small></div>
                <div class="field"><label for="ckDistrict">District</label>
                  <select id="ckDistrict">
                    <option value="">Select district</option>
                    ${DISTRICTS.map(d => `<option value="${d}">${d}</option>`).join('')}
                  </select><small class="err" data-err="district"></small>
                </div>
                <div class="field"><label for="ckPostal">Postal code</label><input id="ckPostal" inputmode="numeric" maxlength="5" placeholder="5-digit postal code"><small class="err" data-err="postal"></small></div>
              </div>
            </div>

            <div class="form-section">
              <h3>Delivery method</h3>
              <div class="pay-methods">
                ${payOption('deliveryMethod', 'standard', 'Standard delivery', '🚚', '2–4 working days · Pronto / Domex / Prompt · ' + fmt(SHIP_STANDARD) + ' (free over Rs. 5,000)', state.delivery !== 'sameday')}
                ${payOption('deliveryMethod', 'sameday', 'Same-day delivery', '🛵', 'Colombo & suburbs · PickMe Flash / Uber Connect · ' + fmt(SHIP_SAMEDAY), state.delivery === 'sameday')}
              </div>
            </div>

            <div class="form-section">
              <h3>Payment method</h3>
              <div class="pay-methods cols-3">
                ${payOption('payMethod', 'COD', 'Cash on delivery', '💵', 'Pay when it arrives', true)}
                ${payOption('payMethod', 'Card', 'Card payment', '💳', 'Visa / Mastercard', false)}
                ${payOption('payMethod', 'Bank', 'Bank transfer', '🏦', 'Direct deposit', false)}
              </div>
              <div class="pay-extra" id="payExtra"></div>
            </div>
          </form>
        </div>
        <aside class="checkout-summary" id="checkoutSummary">${checkoutSummaryHTML(t)}</aside>
      </div>`;
    renderPayExtra('COD');
    card.scrollTop = 0;
  }

  function updateCheckoutTotals() {
    const t = getTotals();
    const set = (sel, val) => { const el = $(sel); if (el) el.innerHTML = val; };
    set('#coSubtotal', fmt(t.subtotal));
    const discRow = $('#coDiscountRow');
    if (discRow) discRow.hidden = !t.discount;
    set('#coDiscount', '−' + fmt(t.discount));
    set('#coShipLabel', t.delivery === 'sameday' ? 'Same-day delivery' : 'Standard delivery');
    set('#coShipping', t.shipping === 0 ? '<span class="free-tag">FREE</span>' : fmt(t.shipping));
    set('#coTotal', fmt(t.total));
    const btn = $('#coPlaceBtn');
    if (btn) btn.textContent = 'Place order · ' + fmt(t.total);
    /* keep pay note amount in sync */
    const checked = document.querySelector('input[name="payMethod"]:checked');
    if (checked) renderPayExtra(checked.value);
  }

  function openCheckout() {
    const t = getTotals();
    if (!t.items.length) { toast('Your cart is empty', 'error'); return; }
    renderCheckout();
    openLayer($('#checkoutModal'));
  }

  function placeOrder(form) {
    const val = id => { const el = $('#' + id, form); return el ? el.value.trim() : ''; };
    const data = {
      name: val('ckName'),
      phone: val('ckPhone').replace(/\D/g, ''),
      email: val('ckEmail'),
      address: val('ckAddress'),
      city: val('ckCity'),
      district: val('ckDistrict'),
      postal: val('ckPostal')
    };
    const deliveryInput = form.querySelector('input[name="deliveryMethod"]:checked');
    const delivery = deliveryInput ? deliveryInput.value : 'standard';
    const payInput = form.querySelector('input[name="payMethod"]:checked');
    const pay = payInput ? payInput.value : 'COD';

    const errors = {};
    if (data.name.length < 2) errors.name = 'Please enter your full name';
    if (!/^0\d{9}$/.test(data.phone)) errors.phone = 'Enter a valid 10-digit number starting with 0 (e.g. 0771234567)';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address';
    if (data.address.length < 5) errors.address = 'Please enter your full address';
    if (data.city.length < 2) errors.city = 'Enter your city or town';
    if (!data.district) errors.district = 'Please select your district';
    else if (delivery === 'sameday' && !SAME_DAY_DISTRICTS.includes(data.district)) errors.district = 'Same-day delivery is only available in Colombo, Gampaha & Kalutara — choose standard delivery instead';
    if (!/^\d{5}$/.test(data.postal)) errors.postal = 'Enter a valid 5-digit postal code';

    $$('.err', form).forEach(el => { el.textContent = ''; });
    $$('.field', form).forEach(el => el.classList.remove('has-error'));

    const keys = Object.keys(errors);
    if (keys.length) {
      keys.forEach(k => {
        const errEl = form.querySelector('[data-err="' + k + '"]');
        if (errEl) {
          errEl.textContent = errors[k];
          const field = errEl.closest('.field');
          if (field) field.classList.add('has-error');
        }
      });
      const first = form.querySelector('.field.has-error input, .field.has-error select');
      if (first) first.focus();
      toast('Please fix the highlighted fields', 'error');
      return;
    }

    const t = getTotals();
    if (!t.items.length) { toast('Your cart is empty', 'error'); return; }

    const payLabels = { COD: 'Cash on Delivery', Card: 'Card', Bank: 'Bank Transfer' };
    const deliveryLabels = { standard: 'Standard delivery (2–4 working days)', sameday: 'Same-day delivery (PickMe Flash / Uber Connect)' };
    const now = Date.now();
    const eta = delivery === 'sameday' ? new Date(now) : new Date(now + 4 * 864e5);

    const order = {
      id: 'RC-' + now.toString(36).toUpperCase().slice(-5) + Math.floor(10 + Math.random() * 90),
      date: new Date(now).toISOString(),
      items: t.items.map(it => ({
        id: it.id, name: it.product.name, price: it.unit, listPrice: it.price, qty: it.qty,
        size: it.size, freq: it.freq, emoji: it.product.emoji, grad: it.product.grad, img: it.product.img
      })),
      totals: { subtotal: t.subtotal, discount: t.discount, shipping: t.shipping, total: t.total },
      coupon: t.coupon || null,
      customer: data,
      payment: payLabels[pay] || pay,
      delivery: deliveryLabels[delivery] || delivery,
      deliveryCode: delivery,
      status: 'Confirmed',
      eta: eta.toISOString()
    };

    /* create subscriptions for auto-delivery items */
    const createdSubs = [];
    order.items.forEach(it => {
      if (it.freq && FREQ[it.freq]) {
        const sub = {
          id: 'SUB-' + now.toString(36).toUpperCase().slice(-4) + Math.floor(100 + Math.random() * 900),
          productId: it.id, name: it.name, size: it.size, qty: it.qty, freq: it.freq,
          price: it.price, emoji: it.emoji, grad: it.grad, img: it.img,
          status: 'Active',
          nextDelivery: new Date(now + FREQ[it.freq].days * 864e5).toISOString(),
          createdAt: new Date(now).toISOString()
        };
        state.subs.unshift(sub);
        createdSubs.push(sub);
      }
    });
    if (createdSubs.length) store.set(K.subs, state.subs);

    state.orders.unshift(order);
    store.set(K.orders, state.orders);
    state.cart = [];
    state.coupon = null;
    saveCart();
    store.set(K.coupon, null);

    renderProducts();
    renderCart();
    renderWishlist();
    updateBadges();

    showOrderSuccess(order, createdSubs);
  }

  function showOrderSuccess(order, createdSubs) {
    const card = $('#checkoutCard');
    if (!card) return;
    const eta = order.deliveryCode === 'sameday'
      ? 'Today (same-day)'
      : dateFmt(order.eta);
    const first = (order.customer.name || 'there').split(' ')[0];
    const subNote = createdSubs && createdSubs.length
      ? `<div class="success-sub-note">🔁 <strong>${createdSubs.length} subscription${createdSubs.length > 1 ? 's' : ''} activated.</strong> Next auto-delivery: ${esc(dateFmt(createdSubs[0].nextDelivery))} · ${esc(FREQ[createdSubs[0].freq].label)}. Manage anytime in “My Subscriptions”.</div>`
      : '';
    card.innerHTML = `
      <div class="success-view">
        <div class="success-ic">${ICON.check}</div>
        <h2>Order placed successfully!</h2>
        <p class="success-sub">Thank you, ${esc(first)}. We've received your order and it's being prepared with care.</p>
        <div class="success-meta">
          <div><small>Order ID</small><strong>${esc(order.id)}</strong></div>
          <div><small>Amount</small><strong>${fmt(order.totals.total)}</strong></div>
          <div><small>Payment</small><strong>${esc(order.payment)}</strong></div>
          <div><small>${order.deliveryCode === 'sameday' ? 'Delivery' : 'Expected delivery'}</small><strong>${esc(eta)}</strong></div>
        </div>
        ${subNote}
        <div class="success-actions">
          <button type="button" class="btn btn-primary" data-action="view-orders">View my orders</button>
          <button type="button" class="btn btn-ghost" data-close>Continue shopping</button>
        </div>
      </div>`;
    card.scrollTop = 0;
  }

  /* ---------------- Orders ---------------- */
  function itemMeta(it) {
    let html = '';
    if (it.size) html += `<small>Size: ${esc(it.size)}</small>`;
    if (it.freq && FREQ[it.freq]) html += `<small>🔁 ${FREQ[it.freq].label}</small>`;
    return html ? `<div class="oi-meta">${html}</div>` : '';
  }

  function openOrders() {
    const card = $('#ordersCard');
    if (!card) return;
    const steps = ['Confirmed', 'Packed', 'Dispatched', 'Delivered'];
    const orders = state.orders;

    const body = orders.length === 0
      ? `<div class="empty-state">
           <div class="empty-ic">📦</div>
           <h3>No orders yet</h3>
           <p>When you place an order, it will show up here with live status.</p>
           <button type="button" class="btn btn-primary" data-action="go-shop">Start shopping ${ICON.arrow}</button>
         </div>`
      : orders.map(o => {
          const date = new Date(o.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
          const eta = o.deliveryCode === 'sameday' ? 'Today' : new Date(o.eta).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
          const qty = o.items.reduce((s, i) => s + i.qty, 0);
          return `
            <div class="order-card">
              <div class="order-head">
                <div><strong>${esc(o.id)}</strong><small>Placed on ${esc(date)} · ${o.deliveryCode === 'sameday' ? 'Same-day delivery' : 'Arriving by ' + esc(eta)}</small></div>
                <span class="status-pill">● ${esc(o.status)}</span>
              </div>
              <div class="order-items">
                ${o.items.map(it => `
                  <div class="order-item">
                    <div class="oi-art" style="--grad:${it.grad}">${it.img ? `<img src="${it.img}" alt="">` : it.emoji}</div>
                    <div class="oi-info"><span>${esc(it.name)}</span>${itemMeta(it)}<small>Qty ${it.qty} · ${fmt(it.price)} each</small></div>
                    <span class="oi-price">${fmt(it.price * it.qty)}</span>
                  </div>`).join('')}
              </div>
              <div class="track">
                ${steps.map((s, i) => `<div class="track-step ${i === 0 ? 'done' : ''}"><span class="dot"></span><small>${s}</small></div>`).join('')}
              </div>
              <div class="order-foot"><span>${qty} item${qty > 1 ? 's' : ''} · ${esc(o.payment)}</span><strong>${fmt(o.totals.total)}</strong></div>
            </div>`;
        }).join('');

    card.innerHTML = `
      <button type="button" class="modal-close icon-btn" data-close aria-label="Close orders">${ICON.close}</button>
      <div class="modal-eyebrow">Order history</div>
      <h2 class="modal-title">My orders</h2>
      ${body}
      ${orders.length ? `<button type="button" class="btn btn-ghost btn-block" data-open="subs">🔁 Manage my subscriptions</button>` : ''}`;
    card.scrollTop = 0;
    openLayer($('#ordersModal'));
  }

  /* ---------------- Subscriptions ---------------- */
  function openSubs() {
    const card = $('#subsCard');
    if (!card) return;
    const subs = state.subs;
    const body = subs.length === 0
      ? `<div class="empty-state">
           <div class="empty-ic">🔁</div>
           <h3>No subscriptions yet</h3>
           <p>Choose “Subscribe &amp; save 10%” on any diaper or care product and we'll deliver it automatically — you never run out.</p>
           <button type="button" class="btn btn-primary" data-action="go-shop">Start a subscription ${ICON.arrow}</button>
         </div>`
      : subs.map(s => {
          const paused = s.status === 'Paused';
          return `
            <div class="sub-item ${paused ? 'paused' : ''}" data-id="${s.id}">
              <div class="ci-art" style="--grad:${s.grad}">${s.img ? `<img src="${s.img}" alt="">` : s.emoji}</div>
              <div class="sub-item-body">
                <div class="sub-item-top">
                  <strong>${esc(s.name)}</strong>
                  <span class="sub-status ${paused ? 'paused' : 'active'}">${paused ? 'Paused' : 'Active'}</span>
                </div>
                <div class="ci-meta">
                  ${s.size ? `<span class="meta-pill">Size: ${esc(s.size)}</span>` : ''}
                  <span class="meta-pill sub">🔁 ${FREQ[s.freq] ? FREQ[s.freq].label : s.freq}</span>
                  <span class="meta-pill">Qty ${s.qty}</span>
                </div>
                <div class="sub-item-line">${fmt(s.price)} per delivery <s>${fmt(Math.round(s.price / (1 - SUB_DISCOUNT)))}</s> · 10% subscriber price</div>
                <div class="sub-item-next">${paused ? '⏸ Auto-delivery paused — resume anytime' : '📦 Next delivery: <strong>' + esc(dateFmt(s.nextDelivery)) + '</strong>'}</div>
                <div class="sub-item-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-action="sub-toggle" data-id="${s.id}">${paused ? 'Resume' : 'Pause'}</button>
                  <button type="button" class="btn btn-ghost btn-sm sub-cancel" data-action="sub-cancel" data-id="${s.id}">Cancel</button>
                </div>
              </div>
            </div>`;
        }).join('');

    card.innerHTML = `
      <button type="button" class="modal-close icon-btn" data-close aria-label="Close subscriptions">${ICON.close}</button>
      <div class="modal-eyebrow">Auto-delivery</div>
      <h2 class="modal-title">My subscriptions</h2>
      ${body}`;
    card.scrollTop = 0;
    openLayer($('#subsModal'));
  }

  /* ---------------- Countdown ---------------- */
  function getDealEnd() {
    let end = store.get(K.dealEnd, 0);
    if (!end || end < Date.now()) {
      end = Date.now() + 24 * 3600 * 1000;
      store.set(K.dealEnd, end);
    }
    return end;
  }

  function tickCountdown() {
    const diff = Math.max(0, getDealEnd() - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const hEl = $('#cdH'), mEl = $('#cdM'), sEl = $('#cdS');
    if (hEl) hEl.textContent = pad2(h);
    if (mEl) mEl.textContent = pad2(m);
    if (sEl) sEl.textContent = pad2(s);
  }

  /* ---------------- Copy coupon ---------------- */
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) { toast('Copy failed — code is ' + text, 'info'); }
    ta.remove();
  }

  function copyCode(code) {
    const done = () => toast('Code ' + code + ' copied — apply it in your cart', 'success');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(() => fallbackCopy(code, done));
    } else {
      fallbackCopy(code, done);
    }
  }

  /* ---------------- Mobile menu / filters ---------------- */
  function closeMobileMenu() {
    const menu = $('#mobileMenu');
    const btn = $('#menuToggle');
    if (menu) menu.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function setQuery(v, source) {
    state.query = v;
    const hs = $('#headerSearch'), ss = $('#shopSearch'), ms = $('#mobileSearch');
    if (hs && source !== 'header') hs.value = v;
    if (ss && source !== 'shop') ss.value = v;
    if (ms && source !== 'mobile') ms.value = v;
    renderProducts();
  }

  function setCategory(cat) {
    state.category = CATEGORIES.includes(cat) ? cat : 'All';
    renderCategoryPills();
    renderProducts();
  }

  function resetFilters() {
    state.query = '';
    state.category = 'All';
    state.sort = 'featured';
    const hs = $('#headerSearch'), ss = $('#shopSearch'), ms = $('#mobileSearch'), sel = $('#sortSelect');
    if (hs) hs.value = '';
    if (ss) ss.value = '';
    if (ms) ms.value = '';
    if (sel) sel.value = 'featured';
    renderCategoryPills();
    renderProducts();
  }

  /* ---------------- Events ---------------- */
  function bindEvents() {
    const overlay = $('#overlay');
    if (overlay) overlay.addEventListener('click', closeLayers);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeLayers(); closeMobileMenu(); }
    });

    /* header */
    const themeBtn = $('#themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', state.theme);
        store.set(K.theme, state.theme);
      });
    }

    const menuToggle = $('#menuToggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const menu = $('#mobileMenu');
        if (!menu) return;
        const open = menu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    const mobileMenu = $('#mobileMenu');
    if (mobileMenu) {
      mobileMenu.addEventListener('click', e => {
        if (e.target.closest('a')) closeMobileMenu();
      });
    }

    const headerSearch = $('#headerSearch');
    if (headerSearch) {
      headerSearch.addEventListener('input', e => setQuery(e.target.value, 'header'));
      headerSearch.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); scrollToShop(); }
      });
    }
    const shopSearch = $('#shopSearch');
    if (shopSearch) shopSearch.addEventListener('input', e => setQuery(e.target.value, 'shop'));
    const mobileSearch = $('#mobileSearch');
    if (mobileSearch) {
      mobileSearch.addEventListener('input', e => setQuery(e.target.value, 'mobile'));
      mobileSearch.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); closeMobileMenu(); scrollToShop(); }
      });
    }

    const sortSelect = $('#sortSelect');
    if (sortSelect) sortSelect.addEventListener('change', e => { state.sort = e.target.value; renderProducts(); });

    const clearBtn = $('#clearFilters');
    if (clearBtn) clearBtn.addEventListener('click', resetFilters);
    const emptyClear = $('#emptyClear');
    if (emptyClear) emptyClear.addEventListener('click', resetFilters);

    window.addEventListener('scroll', () => {
      const header = $('#siteHeader');
      if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });

    /* global delegated clicks */
    document.addEventListener('click', e => {
      const copy = e.target.closest('[data-copy]');
      if (copy) { copyCode(copy.dataset.copy); return; }

      const openBtn = e.target.closest('[data-open]');
      if (openBtn) {
        e.preventDefault();
        const what = openBtn.dataset.open;
        closeMobileMenu();
        if (what === 'orders') openOrders();
        else if (what === 'subs') openSubs();
        else if (what === 'cart') openLayer($('#cartDrawer'));
        else if (what === 'wishlist') openLayer($('#wishlistDrawer'));
        return;
      }

      const closeBtn = e.target.closest('[data-close]');
      if (closeBtn) { closeLayers(); return; }

      const catLink = e.target.closest('[data-goto-cat]');
      if (catLink) {
        e.preventDefault();
        setCategory(catLink.dataset.gotoCat);
        closeMobileMenu();
        scrollToShop();
        return;
      }

      const deals = e.target.closest('[data-deals]');
      if (deals) {
        state.sort = 'discount';
        if (sortSelect) sortSelect.value = 'discount';
        renderProducts();
        scrollToShop();
        return;
      }

      const pill = e.target.closest('#categoryPills [data-cat]');
      if (pill) { setCategory(pill.dataset.cat); return; }
    });

    /* product grid */
    const grid = $('#productGrid');
    if (grid) {
      grid.addEventListener('click', e => {
        const target = e.target.closest('[data-action]');
        if (!target) return;
        const card = target.closest('.pc');
        if (!card) return;
        const id = card.dataset.id;
        const action = target.dataset.action;
        if (action === 'add') addToCart(id, 1);
        else if (action === 'wish') toggleWishlist(id);
        else if (action === 'open') openProduct(id);
      });
    }

    /* cart drawer */
    const cartDrawer = $('#cartDrawer');
    if (cartDrawer) {
      cartDrawer.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const key = btn.dataset.key;
        if (action === 'inc') {
          const item = state.cart.find(i => lineKey(i) === key);
          if (item) setQty(key, item.qty + 1);
        } else if (action === 'dec') {
          const item = state.cart.find(i => lineKey(i) === key);
          if (item) setQty(key, item.qty - 1);
        } else if (action === 'remove') {
          removeFromCart(key);
        } else if (action === 'apply-coupon') {
          const input = $('#couponInput');
          applyCoupon(input ? input.value : '');
        } else if (action === 'use-coupon') {
          applyCoupon(btn.dataset.code);
        } else if (action === 'remove-coupon') {
          state.coupon = null;
          store.set(K.coupon, null);
          renderCart();
          toast('Coupon removed', 'info');
        } else if (action === 'checkout') {
          openCheckout();
        } else if (action === 'go-shop') {
          closeLayers();
          scrollToShop();
        }
      });
      cartDrawer.addEventListener('keydown', e => {
        if (e.key === 'Enter' && e.target && e.target.id === 'couponInput') {
          e.preventDefault();
          applyCoupon(e.target.value);
        }
      });
    }

    /* wishlist drawer */
    const wishDrawer = $('#wishlistDrawer');
    if (wishDrawer) {
      wishDrawer.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === 'move-to-cart') {
          addToCart(id, 1, { silent: true });
          state.wishlist = state.wishlist.filter(w => w !== id);
          store.set(K.wish, state.wishlist);
          updateBadges();
          renderProducts();
          renderWishlist();
          toast('Moved to cart', 'success');
        } else if (action === 'remove-wish') {
          toggleWishlist(id);
        } else if (action === 'open-wish') {
          closeLayers();
          openProduct(id);
        } else if (action === 'wish-add-all') {
          const ids = [...state.wishlist];
          ids.forEach(wid => addToCart(wid, 1, { silent: true }));
          state.wishlist = [];
          store.set(K.wish, state.wishlist);
          updateBadges();
          renderProducts();
          renderWishlist();
          if (ids.length) toast(ids.length + ' item' + (ids.length > 1 ? 's' : '') + ' added to cart', 'success');
        } else if (action === 'go-shop') {
          closeLayers();
          scrollToShop();
        }
      });
    }

    /* product modal */
    const productModal = $('#productModal');
    if (productModal) {
      productModal.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const qtyEl = $('#pmQty');
        const addBtn = productModal.querySelector('[data-action="pm-add"]');
        const currentId = addBtn ? addBtn.dataset.id : null;
        const p = byId(currentId);

        if (action === 'size') {
          $$('.size-chip', productModal).forEach(c => c.classList.remove('active'));
          btn.classList.add('active');
          updatePmPrice();
        } else if (action === 'qty-inc' || action === 'qty-dec') {
          if (!p || !qtyEl) return;
          let q = parseInt(qtyEl.dataset.qty, 10) || 1;
          const max = Math.min(p.stock, 10);
          q = action === 'qty-inc' ? Math.min(q + 1, max) : Math.max(1, q - 1);
          qtyEl.dataset.qty = String(q);
          qtyEl.textContent = String(q);
        } else if (action === 'pm-add') {
          const q = qtyEl ? (parseInt(qtyEl.dataset.qty, 10) || 1) : 1;
          const size = p ? selectedPmSize(p) : '';
          const freq = ($('#pmSub') && $('#pmSub').checked && $('#pmFreq')) ? $('#pmFreq').value : null;
          addToCart(btn.dataset.id, q, { size, freq });
        } else if (action === 'pm-buy') {
          const q = qtyEl ? (parseInt(qtyEl.dataset.qty, 10) || 1) : 1;
          const size = p ? selectedPmSize(p) : '';
          const freq = ($('#pmSub') && $('#pmSub').checked && $('#pmFreq')) ? $('#pmFreq').value : null;
          addToCart(btn.dataset.id, q, { size, freq, silent: true });
          closeLayers();
          openCheckout();
        } else if (action === 'pm-wish') {
          const id = btn.dataset.id;
          toggleWishlist(id);
          const on = state.wishlist.includes(id);
          btn.classList.toggle('active', on);
          const label = btn.querySelector('span');
          if (label) label.textContent = on ? 'Saved' : 'Wishlist';
        }
      });
      productModal.addEventListener('change', e => {
        if (e.target && (e.target.id === 'pmSub' || e.target.id === 'pmFreq')) updatePmPrice();
      });
    }

    /* checkout modal */
    const checkoutModal = $('#checkoutModal');
    if (checkoutModal) {
      checkoutModal.addEventListener('click', e => {
        const btn = e.target.closest('[data-action="view-orders"]');
        if (btn) { closeLayers(); openOrders(); }
      });
    }

    /* orders modal */
    const ordersModal = $('#ordersModal');
    if (ordersModal) {
      ordersModal.addEventListener('click', e => {
        const btn = e.target.closest('[data-action="go-shop"]');
        if (btn) { closeLayers(); scrollToShop(); }
      });
    }

    /* subscriptions modal */
    const subsModal = $('#subsModal');
    if (subsModal) {
      subsModal.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === 'go-shop') {
          closeLayers();
          scrollToShop();
        } else if (action === 'sub-toggle') {
          const sub = state.subs.find(s => s.id === id);
          if (!sub) return;
          if (sub.status === 'Paused') {
            sub.status = 'Active';
            sub.nextDelivery = new Date(Date.now() + FREQ[sub.freq].days * 864e5).toISOString();
            toast('Subscription resumed — next delivery ' + dateFmt(sub.nextDelivery), 'success');
          } else {
            sub.status = 'Paused';
            toast('Subscription paused — resume anytime', 'info');
          }
          store.set(K.subs, state.subs);
          openSubs();
        } else if (action === 'sub-cancel') {
          state.subs = state.subs.filter(s => s.id !== id);
          store.set(K.subs, state.subs);
          toast('Subscription cancelled', 'info');
          openSubs();
        }
      });
    }

    /* clear checkout field error while typing */
    document.addEventListener('input', e => {
      const t = e.target;
      if (t && t.closest && t.closest('#checkoutForm')) {
        const field = t.closest('.field');
        if (field) {
          field.classList.remove('has-error');
          const err = field.querySelector('.err');
          if (err) err.textContent = '';
        }
      }
    });

    /* delegated change: payment, delivery, checkout district */
    document.addEventListener('change', e => {
      const t = e.target;
      if (!t) return;
      if (t.closest && t.closest('#checkoutForm')) {
        const field = t.closest('.field');
        if (field) {
          field.classList.remove('has-error');
          const err = field.querySelector('.err');
          if (err) err.textContent = '';
        }
      }
      if (t.name === 'payMethod') {
        renderPayExtra(t.value);
      } else if (t.name === 'deliveryMethod') {
        state.delivery = t.value === 'sameday' ? 'sameday' : 'standard';
        store.set(K.delivery, state.delivery);
        updateCheckoutTotals();
        renderCart();
        if (state.delivery === 'sameday') toast('Same-day delivery selected — Colombo & suburbs', 'info');
      } else if (t.id === 'ckDistrict' && t.value && !SAME_DAY_DISTRICTS.includes(t.value)) {
        const same = document.querySelector('#checkoutForm input[name="deliveryMethod"][value="sameday"]');
        if (same && same.checked) {
          const std = document.querySelector('#checkoutForm input[name="deliveryMethod"][value="standard"]');
          if (std) {
            std.checked = true;
            state.delivery = 'standard';
            store.set(K.delivery, 'standard');
            updateCheckoutTotals();
            renderCart();
            toast('Same-day delivery is only for Colombo, Gampaha & Kalutara — switched to standard', 'info');
          }
        }
      }
    });

    /* delegated form submits */
    document.addEventListener('submit', e => {
      const form = e.target;
      if (!form || !form.id) return;
      if (form.id === 'checkoutForm') { e.preventDefault(); placeOrder(form); }
      else if (form.id === 'reviewForm') { e.preventDefault(); submitReview(form); }
      else if (form.id === 'newsletterForm') {
        e.preventDefault();
        const emailEl = $('#nlEmail');
        const email = emailEl ? emailEl.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Please enter a valid email address', 'error'); return; }
        toast("You're subscribed! Your 10% off code: WELCOME10", 'success');
        form.reset();
      }
    });
  }

  /* ---------------- 3D tilt cards (mouse / touch / stylus) ---------------- */
  function initTilt() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const SELECTOR = '.pc, .cat-card, .why-card, .testi-card, .guide-card, .sub-card, .sub-step, .deal-banner, .cards-banner, .nl-card, .hero-card, .hero-chip, .faq-item';
    let active = null;
    let pointerId = null;
    let maxDeg = 9;
    let raf = 0;
    let last = null;

    function glareOf(el) {
      let g = el.querySelector(':scope > .tilt-glare');
      if (!g) {
        g = document.createElement('span');
        g.className = 'tilt-glare';
        g.setAttribute('aria-hidden', 'true');
        el.appendChild(g);
      }
      return g;
    }

    document.querySelectorAll(SELECTOR).forEach(el => {
      if (!el.classList.contains('tilt')) {
        el.classList.add('tilt');
        glareOf(el);
      }
    });

    function apply() {
      raf = 0;
      if (!active || !last) return;
      const r = active.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = Math.min(1, Math.max(0, (last.x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (last.y - r.top) / r.height));
      active.style.setProperty('--tilt-y', ((px - 0.5) * 2 * maxDeg).toFixed(2) + 'deg');
      active.style.setProperty('--tilt-x', ((0.5 - py) * 2 * maxDeg).toFixed(2) + 'deg');
      active.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      active.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }

    function track(x, y) {
      last = { x: x, y: y };
      if (!raf) raf = requestAnimationFrame(apply);
    }

    function start(el, e, touch) {
      if (active && active !== el) stop(false);
      if (el._touchTimer) { clearTimeout(el._touchTimer); el._touchTimer = null; }
      active = el;
      const raw = getComputedStyle(el).getPropertyValue('--tilt-max');
      maxDeg = parseFloat(raw) || 9;
      el.classList.add('is-tilting');
      if (touch) el.classList.add('is-touching');
      glareOf(el);
      track(e.clientX, e.clientY);
    }

    function stop(settle) {
      if (!active) return;
      const el = active;
      active = null;
      last = null;
      el.classList.remove('is-tilting');
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
      if (settle) {
        el.classList.add('is-touching');
        el._touchTimer = setTimeout(() => { el.classList.remove('is-touching'); el._touchTimer = null; }, 380);
      } else {
        el.classList.remove('is-touching');
      }
    }

    const elFrom = t => (t && t.closest ? t.closest(SELECTOR) : null);

    /* mouse + hovering stylus */
    document.addEventListener('pointermove', e => {
      const hovering = e.pointerType === 'mouse' || (e.pointerType === 'pen' && e.buttons === 0 && pointerId === null);
      if (hovering) {
        const el = elFrom(e.target);
        if (el) {
          if (active !== el) start(el, e, false);
          else track(e.clientX, e.clientY);
        } else if (active) {
          stop(false);
        }
      } else if (pointerId === e.pointerId && active) {
        track(e.clientX, e.clientY);
      }
    }, { passive: true });

    /* finger or pen touching the card */
    document.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || pointerId !== null) return;
      const el = elFrom(e.target);
      if (!el) return;
      pointerId = e.pointerId;
      start(el, e, true);
    }, { passive: true });

    document.addEventListener('pointerup', e => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      pointerId = null;
      stop(true);
    }, { passive: true });

    document.addEventListener('pointercancel', e => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      pointerId = null;
      stop(false);
    }, { passive: true });

    document.addEventListener('pointerout', e => {
      if (e.pointerType !== 'mouse' || !active) return;
      const to = e.relatedTarget;
      if (to && active.contains(to)) return;
      if (!to || !to.closest || !to.closest(SELECTOR)) stop(false);
    });

    document.documentElement.addEventListener('pointerleave', () => { if (pointerId === null) stop(false); });
    window.addEventListener('scroll', () => { if (pointerId === null) stop(false); }, { passive: true });
    window.addEventListener('blur', () => { if (pointerId === null) stop(false); });
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = document.querySelectorAll('.section-head, .deal-banner, .sub-card, .why-card, .guide-card, .testi-card, .cards-banner, .nl-card, .faq-list, .cat-card');
    if (!targets.length) return;

    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
    });

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in');
        io.unobserve(el);
        setTimeout(() => { el.style.transitionDelay = ''; }, 1000);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    targets.forEach(el => io.observe(el));
  }

  /* ---------------- Back to top ---------------- */
  function initToTop() {
    const btn = $('#toTop');
    if (!btn) return;
    const onScroll = () => btn.classList.toggle('show', window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------- Init ---------------- */
  function init() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');

    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderCategories();
    renderCategoryPills();
    renderProducts();
    renderCart();
    renderWishlist();
    updateBadges();
    tickCountdown();
    setInterval(tickCountdown, 1000);
    bindEvents();
    initReveal();
    initTilt();
    initToTop();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
