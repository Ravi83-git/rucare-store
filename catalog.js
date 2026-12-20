/* ============================================================
   RuCare.lk product catalog
   Shared by the storefront (app.js) and the Owner Panel (admin.js).
   ============================================================ */
window.RUCARE_CATALOG = [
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
