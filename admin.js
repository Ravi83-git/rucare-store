/* ============================================================
   RuCare.lk — Owner Panel logic (local mode)
   Reads/writes the same localStorage keys the storefront uses:
     ruсare_orders_v1, rucare_subs_v1, rucare_settings_v1
   so status changes and settings show up in the storefront
   immediately (same browser / device).
   ============================================================ */
(function () {
  'use strict';

  const CATALOG = (window.RUCARE_CATALOG || []).map(p => JSON.parse(JSON.stringify(p)));
  CATALOG.forEach(p => { if (!p.img) p.img = 'assets/products/' + p.id + '.jpg'; });

  const DISTRICTS = ['Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara', 'Hambantota', 'Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu', 'Batticaloa', 'Ampara', 'Trincomalee', 'Kurunegala', 'Puttalam', 'Anuradhapura', 'Polonnaruwa', 'Badulla', 'Monaragala', 'Ratnapura', 'Kegalle'];

  const ORDER_STATUSES = ['Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Cancelled'];
  const FREQ_LABELS = { '2weeks': 'Every 2 weeks', 'monthly': 'Every month', '2months': 'Every 2 months' };
  const FREQ_DAYS = { '2weeks': 14, 'monthly': 30, '2months': 60 };
  const DEFAULT_PASS = 'rucare2026';

  const K = {
    orders: 'rucare_orders_v1',
    subs: 'rucare_subs_v1',
    settings: 'rucare_settings_v1',
    admin: 'rucare_admin_v1',
    session: 'rucare_admin_session_v1'
  };

  const DEFAULT_COUPONS = {
    WELCOME10: { type: 'percent', value: 10, max: 500, min: 2500, label: '10% off (up to Rs. 500)' },
    BULK15: { type: 'percent', value: 15, max: 2000, min: 10000, label: '15% off (up to Rs. 2,000) above Rs. 10,000' },
    FREEDEL: { type: 'shipping', label: 'Free standard delivery' }
  };

  /* ---------------- Tiny helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clone = v => JSON.parse(JSON.stringify(v));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => 'Rs. ' + Number(n || 0).toLocaleString('en-US');

  const store = {
    get(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
  };

  const sess = {
    get() { try { return sessionStorage.getItem(K.session) === '1'; } catch (e) { return false; } },
    set(v) { try { if (v) sessionStorage.setItem(K.session, '1'); else sessionStorage.removeItem(K.session); } catch (e) { /* ignore */ } }
  };

  function hash(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  const hashPass = pass => hash('rucare::' + pass + '::owner-v1');

  function adminRec() {
    const r = store.get(K.admin, null);
    return (r && typeof r.passHash === 'string') ? r : { passHash: hashPass(DEFAULT_PASS) };
  }

  const fmtDate = iso => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };
  const fmtDay = iso => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const freqLabel = f => FREQ_LABELS[f] || f || '';
  const statusClass = s => ({ Confirmed: 'st-confirmed', Packed: 'st-packed', Dispatched: 'st-dispatched', Delivered: 'st-delivered', Cancelled: 'st-cancelled' }[s] || 'st-confirmed');

  function waNum(phone) {
    let d = String(phone || '').replace(/\D/g, '');
    if (d.length === 10 && d.charAt(0) === '0') d = '94' + d.slice(1);
    return d;
  }

  /* ---------------- Data access ---------------- */
  const getOrders = () => { const o = store.get(K.orders, []); return Array.isArray(o) ? o : []; };
  const getSubs = () => { const o = store.get(K.subs, []); return Array.isArray(o) ? o : []; };

  function defaultSettings() {
    return {
      shipStandard: 350,
      shipSameday: 600,
      freeShipThreshold: 5000,
      subDiscount: 10,
      sameDayDistricts: ['Colombo', 'Gampaha', 'Kalutara'],
      coupons: clone(DEFAULT_COUPONS),
      whatsapp: '94771234567',
      email: 'hello@rucare.lk',
      phone: '+94 77 123 4567',
      overrides: {}
    };
  }

  function getSettings() {
    const s = store.get(K.settings, null) || {};
    const out = defaultSettings();
    const num = (v, min, max) => (typeof v === 'number' && isFinite(v) && v >= min && v <= max);
    if (num(s.shipStandard, 0, 100000)) out.shipStandard = s.shipStandard;
    if (num(s.shipSameday, 0, 100000)) out.shipSameday = s.shipSameday;
    if (num(s.freeShipThreshold, 0, 10000000)) out.freeShipThreshold = s.freeShipThreshold;
    if (num(s.subDiscount, 0, 90)) out.subDiscount = s.subDiscount;
    if (Array.isArray(s.sameDayDistricts)) {
      const valid = s.sameDayDistricts.filter(d => DISTRICTS.includes(d));
      if (valid.length) out.sameDayDistricts = valid;
    }
    if (s.coupons && typeof s.coupons === 'object') out.coupons = clone(s.coupons);
    if (s.overrides && typeof s.overrides === 'object') out.overrides = clone(s.overrides);
    if (s.whatsapp) out.whatsapp = String(s.whatsapp);
    if (s.email) out.email = String(s.email);
    if (s.phone) out.phone = String(s.phone);
    return out;
  }

  const saveSettings = s => store.set(K.settings, s);
  const getBase = id => CATALOG.find(p => p.id === id);

  /* ---------------- Toast ---------------- */
  let toastTimer = null;
  function toast(msg, type) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show' + (type === 'error' ? ' error' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast' + (type === 'error' ? ' error' : ''); }, 2800);
  }

  /* ---------------- Shell state ---------------- */
  let tab = 'dashboard';
  let orderFilter = 'All';
  let orderQuery = '';
  let pendingOpenId = null;
  const openOrders = new Set();
  let panel = null;

  function setActiveNav() {
    $$('#sideNav button[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  }

  function updateNavCounts() {
    const no = $('#navOrders'), ns = $('#navSubs');
    if (no) no.textContent = getOrders().length;
    if (ns) ns.textContent = getSubs().length;
  }

  function render() {
    updateNavCounts();
    setActiveNav();
    if (tab === 'dashboard') renderDashboard();
    else if (tab === 'orders') renderOrders();
    else if (tab === 'subs') renderSubs();
    else if (tab === 'products') renderProducts();
    else renderSettings();
  }

  /* ============================================================
     DASHBOARD
     ============================================================ */
  function renderDashboard() {
    const orders = getOrders();
    const subs = getSubs();
    const live = orders.filter(o => o.status !== 'Cancelled');
    const revenue = live.reduce((s, o) => s + (Number(o.totals && o.totals.total) || 0), 0);
    const activeSubs = subs.filter(s => s.status !== 'Paused').length;
    const toFulfil = orders.filter(o => ['Confirmed', 'Packed', 'Dispatched'].includes(o.status)).length;

    const recent = orders.slice(0, 5);
    const recentHTML = recent.length
      ? `<div class="recent-list">${recent.map(o => {
          const c = o.customer || {};
          return `<button type="button" class="recent-row" data-goto-order="${esc(o.id)}">
            <span><strong>#${esc(o.id)}</strong><small>${esc(c.name || 'Customer')} · ${esc(fmtDate(o.date))}</small></span>
            <span class="status-pill ${statusClass(o.status)}">● ${esc(o.status)}</span>
            <span class="o-total">${fmt(o.totals && o.totals.total)}</span>
          </button>`;
        }).join('')}</div>`
      : '<div class="empty-mini">No orders yet. Orders placed in this browser will show up here.</div>';

    const map = {};
    live.forEach(o => (o.items || []).forEach(it => {
      if (!map[it.id]) map[it.id] = { id: it.id, name: it.name, img: it.img, emoji: it.emoji, qty: 0, revenue: 0 };
      map[it.id].qty += it.qty;
      map[it.id].revenue += it.qty * it.price;
    }));
    const top = Object.keys(map).map(k => map[k]).sort((a, b) => b.qty - a.qty).slice(0, 5);
    const topHTML = top.length
      ? `<div class="top-list">${top.map(t => `<div class="top-row">
          ${t.img ? `<img src="${esc(t.img)}" alt="">` : `<span style="width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font-size:20px;background:var(--surface-2)">${esc(t.emoji || '🛍️')}</span>`}
          <div><strong>${esc(t.name)}</strong><small>${t.qty} unit${t.qty > 1 ? 's' : ''} sold</small></div>
          <span class="o-total">${fmt(t.revenue)}</span>
        </div>`).join('')}</div>`
      : '<div class="empty-mini">No sales yet.</div>';

    panel.innerHTML = `
      <div class="page-head">
        <div><h2>Dashboard</h2><p>A quick look at orders, revenue and subscriptions.</p></div>
        <a class="btn btn-primary btn-sm" href="index.html" target="_blank" rel="noopener">Open store ↗</a>
      </div>
      <div class="notice">
        <span aria-hidden="true">⚠️</span>
        <div><strong>Local preview mode.</strong> Orders, subscriptions and settings are saved in this browser on this device only. To receive real orders from customers on their own phones and computers, enable the cloud backend.</div>
      </div>
      <div class="kpi-grid">
        <div class="kpi"><div class="kpi-ic">📦</div><div class="kpi-val">${orders.length}</div><div class="kpi-lbl">Total orders</div></div>
        <div class="kpi"><div class="kpi-ic">💰</div><div class="kpi-val">${fmt(revenue)}</div><div class="kpi-lbl">Revenue (excluding cancelled)</div></div>
        <div class="kpi"><div class="kpi-ic">🔁</div><div class="kpi-val">${activeSubs}</div><div class="kpi-lbl">Active subscriptions${subs.length ? ' of ' + subs.length : ''}</div></div>
        <div class="kpi"><div class="kpi-ic">🚚</div><div class="kpi-val">${toFulfil}</div><div class="kpi-lbl">Orders to fulfil</div></div>
      </div>
      <div class="dash-grid">
        <div class="card">
          <h3>Recent orders</h3>
          <p class="card-sub">Latest 5 orders. Click one to open it in Orders.</p>
          ${recentHTML}
        </div>
        <div class="card">
          <h3>Top products</h3>
          <p class="card-sub">By units sold in non-cancelled orders.</p>
          ${topHTML}
        </div>
      </div>`;
  }

  /* ============================================================
     ORDERS
     ============================================================ */
  function chipsHTML() {
    const orders = getOrders();
    const counts = {};
    orders.forEach(o => { counts[o.status] = (counts[o.status] || 0) + 1; });
    const list = ['All'].concat(ORDER_STATUSES);
    return list.map(f => `<button type="button" class="chip ${f === orderFilter ? 'active' : ''}" data-filter="${f}">${f}<b>${f === 'All' ? orders.length : (counts[f] || 0)}</b></button>`).join('');
  }

  function updateChipCounts() {
    const orders = getOrders();
    const counts = {};
    orders.forEach(o => { counts[o.status] = (counts[o.status] || 0) + 1; });
    $$('#orderChips .chip').forEach(c => {
      const f = c.dataset.filter;
      const b = c.querySelector('b');
      if (b) b.textContent = f === 'All' ? orders.length : (counts[f] || 0);
      c.classList.toggle('active', f === orderFilter);
    });
  }

  function renderOrders() {
    panel.innerHTML = `
      <div class="page-head">
        <div><h2>Orders</h2><p>Review every order, update its status and contact the customer.</p></div>
        <button type="button" class="btn btn-ghost btn-sm" id="exportOrders">Export CSV</button>
      </div>
      <div class="card">
        <div class="toolbar-row">
          <div class="chips" id="orderChips">${chipsHTML()}</div>
          <input type="search" class="search-input" id="orderSearch" placeholder="Search ID, name or phone" value="${esc(orderQuery)}" aria-label="Search orders">
        </div>
        <div class="order-list" id="orderList"></div>
      </div>`;
    renderOrdersList();
  }

  function renderOrdersList() {
    const listEl = $('#orderList');
    if (!listEl) return;
    updateChipCounts();
    const all = getOrders();
    const q = orderQuery.trim().toLowerCase();

    if (!all.length) {
      listEl.innerHTML = `<div class="empty-state">
        <div class="empty-ic">📦</div>
        <h3>No orders yet</h3>
        <p>Orders placed in this browser will appear here as soon as a customer checks out.</p>
        <a class="btn btn-primary" href="index.html" target="_blank" rel="noopener">Open store</a>
      </div>`;
      return;
    }

    const filtered = all.filter(o => {
      if (orderFilter !== 'All' && o.status !== orderFilter) return false;
      if (!q) return true;
      const c = o.customer || {};
      return [o.id, c.name, c.phone, c.email, c.city, c.district, (o.items || []).map(i => i.name).join(' ')]
        .some(v => String(v || '').toLowerCase().includes(q));
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">
        <div class="empty-ic">🔍</div>
        <h3>No matching orders</h3>
        <p>Try a different status or search term.</p>
        <button type="button" class="btn btn-ghost" data-clear-filters>Clear filters</button>
      </div>`;
      return;
    }

    listEl.innerHTML = filtered.map(orderHTML).join('');

    if (pendingOpenId) {
      const det = listEl.querySelector('.order[data-id="' + pendingOpenId + '"]');
      if (det) { det.open = true; det.scrollIntoView({ block: 'center' }); }
      pendingOpenId = null;
    }
  }

  function waUpdateText(o) {
    const c = o.customer || {};
    const first = String(c.name || 'there').split(' ')[0];
    const tail = o.status === 'Delivered'
      ? 'Thank you for shopping with RuCare.lk!'
      : 'We will keep you posted about the next step.';
    return 'Hi ' + first + ', update from RuCare.lk: your order ' + o.id + ' (' + fmt(o.totals && o.totals.total) + ') is now "' + o.status + '". ' + tail;
  }

  function orderHTML(o) {
    const c = o.customer || {};
    const items = o.items || [];
    const t = o.totals || {};
    const qty = items.reduce((s, i) => s + (Number(i.qty) || 0), 0);
    const phoneDigits = String(c.phone || '').replace(/\D/g, '');
    const wa = waNum(phoneDigits);
    const cancelled = o.status === 'Cancelled';
    const open = openOrders.has(o.id) ? 'open' : '';
    const place = [c.city, c.district].filter(Boolean).join(', ');

    return `<details class="order" data-id="${esc(o.id)}" ${open}>
      <summary>
        <div class="o-id"><strong>#${esc(o.id)}</strong><small>${esc(fmtDate(o.date))}</small></div>
        <div class="o-cust"><strong>${esc(c.name || '—')}</strong><small>${esc(c.phone || '')}</small></div>
        <div class="o-items"><small>${qty} item${qty === 1 ? '' : 's'}</small></div>
        <div class="o-total">${fmt(t.total)}</div>
        <div class="o-pay">${esc(o.payment || '')}</div>
        <span class="status-pill ${statusClass(o.status)}">● ${esc(o.status)}</span>
      </summary>
      <div class="o-body">
        <div class="o-grid">
          <div class="o-block">
            <h4>Customer</h4>
            <p><strong>${esc(c.name || '—')}</strong><br>${esc(c.phone || '')}<br><small>${esc(c.email || '')}</small></p>
            <div class="o-actions">
              ${phoneDigits ? `<a class="btn btn-ghost btn-sm" href="tel:${esc(c.phone)}">Call</a>
              <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://wa.me/${esc(wa)}?text=${encodeURIComponent('Hi ' + (c.name || '') + ', this is RuCare.lk about your order ' + o.id + '.')}">WhatsApp</a>` : ''}
            </div>
          </div>
          <div class="o-block">
            <h4>Deliver to</h4>
            <p>${esc(c.address || '')}<br>${esc(place)}${c.postal ? ' ' + esc(c.postal) : ''}</p>
            <small>${esc(o.delivery || '')}</small>
          </div>
          <div class="o-block">
            <h4>Order status</h4>
            <select class="status-select" data-status-for="${esc(o.id)}" aria-label="Order status for ${esc(o.id)}">
              ${ORDER_STATUSES.map(st => `<option value="${st}" ${st === o.status ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
            <small class="o-hint">The customer sees this in “My orders”.</small>
            <div class="o-actions">
              ${cancelled
                ? `<button type="button" class="btn btn-ghost btn-sm" data-restore-order="${esc(o.id)}">Restore to Confirmed</button>`
                : `<button type="button" class="btn btn-danger btn-sm" data-cancel-order="${esc(o.id)}">Cancel order</button>`}
            </div>
          </div>
        </div>
        <div class="o-items-list">
          ${items.map(it => `<div class="o-item">
            ${it.img ? `<img src="${esc(it.img)}" alt="">` : `<span style="width:42px;height:42px;display:grid;place-items:center;font-size:22px">${esc(it.emoji || '🛍️')}</span>`}
            <div class="o-item-info">
              <strong>${esc(it.name)}</strong>
              <small>${[it.size ? 'Size: ' + it.size : '', 'Qty ' + it.qty + ' × ' + fmt(it.price)].filter(Boolean).join(' · ')}${it.freq ? ' · 🔁 ' + esc(freqLabel(it.freq)) : ''}</small>
            </div>
            <span class="o-item-total">${fmt(it.price * it.qty)}</span>
          </div>`).join('')}
        </div>
        <div class="o-totals">
          <span>Subtotal <strong>${fmt(t.subtotal)}</strong></span>
          ${t.discount ? `<span>Discount${o.coupon ? ' (' + esc(o.coupon) + ')' : ''} <strong>− ${fmt(t.discount)}</strong></span>` : ''}
          <span>Delivery <strong>${t.shipping ? fmt(t.shipping) : 'Free'}</strong></span>
          <span class="grand">Total <strong>${fmt(t.total)}</strong></span>
        </div>
        <div class="o-foot">
          ${phoneDigits ? `<a class="btn btn-soft btn-sm" target="_blank" rel="noopener" href="https://wa.me/${esc(wa)}?text=${encodeURIComponent(waUpdateText(o))}">Send update on WhatsApp</a>` : ''}
        </div>
      </div>
    </details>`;
  }

  function setOrderStatus(id, status) {
    const orders = getOrders();
    const o = orders.find(x => x.id === id);
    if (!o || o.status === status) return;
    o.status = status;
    o.updatedAt = new Date().toISOString();
    store.set(K.orders, orders);
    toast('Order ' + id + ' marked ' + status);
    renderOrdersList();
  }

  function exportOrdersCSV() {
    const orders = getOrders();
    if (!orders.length) { toast('No orders to export', 'error'); return; }
    const head = ['Order ID', 'Date', 'Status', 'Customer', 'Phone', 'Email', 'Address', 'City', 'District', 'Postal', 'Items', 'Subtotal', 'Discount', 'Delivery', 'Total', 'Payment', 'Delivery method', 'Coupon'];
    const cell = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const rows = orders.map(o => {
      const c = o.customer || {}, t = o.totals || {};
      const items = (o.items || []).map(it => it.name + (it.size ? ' [' + it.size + ']' : '') + ' x' + it.qty + ' @' + it.price).join(' | ');
      return [o.id, fmtDate(o.date), o.status, c.name, c.phone, c.email, c.address, c.city, c.district, c.postal, items, t.subtotal, t.discount, t.shipping, t.total, o.payment, o.delivery, o.coupon || ''].map(cell).join(',');
    });
    const csv = '\uFEFF' + head.map(cell).join(',') + '\r\n' + rows.join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rucare-orders-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Exported ' + orders.length + ' order' + (orders.length === 1 ? '' : 's') + ' to CSV');
  }

  /* ============================================================
     SUBSCRIPTIONS
     ============================================================ */
  function renderSubs() {
    const subs = getSubs();
    panel.innerHTML = `
      <div class="page-head">
        <div><h2>Subscriptions</h2><p>Auto-delivery plans created when customers choose “Subscribe &amp; save”.</p></div>
      </div>
      ${subs.length
        ? `<div class="sub-list">${subs.map(subHTML).join('')}</div>`
        : `<div class="card"><div class="empty-state">
            <div class="empty-ic">🔁</div>
            <h3>No subscriptions yet</h3>
            <p>When a customer checks out with “Subscribe &amp; save”, their auto-delivery plan appears here.</p>
            <a class="btn btn-primary" href="index.html" target="_blank" rel="noopener">Open store</a>
          </div></div>`}`;
  }

  function subHTML(s) {
    const paused = s.status === 'Paused';
    const meta = [s.size ? 'Size: ' + s.size : '', 'Qty ' + s.qty, freqLabel(s.freq), fmt(s.price) + ' per delivery'].filter(Boolean).join(' · ');
    const line2 = (paused ? 'Paused — no deliveries scheduled' : 'Next delivery: ' + fmtDay(s.nextDelivery))
      + (s.createdAt ? ' · Started ' + fmtDay(s.createdAt) : '') + ' · ' + s.id;
    return `<div class="sub-row ${paused ? 'paused' : ''}">
      ${s.img ? `<img src="${esc(s.img)}" alt="">` : `<span style="width:54px;height:54px;border-radius:12px;display:grid;place-items:center;font-size:26px;background:var(--surface-2)">${esc(s.emoji || '🔁')}</span>`}
      <div class="sub-info">
        <strong>${esc(s.name)}</strong>
        <small>${esc(meta)}</small>
        <small>${esc(line2)}</small>
      </div>
      <div class="sub-side">
        <span class="status-pill ${paused ? 'st-paused' : 'st-active'}">● ${paused ? 'Paused' : 'Active'}</span>
        <div class="sub-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-sub-toggle="${esc(s.id)}">${paused ? 'Resume' : 'Pause'}</button>
          <button type="button" class="btn btn-danger btn-sm" data-sub-cancel="${esc(s.id)}">Cancel</button>
        </div>
      </div>
    </div>`;
  }

  function toggleSub(id) {
    const subs = getSubs();
    const s = subs.find(x => x.id === id);
    if (!s) return;
    if (s.status === 'Paused') {
      s.status = 'Active';
      s.nextDelivery = new Date(Date.now() + (FREQ_DAYS[s.freq] || 30) * 864e5).toISOString();
      toast('Subscription resumed — next delivery ' + fmtDay(s.nextDelivery));
    } else {
      s.status = 'Paused';
      toast('Subscription paused');
    }
    store.set(K.subs, subs);
    renderSubs();
  }

  function cancelSub(id) {
    const subs = getSubs();
    const s = subs.find(x => x.id === id);
    if (!s) return;
    if (!window.confirm('Cancel the subscription for "' + s.name + '"? It will be removed from the customer\'s plans.')) return;
    store.set(K.subs, subs.filter(x => x.id !== id));
    toast('Subscription cancelled');
    renderSubs();
  }

  /* ============================================================
     PRODUCTS & PRICES
     ============================================================ */
  function priceInput(pid, size, field, value, base) {
    const changed = Number(value) !== Number(base) ? 'changed' : '';
    return `<label class="price-field">${field === 'price' ? 'Price (Rs.)' : 'MRP (Rs.)'}
      <input type="number" min="1" step="10" inputmode="numeric" data-pid="${esc(pid)}"${size ? ' data-size="' + esc(size) + '"' : ''} data-field="${field}" data-base="${base}" value="${value}" class="${changed}">
    </label>`;
  }

  function renderProducts() {
    const s = getSettings();
    const ov = s.overrides || {};
    const cats = [];
    CATALOG.forEach(p => { if (!cats.includes(p.category)) cats.push(p.category); });

    const groups = cats.map(cat => {
      const rows = CATALOG.filter(p => p.category === cat).map(p => {
        const o = ov[p.id] || {};
        const img = `<img src="${esc(p.img)}" alt="">`;
        const head = `<div class="prod-name"><strong>${esc(p.name)}</strong><small>${esc(p.id.toUpperCase())} · ${p.stock} in stock${p.badge ? ' · ' + esc(p.badge) : ''}</small></div>`;
        if (p.sizes && p.sizes.length) {
          const lines = p.sizes.map(sz => {
            const os = (o.sizes && o.sizes[sz.label]) || {};
            const price = Number.isFinite(os.price) ? os.price : sz.price;
            const mrp = Number.isFinite(os.mrp) ? os.mrp : sz.mrp;
            return `<div class="size-line"><b>${esc(sz.label)}</b><small>${esc(sz.sub || '')}</small>
              ${priceInput(p.id, sz.label, 'price', price, sz.price)}
              ${priceInput(p.id, sz.label, 'mrp', mrp, sz.mrp)}
            </div>`;
          }).join('');
          return `<div class="prod-row">${img}<div>${head}${lines}</div></div>`;
        }
        const price = Number.isFinite(o.price) ? o.price : p.price;
        const mrp = Number.isFinite(o.mrp) ? o.mrp : p.mrp;
        return `<div class="prod-row">${img}${head}<div class="prod-fields">${priceInput(p.id, null, 'price', price, p.price)}${priceInput(p.id, null, 'mrp', mrp, p.mrp)}</div></div>`;
      }).join('');
      return `<div class="prod-group"><h4>${esc(cat)}</h4>${rows}</div>`;
    }).join('');

    panel.innerHTML = `
      <div class="page-head">
        <div><h2>Products &amp; prices</h2><p>Edit selling prices and MRPs. Changed values are highlighted in amber until you save.</p></div>
      </div>
      <div class="card">
        ${groups}
      </div>
      <div class="sticky-actions">
        <span id="priceDirty" style="margin-right:auto;align-self:center;font-size:0.84rem;color:var(--muted);font-weight:600">No changes yet</span>
        <button type="button" class="btn btn-ghost" id="resetPrices">Reset to catalog</button>
        <button type="button" class="btn btn-primary" id="savePrices">Save prices</button>
      </div>`;
    updatePriceDirty();
  }

  function updatePriceDirty() {
    const el = $('#priceDirty');
    if (!el) return;
    const n = $$('#panel .price-field input.changed').length;
    el.textContent = n === 0 ? 'No changes yet' : n + ' price' + (n === 1 ? '' : 's') + ' changed from catalog';
  }

  function savePrices() {
    const inputs = $$('#panel .price-field input');
    const entries = [];
    for (const inp of inputs) {
      const pid = inp.dataset.pid, size = inp.dataset.size || null, field = inp.dataset.field;
      const base = getBase(pid);
      if (!base) continue;
      let baseVal;
      if (size) {
        const bs = base.sizes.find(x => x.label === size);
        baseVal = bs ? bs[field] : 0;
      } else {
        baseVal = base[field];
      }
      const raw = Number(inp.value);
      if (!isFinite(raw) || raw <= 0) {
        const p = base;
        toast('Enter a valid ' + (field === 'price' ? 'selling price' : 'MRP') + ' for ' + p.name + (size ? ' (' + size + ')' : ''), 'error');
        inp.focus();
        return;
      }
      entries.push({ pid, size, field, val: Math.round(raw), baseVal, inp, name: base.name });
    }

    /* price must not exceed MRP for any product / size */
    const byUnit = {};
    entries.forEach(e => { const key = e.pid + '|' + (e.size || ''); (byUnit[key] = byUnit[key] || {})[e.field] = e; });
    for (const key of Object.keys(byUnit)) {
      const u = byUnit[key];
      if (u.price && u.mrp && u.mrp.val < u.price.val) {
        toast('MRP cannot be lower than the selling price for ' + u.price.name + (u.price.size ? ' (' + u.price.size + ')' : ''), 'error');
        u.mrp.inp.focus();
        return;
      }
    }

    const ov = {};
    entries.forEach(e => {
      if (e.val === e.baseVal) return;
      if (e.size) {
        const o = ov[e.pid] || (ov[e.pid] = { sizes: {} });
        const os = o.sizes[e.size] || (o.sizes[e.size] = {});
        os[e.field] = e.val;
      } else {
        const o = ov[e.pid] || (ov[e.pid] = {});
        o[e.field] = e.val;
      }
    });

    const s = getSettings();
    s.overrides = ov;
    saveSettings(s);
    toast('Prices saved — the storefront is updated');
    renderProducts();
  }

  function resetPrices() {
    const s = getSettings();
    if (!Object.keys(s.overrides || {}).length) { toast('Prices already match the catalog'); return; }
    if (!window.confirm('Reset every product price back to the original catalog values?')) return;
    s.overrides = {};
    saveSettings(s);
    toast('Prices reset to catalog values');
    renderProducts();
  }

  /* ============================================================
     SETTINGS
     ============================================================ */
  function couponRowHTML(c) {
    const isShip = c.type === 'shipping';
    return `<div class="coupon-edit ${isShip ? 'is-shipping' : ''}" data-coupon>
      <div class="field"><label>Code</label><input class="cf-code" type="text" maxlength="20" placeholder="SAVE10" value="${esc(c.code || '')}"></div>
      <div class="field"><label>Type</label><select class="cf-type" aria-label="Coupon type">
        <option value="percent" ${isShip ? '' : 'selected'}>Percent off</option>
        <option value="shipping" ${isShip ? 'selected' : ''}>Free delivery</option>
      </select></div>
      <div class="field cf-num"><label>Value (%)</label><input type="number" min="1" max="90" value="${c.value != null ? c.value : 10}"></div>
      <div class="field cf-num"><label>Max off (Rs.)</label><input type="number" min="0" value="${c.max != null ? c.max : 0}"></div>
      <div class="field cf-num"><label>Min order (Rs.)</label><input type="number" min="0" value="${c.min != null ? c.min : 0}"></div>
      <div class="field"><label>Label shown to customer</label><input class="cf-label" type="text" placeholder="10% off" value="${esc(c.label || '')}"></div>
      <button type="button" class="coupon-remove" data-coupon-remove aria-label="Remove coupon">Remove</button>
    </div>`;
  }

  function renderSettings() {
    const s = getSettings();
    const couponsHTML = Object.keys(s.coupons).map(code => couponRowHTML(Object.assign({ code }, s.coupons[code]))).join('');
    panel.innerHTML = `
      <div class="page-head">
        <div><h2>Settings</h2><p>Delivery fees, discounts, coupons and contact details used across the store.</p></div>
      </div>
      <form id="settingsForm" novalidate>
        <div class="card">
          <h3>Delivery &amp; discounts</h3>
          <p class="card-sub">Fees and thresholds shown at checkout and in the announcement bar.</p>
          <div class="form-grid cols-3">
            <div class="field"><label for="setShipStandard">Standard delivery fee (Rs.)</label><input id="setShipStandard" type="number" min="0" step="10" value="${s.shipStandard}"><small>Charged on standard orders below the free-delivery threshold.</small></div>
            <div class="field"><label for="setShipSameday">Same-day delivery fee (Rs.)</label><input id="setShipSameday" type="number" min="0" step="10" value="${s.shipSameday}"><small>Charged when the customer chooses same-day delivery.</small></div>
            <div class="field"><label for="setFreeShip">Free delivery above (Rs.)</label><input id="setFreeShip" type="number" min="0" step="100" value="${s.freeShipThreshold}"><small>Standard delivery becomes free at or above this order value.</small></div>
            <div class="field"><label for="setSubDiscount">Subscriber discount (%)</label><input id="setSubDiscount" type="number" min="0" max="90" step="1" value="${s.subDiscount}"><small>Discount applied to every “Subscribe &amp; save” delivery.</small></div>
          </div>
        </div>

        <div class="card">
          <h3>Same-day delivery districts</h3>
          <p class="card-sub">Customers in these districts can pick same-day delivery at checkout. Tick at least one.</p>
          <div class="district-grid">
            ${DISTRICTS.map(d => `<label class="district-check"><input type="checkbox" name="sameday" value="${esc(d)}" ${s.sameDayDistricts.includes(d) ? 'checked' : ''}><span>${esc(d)}</span></label>`).join('')}
          </div>
        </div>

        <div class="card">
          <h3>Coupons</h3>
          <p class="card-sub">Discount codes customers can enter at checkout. Remove a code to disable it.</p>
          <div id="couponList">${couponsHTML}</div>
          <div class="form-actions"><button type="button" class="btn btn-ghost btn-sm" id="addCoupon">+ Add coupon</button></div>
        </div>

        <div class="card">
          <h3>Contact details</h3>
          <p class="card-sub">Used for the WhatsApp button, footer and contact links on the storefront.</p>
          <div class="form-grid cols-3">
            <div class="field"><label for="setWhatsapp">WhatsApp number</label><input id="setWhatsapp" type="text" inputmode="numeric" value="${esc(s.whatsapp)}" placeholder="94771234567"><small>Digits with country code, no “+”. Example: 94771234567</small></div>
            <div class="field"><label for="setEmail">Email address</label><input id="setEmail" type="email" value="${esc(s.email)}" placeholder="hello@rucare.lk"></div>
            <div class="field"><label for="setPhone">Phone shown on site</label><input id="setPhone" type="text" value="${esc(s.phone)}" placeholder="+94 77 123 4567"></div>
          </div>
        </div>

        <div class="card">
          <h3>Owner passcode</h3>
          <p class="card-sub">Change the passcode used to open this panel. Use at least 6 characters.</p>
          <div class="form-grid cols-3">
            <div class="field"><label for="curPass">Current passcode</label><input id="curPass" type="password" autocomplete="current-password"></div>
            <div class="field"><label for="newPass">New passcode</label><input id="newPass" type="password" autocomplete="new-password"></div>
            <div class="field"><label for="newPass2">Confirm new passcode</label><input id="newPass2" type="password" autocomplete="new-password"></div>
          </div>
          <div class="form-actions"><button type="button" class="btn btn-ghost" id="changePass">Change passcode</button></div>
        </div>

        <div class="sticky-actions">
          <button type="button" class="btn btn-ghost" id="exportData">Download backup</button>
          <button type="button" class="btn btn-danger" id="resetSettings">Reset all settings</button>
          <button type="submit" class="btn btn-primary">Save settings</button>
        </div>
      </form>`;
  }

  function onSaveSettings(e) {
    e.preventDefault();
    const form = e.target;
    const fail = (msg, el) => { toast(msg, 'error'); if (el) el.focus(); };

    const intField = (id, min, max, label) => {
      const el = $('#' + id, form);
      const v = el ? Number(el.value) : NaN;
      if (!isFinite(v) || v < min || v > max) { fail(label + ' must be a number between ' + min.toLocaleString('en-US') + ' and ' + max.toLocaleString('en-US') + '.', el); return null; }
      return Math.round(v);
    };

    const shipStandard = intField('setShipStandard', 0, 100000, 'Standard delivery fee');
    if (shipStandard === null) return;
    const shipSameday = intField('setShipSameday', 0, 100000, 'Same-day delivery fee');
    if (shipSameday === null) return;
    const freeShipThreshold = intField('setFreeShip', 0, 10000000, 'Free-delivery threshold');
    if (freeShipThreshold === null) return;
    const subDiscount = intField('setSubDiscount', 0, 90, 'Subscriber discount');
    if (subDiscount === null) return;

    const sameDayDistricts = $$('input[name="sameday"]:checked', form).map(i => i.value);
    if (!sameDayDistricts.length) { fail('Tick at least one same-day delivery district.', $('input[name="sameday"]', form)); return; }

    /* coupons */
    const coupons = {};
    const rows = $$('.coupon-edit', form);
    for (const row of rows) {
      const codeEl = row.querySelector('.cf-code');
      const code = codeEl.value.trim().toUpperCase();
      const type = row.querySelector('.cf-type').value;
      const label = row.querySelector('.cf-label').value.trim();
      if (!/^[A-Z0-9_-]{3,20}$/.test(code)) { fail('Coupon codes must be 3-20 characters using letters, numbers, - or _.', codeEl); return; }
      if (coupons[code]) { fail('Coupon code ' + code + ' is used more than once.', codeEl); return; }
      if (type === 'shipping') {
        coupons[code] = { type: 'shipping', label: label || 'Free standard delivery' };
      } else {
        const nums = row.querySelectorAll('.cf-num input');
        const value = Number(nums[0].value), max = Number(nums[1].value), min = Number(nums[2].value);
        if (!isFinite(value) || value < 1 || value > 90) { fail('Discount % for ' + code + ' must be between 1 and 90.', nums[0]); return; }
        if (!isFinite(max) || max < 0) { fail('Max off for ' + code + ' must be 0 or more.', nums[1]); return; }
        if (!isFinite(min) || min < 0) { fail('Minimum order for ' + code + ' must be 0 or more.', nums[2]); return; }
        coupons[code] = { type: 'percent', value: Math.round(value), max: Math.round(max), min: Math.round(min), label: label || (Math.round(value) + '% off') };
      }
    }

    /* contact */
    const waEl = $('#setWhatsapp', form), emEl = $('#setEmail', form), phEl = $('#setPhone', form);
    const whatsapp = waEl.value.replace(/\D/g, '');
    if (!/^\d{9,15}$/.test(whatsapp)) { fail('Enter a WhatsApp number with country code, digits only (e.g. 94771234567).', waEl); return; }
    const email = emEl.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fail('Enter a valid email address.', emEl); return; }
    const phone = phEl.value.trim();
    if (phone.replace(/\D/g, '').length < 7) { fail('Enter a valid phone number to show on the site.', phEl); return; }

    const s = getSettings();
    s.shipStandard = shipStandard;
    s.shipSameday = shipSameday;
    s.freeShipThreshold = freeShipThreshold;
    s.subDiscount = subDiscount;
    s.sameDayDistricts = sameDayDistricts;
    s.coupons = coupons;
    s.whatsapp = whatsapp;
    s.email = email;
    s.phone = phone;
    saveSettings(s);
    toast('Settings saved — the storefront is updated');
  }

  function changePasscode() {
    const cur = $('#curPass').value, n1 = $('#newPass').value, n2 = $('#newPass2').value;
    if (hashPass(cur) !== adminRec().passHash) { toast('Current passcode is incorrect', 'error'); $('#curPass').focus(); return; }
    if (n1.length < 6) { toast('New passcode must be at least 6 characters', 'error'); $('#newPass').focus(); return; }
    if (n1 !== n2) { toast('New passcode and confirmation do not match', 'error'); $('#newPass2').focus(); return; }
    store.set(K.admin, { passHash: hashPass(n1), updatedAt: new Date().toISOString() });
    $('#curPass').value = ''; $('#newPass').value = ''; $('#newPass2').value = '';
    toast('Passcode changed — use it next time you sign in');
  }

  function resetSettings() {
    if (!window.confirm('Reset delivery fees, discounts, coupons, districts and contact details to the defaults? Product price changes are kept.')) return;
    const keepOverrides = getSettings().overrides;
    store.remove(K.settings);
    if (Object.keys(keepOverrides || {}).length) {
      const d = defaultSettings();
      d.overrides = keepOverrides;
      saveSettings(d);
    }
    toast('Settings reset to defaults');
    renderSettings();
  }

  function exportBackup() {
    const data = {
      exportedAt: new Date().toISOString(),
      orders: getOrders(),
      subs: getSubs(),
      settings: getSettings()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rucare-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Backup downloaded');
  }

  /* ============================================================
     EVENTS
     ============================================================ */
  function bindPanel() {
    panel = $('#panel');

    panel.addEventListener('click', e => {
      const t = e.target;
      if (!t || !t.closest) return;

      const chip = t.closest('#orderChips .chip');
      if (chip) {
        orderFilter = chip.dataset.filter || 'All';
        openOrders.clear();
        renderOrdersList();
        return;
      }
      if (t.closest('[data-clear-filters]')) {
        orderFilter = 'All'; orderQuery = '';
        openOrders.clear();
        const s = $('#orderSearch');
        if (s) s.value = '';
        renderOrdersList();
        return;
      }
      if (t.closest('#exportOrders')) { exportOrdersCSV(); return; }

      const goto = t.closest('[data-goto-order]');
      if (goto) {
        const id = goto.dataset.gotoOrder;
        tab = 'orders'; orderFilter = 'All'; orderQuery = '';
        openOrders.add(id); pendingOpenId = id;
        render();
        return;
      }

      const cancelBtn = t.closest('[data-cancel-order]');
      if (cancelBtn) {
        const id = cancelBtn.dataset.cancelOrder;
        if (window.confirm('Cancel order ' + id + '? The customer will see it as Cancelled in "My orders".')) setOrderStatus(id, 'Cancelled');
        return;
      }
      const restoreBtn = t.closest('[data-restore-order]');
      if (restoreBtn) { setOrderStatus(restoreBtn.dataset.restoreOrder, 'Confirmed'); return; }

      const subToggle = t.closest('[data-sub-toggle]');
      if (subToggle) { toggleSub(subToggle.dataset.subToggle); return; }
      const subCancel = t.closest('[data-sub-cancel]');
      if (subCancel) { cancelSub(subCancel.dataset.subCancel); return; }

      if (t.closest('#savePrices')) { savePrices(); return; }
      if (t.closest('#resetPrices')) { resetPrices(); return; }

      if (t.closest('#addCoupon')) {
        const list = $('#couponList');
        if (!list) return;
        const wrap = document.createElement('div');
        wrap.innerHTML = couponRowHTML({ code: '', type: 'percent', value: 10, max: 500, min: 2500, label: '' });
        const row = wrap.firstElementChild;
        list.appendChild(row);
        const codeInput = row.querySelector('.cf-code');
        if (codeInput) codeInput.focus();
        return;
      }
      const rm = t.closest('[data-coupon-remove]');
      if (rm) {
        const row = rm.closest('.coupon-edit');
        if (row) row.remove();
        return;
      }

      if (t.closest('#changePass')) { changePasscode(); return; }
      if (t.closest('#resetSettings')) { resetSettings(); return; }
      if (t.closest('#exportData')) { exportBackup(); return; }
    });

    panel.addEventListener('change', e => {
      const t = e.target;
      if (!t || !t.matches) return;
      if (t.matches('.status-select')) {
        setOrderStatus(t.dataset.statusFor, t.value);
      } else if (t.matches('.cf-type')) {
        const row = t.closest('.coupon-edit');
        if (row) row.classList.toggle('is-shipping', t.value === 'shipping');
      }
    });

    panel.addEventListener('input', e => {
      const t = e.target;
      if (!t) return;
      if (t.id === 'orderSearch') {
        orderQuery = t.value;
        renderOrdersList();
      } else if (t.matches && t.matches('.price-field input')) {
        t.classList.toggle('changed', Number(t.value) !== Number(t.dataset.base));
        updatePriceDirty();
      }
    });

    panel.addEventListener('submit', e => {
      if (e.target && e.target.id === 'settingsForm') onSaveSettings(e);
    });

    /* details toggle does not bubble — capture it */
    panel.addEventListener('toggle', e => {
      const d = e.target;
      if (d && d.classList && d.classList.contains('order')) {
        if (d.open) openOrders.add(d.dataset.id); else openOrders.delete(d.dataset.id);
      }
    }, true);
  }

  function showApp() {
    tab = 'dashboard';
    orderFilter = 'All';
    orderQuery = '';
    openOrders.clear();
    pendingOpenId = null;
    $('#loginView').hidden = true;
    $('#appView').hidden = false;
    render();
  }

  function showLogin() {
    $('#appView').hidden = true;
    $('#loginView').hidden = false;
    const input = $('#passInput');
    if (input) { input.value = ''; input.focus(); }
  }

  function init() {
    const loginForm = $('#loginForm');
    const loginCard = $('.login-card');
    const passInput = $('#passInput');
    const loginError = $('#loginError');

    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const val = passInput.value;
      if (hashPass(val) === adminRec().passHash) {
        loginError.textContent = '';
        sess.set(true);
        passInput.value = '';
        showApp();
      } else {
        loginError.textContent = val ? 'Incorrect passcode. Please try again.' : 'Please enter the owner passcode.';
        loginCard.classList.remove('shake');
        void loginCard.offsetWidth;
        loginCard.classList.add('shake');
        passInput.focus();
        passInput.select();
      }
    });

    $('#logoutBtn').addEventListener('click', () => { sess.set(false); showLogin(); });

    $('#sideNav').addEventListener('click', e => {
      const btn = e.target.closest('button[data-tab]');
      if (!btn) return;
      const next = btn.dataset.tab;
      if (next === tab) return;
      tab = next;
      openOrders.clear();
      render();
      window.scrollTo(0, 0);
    });

    bindPanel();

    window.addEventListener('storage', e => {
      if (!e.key || !sess.get() || $('#appView').hidden) return;
      if (e.key === K.orders || e.key === K.subs) render();
      else if (e.key === K.settings && tab !== 'settings' && tab !== 'products') render();
    });

    if (sess.get()) showApp();
    else { setTimeout(() => { try { passInput.focus(); } catch (err) { /* ignore */ } }, 60); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
