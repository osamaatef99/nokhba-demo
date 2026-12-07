/* Al Nokhba demo site — app logic (vanilla JS, no build step) */
(function () {
  'use strict';
  var S = window.SITE;
  var LANG = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  var T = S.ui[LANG];
  var IS_AR = LANG === 'ar';
  var page = document.body.getAttribute('data-page') || 'home';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function tr(o) { return o ? (o[LANG] || o.ar || o.en) : ''; }
  function L(ar, en) { return IS_AR ? ar : en; }
  function money(n) { return (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }

  /* ---------- icons ---------- */
  var ICONS = {
    pill: '<path d="M10 4h4a4 4 0 0 1 0 8h-4a4 4 0 0 1 0-8Z"/><path d="M12 4v8"/><path d="M6 16h12M6 20h8"/>',
    drop: '<path d="M12 3s6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 12 3 12 3Z"/>',
    hair: '<path d="M5 4c4 3 10 3 14 0"/><path d="M5 9c4 3 10 3 14 0"/><path d="M5 14c4 3 10 3 14 0"/><path d="M5 19c4 3 10 3 14 0"/>',
    baby: '<circle cx="12" cy="9" r="4"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C12 6 10 4 12 3c2 1 0 3 0 6.5ZM12 14.5c0 3.5 2 5.5 0 6.5-2-1 0-3 0-6.5ZM9.5 12C6 12 4 14 3 12c1-2 3 0 6.5 0ZM14.5 12c3.5 0 5.5-2 6.5 0-1 2-3 0-6.5 0Z"/>',
    men: '<circle cx="10" cy="14" r="4"/><path d="M13.5 10.5 20 4"/><path d="M15 4h5v5"/>',
    leaf: '<path d="M20 4C10 4 4 9 4 16c0 2 1 4 1 4s2-9 15-13"/><path d="M5 20c4-1 8-4 10-8"/>',
    bottle: '<path d="M10 3h4v3l2 3v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l2-3V3Z"/><path d="M8 13h8"/>',
    tooth: '<path d="M8 3c2 0 2 1 4 1s2-1 4-1c2 0 3 2 3 5 0 4-1 5-1.5 8S16 21 15 21s-1-3-3-3-2 3-3 3-1.5-2-2.5-5S5 8 5 8c0-3 1-5 3-5Z"/>',
    spray: '<rect x="8" y="9" width="8" height="12" rx="2"/><path d="M10 9V6h4v3"/><path d="M17 5h3M17 8h3M17 11h3"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    phone: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 5.2 2 2 0 0 1 6 3Z"/>',
    cart: '<path d="M4 5h2l2.5 10h9L20 8H7"/><circle cx="9.5" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chat: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4V6Z"/><path d="M8 9h8M8 12h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/>',
    tag: '<path d="M4 12 12 4h8v8l-8 8-8-8Z"/><circle cx="16" cy="8" r="1.4"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    check: '<path d="M5 13l4.5 4.5L19 7"/>',
    truck: '<path d="M3 7h10v8H3zM13 10h4l3 3v2h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    heart: '<path d="M12 20s-7-4.5-7-9a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 4.5-7 9-7 9Z"/>',
    send: '<path d="M4 12l16-7-7 16-2.5-6.5L4 12Z"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }
  function glyph(name) { return '<span class="glyph">' + icon(name) + '</span>'; }
  window.__icon = icon;

  /* ---------- brand + meta (single source: SITE.brand) ---------- */
  var BRAND = S.brand[LANG] || S.brand.ar;
  function applyBrand() {
    var title = document.body.getAttribute('data-title');
    document.title = title ? (title + ' | ' + BRAND) : (BRAND + ' | ' + tr(S.tagline));
    $$('[data-brand]').forEach(function (el) { el.textContent = BRAND; });
    $$('[data-brand-short]').forEach(function (el) { el.textContent = S.brandShort[LANG] || BRAND; });
    $$('meta[data-meta="title"]').forEach(function (m) { m.setAttribute('content', document.title); });
    $$('meta[data-meta="desc"]').forEach(function (m) { m.setAttribute('content', L('موقع صيدلية تجريبي بهوية محايدة: فروع ومواعيد، كتالوج أصناف بأسعار نموذجية، وطلب عبر واتساب.', 'Neutral pharmacy demo site: branches and hours, a sample product catalog, and WhatsApp ordering.')); });
  }

  /* ---------- products ---------- */
  var CATS = S.cats;
  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  var PRODUCTS = S.productsRaw.map(function (r, i) {
    return { id: 'p' + (i + 1), cat: r[0], ar: r[1], en: r[2], size: r[3], price: r[4], old: r[5] || 0 };
  });
  function pName(p) { return IS_AR ? p.ar : (p.en || p.ar); }
  function findProduct(n) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === n) return PRODUCTS[i]; return null; }
  var OFFERS = S.offersRaw.map(function (r) {
    var p = PRODUCTS[r[0] - 1];
    return p ? { p: p, off: r[1], badge: { ar: r[2], en: r[3] } } : null;
  }).filter(Boolean);

  /* ---------- branch hours (Asia/Riyadh, UTC+3, no DST) ---------- */
  function riyadhNow() {
    var d = new Date(Date.now() + (3 * 60 + new Date().getTimezoneOffset()) * 60000);
    return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
  }
  function fmtHM(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60;
    var ap = IS_AR ? (h < 12 ? 'ص' : 'م') : (h < 12 ? 'am' : 'pm');
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + (mm ? ':' + ('0' + mm).slice(-2) : '') + ' ' + ap;
  }
  function branchStatus(b) {
    var now = riyadhNow();
    var today = b.hours[now.day] || [0, 0];
    var yesterday = b.hours[(now.day + 6) % 7] || [0, 0];
    var is24 = b.hours.every(function (h) { return h[0] === 0 && h[1] === 24; });
    if (is24) return { open: true, label: T.open24, until: null };
    var open = false, until = null, from = null;
    if (today[1] > 24 && now.mins < (today[1] - 24) * 60) { open = true; until = today[1]; }
    else if (yesterday[1] > 24 && now.mins < (yesterday[1] - 24) * 60) { open = true; until = yesterday[1]; }
    else if (now.mins >= today[0] * 60 && now.mins < today[1] * 60) { open = true; until = today[1]; }
    if (!open) {
      var next = today[0] * 60 > now.mins ? today : null;
      if (next) from = today[0];
      else {
        for (var k = 1; k <= 7 && !next; k++) {
          var h = b.hours[(now.day + k) % 7];
          if (h && h[0] * 60 !== h[1] * 60) { next = h; from = h[0]; }
        }
      }
    }
    return { open: open, until: until, from: from, label: open ? T.open : T.closed };
  }
  function statusHTML(b) {
    var st = branchStatus(b);
    var extra = st.open && st.until != null ? ' · ' + T.closesAt + ' ' + fmtHM(st.until) : (!st.open && st.from != null ? ' · ' + T.opensAt + ' ' + fmtHM(st.from * 60) : '');
    return '<span class="status ' + (st.open ? 'on' : 'off') + '"><span class="dot"></span>' + esc(st.label + extra) + '</span>';
  }
  function hoursText(b) {
    var st = branchStatus(b);
    if (st.label === T.open24) return T.open24;
    var h = b.hours[riyadhNow().day] || [0, 0];
    return fmtHM(h[0] * 60) + ' – ' + fmtHM(h[1] * 60);
  }
  window.__statusHTML = statusHTML;

  /* ---------- header / footer ---------- */
  var PAGES = [
    ['home', 'home'], ['products', 'shop'], ['offers', 'offers'], ['branches', 'branches'],
    ['services', 'services'], ['about', 'about'], ['contact', 'contact']
  ];
  function urlFor(pageName) {
    var map = {
      home: 'index.html', products: 'products.html', offers: 'offers.html', branches: 'branches.html',
      services: 'services.html', about: 'about.html', contact: 'contact.html', faq: 'faq.html',
      tools: 'tools.html', privacy: 'privacy.html'
    };
    var u = map[pageName] || 'index.html';
    if (IS_AR) return u;
    return u === 'index.html' ? 'en.html' : 'en-' + u;
  }
  function renderHeader() {
    var nav = PAGES.map(function (p) {
      var cur = (p[0] === page || (p[0] === 'branches' && page === 'branch')) ? ' aria-current="page"' : '';
      return '<a href="' + urlFor(p[0]) + '"' + cur + '>' + esc(T.nav[p[1]]) + '</a>';
    }).join('');
    var sheetNav = nav + '<a href="' + urlFor('faq') + '">' + esc(T.nav.faq) + '</a><a href="' + urlFor('tools') + '">' + esc(T.nav.tools) + '</a>';
    var html = '' +
      '<div class="wrap bar">' +
        '<button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="' + esc(T.nav.home) + '" aria-expanded="false">' + icon('menu') + '</button>' +
        '<a class="logo" href="' + urlFor('home') + '">' +
          '<img src="logo.svg" width="38" height="38" alt="' + esc(BRAND) + '">' +
          '<span class="logo-text"><strong data-brand>' + esc(BRAND) + '</strong><small>' + esc(S.brandShort[IS_AR ? 'en' : 'ar']) + '</small></span>' +
        '</a>' +
        '<nav class="nav" aria-label="' + esc(T.nav.home) + '">' + nav + '</nav>' +
        '<div class="head-tools">' +
          '<a class="icon-btn search-btn" href="' + urlFor('products') + '" aria-label="' + esc(T.search) + '">' + icon('search') + '</a>' +
          '<button class="icon-btn" id="cartBtn" type="button" aria-label="' + esc(T.orderList) + '">' + icon('cart') + '<span class="cart-count" id="cartCount" hidden>0</span></button>' +
          '<a class="lang-btn" href="' + langHref() + '">' + esc(T.langSwitch) + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="' + esc(T.nav.home) + '">' +
        '<div class="sheet__bg" data-close="sheet"></div>' +
        '<div class="sheet__panel"><div class="sheet__head"><strong data-brand>' + esc(BRAND) + '</strong><button class="icon-btn" data-close="sheet" aria-label="' + esc(T.noticeClose) + '">' + icon('close') + '</button></div>' +
        '<nav>' + sheetNav + '</nav></div>' +
      '</div>';
    var h = document.createElement('header');
    h.className = 'site-header'; h.innerHTML = html;
    document.body.insertBefore(h, document.body.firstChild);
  }
  function langHref() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    if (IS_AR) return cur === 'index.html' ? 'en.html' : 'en-' + cur;
    return cur === 'en.html' ? 'index.html' : cur.replace(/^en-/, '');
  }
  function renderTabbar() {
    if (page === '404') return;
    var items = [['home', 'home'], ['products', 'shop'], ['offers', 'offers'], ['branches', 'branches'], ['contact', 'contact']];
    var el = document.createElement('nav');
    el.className = 'tabbar';
    el.setAttribute('aria-label', T.nav.home);
    el.innerHTML = items.map(function (it) {
      var cur = (it[0] === page || (it[0] === 'branches' && page === 'branch')) ? ' aria-current="page"' : '';
      return '<a href="' + urlFor(it[0]) + '"' + cur + '>' + icon(it[0]) + '<span>' + esc(T.nav[it[1]]) + '</span></a>';
    }).join('');
    document.body.appendChild(el);
  }
  function renderFooter() {
    var f = document.createElement('footer');
    f.className = 'site-footer';
    f.innerHTML = '' +
      '<div class="wrap foot-grid">' +
        '<div><div class="foot-brand"><img src="logo.svg" width="40" height="40" alt="' + esc(BRAND) + '"><strong data-brand>' + esc(BRAND) + '</strong></div>' +
        '<p>' + esc(tr(S.tagline)) + '</p>' +
        '<p style="margin-top:10px">' + esc(T.footerSample) + '</p></div>' +
        '<div><h3>' + esc(T.nav.shop) + '</h3><ul>' +
          '<li><a href="' + urlFor('products') + '">' + esc(T.nav.shop) + '</a></li>' +
          '<li><a href="' + urlFor('offers') + '">' + esc(T.nav.offers) + '</a></li>' +
          '<li><a href="' + urlFor('tools') + '">' + esc(T.nav.tools) + '</a></li></ul></div>' +
        '<div><h3>' + esc(T.nav.about) + '</h3><ul>' +
          '<li><a href="' + urlFor('about') + '">' + esc(T.nav.about) + '</a></li>' +
          '<li><a href="' + urlFor('services') + '">' + esc(T.nav.services) + '</a></li>' +
          '<li><a href="' + urlFor('branches') + '">' + esc(T.nav.branches) + '</a></li>' +
          '<li><a href="' + urlFor('contact') + '">' + esc(T.nav.contact) + '</a></li></ul></div>' +
        '<div><h3>' + esc(T.nav.faq) + '</h3><ul>' +
          '<li><a href="' + urlFor('faq') + '">' + esc(T.nav.faq) + '</a></li>' +
          '<li><a href="' + urlFor('privacy') + '">' + esc(T.nav.privacy) + '</a></li></ul></div>' +
      '</div>' +
      '<div class="wrap foot-note"><span>© <span id="yr">2026</span> <span data-brand>' + esc(BRAND) + '</span>. ' + esc(T.rights) + '</span><span>' + esc(T.builtNote) + '</span></div>';
    document.body.appendChild(f);
  }

  /* ---------- cart ---------- */
  var CART_KEY = 'nokhba_cart_v1';
  function readCart() { try { return JSON.parse(localStorage.getItem(CART_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function writeCart(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} updateCount(); }
  function cartCount() { var c = readCart(), n = 0; for (var k in c) n += c[k]; return n; }
  function updateCount() {
    var el = $('#cartCount'); if (!el) return;
    var n = cartCount();
    el.textContent = n; el.hidden = n === 0;
  }
  function addToCart(id, btn) {
    var c = readCart(); c[id] = (c[id] || 0) + 1; writeCart(c);
    if (btn) { btn.classList.add('done'); btn.innerHTML = icon('check'); setTimeout(function () { btn.classList.remove('done'); btn.innerHTML = icon('plus'); }, 1200); }
    renderCart();
  }
  function setQty(id, q) { var c = readCart(); if (q <= 0) delete c[id]; else c[id] = q; writeCart(c); renderCart(); }
  function cartTotal() { var c = readCart(), t = 0; for (var k in c) { var p = findProduct(k); if (p) t += p.price * c[k]; } return t; }

  function renderCart() {
    var c = readCart(), ids = Object.keys(c);
    var body = $('#cartBody'), foot = $('#cartFoot');
    if (!body) return;
    if (!ids.length) {
      body.innerHTML = '<div class="empty">' + icon('cart') + '<p>' + esc(T.cartEmpty) + '</p></div>';
      if (foot) foot.hidden = true;
      updateCount(); return;
    }
    body.innerHTML = ids.map(function (id) {
      var p = findProduct(id); if (!p) return '';
      var cat = catById(p.cat);
      return '<div class="ci">' +
        '<div class="ci__art">' + icon(cat ? cat.icon : 'pill') + '</div>' +
        '<div class="ci__b"><strong>' + esc(pName(p)) + '</strong><span>' + esc(p.size) + ' · ' + esc(money(p.price)) + ' ' + esc(T.sar) + '</span>' +
          '<div style="margin-top:6px"><span class="qty"><button type="button" data-q="-1" data-id="' + id + '">−</button><span>' + c[id] + '</span><button type="button" data-q="1" data-id="' + id + '">+</button></span></div></div>' +
        '<div class="price" style="font-size:14px">' + esc(money(p.price * c[id])) + '</div>' +
      '</div>';
    }).join('');
    if (foot) {
      foot.hidden = false;
      var sel = $('#cartBranch');
      if (sel && !sel.options.length) {
        sel.innerHTML = S.branches.map(function (b) { return '<option value="' + b.id + '">' + esc(tr(b.name)) + ' — ' + esc(tr(b.city)) + '</option>'; }).join('');
      }
      var tot = $('#cartTotalVal'); if (tot) tot.textContent = money(cartTotal()) + ' ' + T.sar;
    }
    updateCount();
  }

  /* ---------- modal ---------- */
  function showModal(title, body, iconName) {
    var m = $('#modal'); if (!m) return;
    $('#modalTitle').textContent = title;
    $('#modalBody').textContent = body;
    $('#modalIcon').innerHTML = icon(iconName || 'info');
    m.classList.add('open');
    var b = $('#modalOk'); if (b) b.focus();
  }
  function hideModal() { var m = $('#modal'); if (m) m.classList.remove('open'); }
  function sampleNotice() { showModal(T.noticeTitle, T.noticeBody, 'info'); }
  window.__sampleNotice = sampleNotice;

  /* ---------- product card ---------- */
  function cardHTML(p) {
    var cat = catById(p.cat);
    var off = p.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
    return '<article class="card">' +
      '<div class="card__art">' + (cat ? '<img src="' + cat.photo + '" alt="" loading="lazy">' : '') + glyph(cat ? cat.icon : 'pill') +
        '<span class="badge">' + esc(T.sampleBadge) + '</span>' + (off ? '<span class="badge badge--off" style="inset-inline-start:auto;inset-inline-end:10px">' + off + '% ' + esc(T.off) + '</span>' : '') +
      '</div>' +
      '<div class="card__body">' +
        '<span class="card__cat">' + esc(cat ? tr(cat) : '') + '</span>' +
        '<h3 class="card__name">' + esc(pName(p)) + '</h3>' +
        '<span class="card__size">' + esc(p.size) + '</span>' +
        '<div class="card__foot"><span class="price">' + esc(money(p.price)) + '<small>' + esc(T.sar) + '</small>' + (off ? '<span class="was">' + esc(money(p.old)) + '</span>' : '') + '</span>' +
        '<button class="add" type="button" data-add="' + p.id + '" aria-label="' + esc(T.addToList) + '">' + icon('plus') + '</button></div>' +
      '</div></article>';
  }

  /* ---------- shared blocks ---------- */
  function secHead(title, sub, href, linkText) {
    return '<div class="sec-head"><div><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      (href ? '<a class="link" href="' + href + '">' + esc(linkText) + icon('send') + '</a>' : '') + '</div>';
  }
  function branchCard(b) {
    return '<article class="br-card">' +
      '<div class="br-card__top"><div><h3>' + esc(tr(b.name)) + '</h3><div class="dist">' + esc(tr(b.district)) + ' · ' + esc(tr(b.city)) + '</div></div>' + statusHTML(b) + '</div>' +
      '<div class="rows">' +
        '<div>' + icon('pin') + '<span>' + esc(tr(b.address)) + '</span></div>' +
        '<div>' + icon('clock') + '<span>' + esc(hoursText(b)) + '</span></div>' +
        '<div>' + icon('phone') + '<span dir="ltr">' + esc(b.phone) + '</span></div>' +
      '</div>' +
      '<div class="chips">' + (b.tags[LANG] || b.tags.ar).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="br-card__foot"><a class="btn btn--ghost btn--sm" href="' + branchHref(b) + '">' + esc(T.viewBranch) + '</a>' +
        '<button class="btn btn--sm" type="button" data-order>' + icon('cart') + esc(T.order) + '</button></div>' +
    '</article>';
  }
  function branchHref(b) { return (IS_AR ? '' : 'en-') + b.slug + '.html'; }
  function offerCard(o) {
    return '<article class="offer"><div class="offer__art"><img src="' + (catById(o.p.cat) || {}).photo + '" alt="" loading="lazy"></div>' +
      '<div><span class="tag">' + esc(tr(o.badge)) + ' · ' + o.off + '% ' + esc(T.off) + '</span><h3>' + esc(pName(o.p)) + '</h3>' +
      '<span class="price">' + esc(money(o.p.price)) + '<small>' + esc(T.sar) + '</small><span class="was">' + esc(money(o.p.old || Math.round(o.p.price / (1 - o.off / 100) * 100) / 100)) + '</span></span></div></article>';
  }

  /* ---------- home ---------- */
  function renderHome() {
    var firstOpen = null;
    for (var i = 0; i < S.branches.length; i++) { if (branchStatus(S.branches[i]).open) { firstOpen = S.branches[i]; break; } }
    var fb = firstOpen || S.branches[0];
    var st = branchStatus(fb);
    var featured = PRODUCTS.filter(function (p) { return OFFERS.some(function (o) { return o.p.id === p.id; }); }).slice(0, 8);
    while (featured.length < 8) { featured.push(PRODUCTS[featured.length + 10]); }
    var html = '' +
      '<section class="hero"><div class="wrap hero__in">' +
        '<div><span class="hero__eyebrow">' + icon('heart') + esc(L('موقع عرض تجريبي بهوية محايدة', 'Neutral demo site')) + '</span>' +
          '<h1>' + esc(L('صيدليتك أقرب مما تتوقع', 'Your pharmacy, closer than you think')) + '</h1>' +
          '<p>' + esc(L('فروع بمواعيد محدّثة وحالة فتح مباشرة، كتالوج أصناف بأسعار واضحة، وطلب على واتساب من غير مكالمة.', 'Branches with live open status, a clear catalog with prices, and WhatsApp ordering without a phone call.')) + '</p>' +
          '<div class="hero__cta"><a class="btn btn--green" href="' + urlFor('products') + '">' + icon('cart') + esc(T.nav.shop) + '</a>' +
            '<a class="btn btn--ghost" href="' + urlFor('branches') + '">' + icon('pin') + esc(T.nav.branches) + '</a></div>' +
          '<div class="hero__stats"><div><strong>' + S.branches.length + '</strong><span>' + esc(T.nav.branches) + '</span></div>' +
            '<div><strong>' + PRODUCTS.length + '</strong><span>' + esc(T.sections) + '</span></div>' +
            '<div><strong>' + S.cats.length + '</strong><span>' + esc(L('أقسام', 'Sections')) + '</span></div></div>' +
        '</div>' +
        '<div class="hero__art"><img src="svc-pharm.webp" alt="" fetchpriority="high">' +
          '<div class="hero__float"><span class="dot ' + (st.open ? '' : 'off') + '"></span><div><strong>' + esc(tr(fb.name)) + '</strong><span>' + esc(st.open ? T.open + (st.until != null ? ' · ' + T.closesAt + ' ' + fmtHM(st.until) : '') : T.closed) + '</span></div></div>' +
        '</div>' +
      '</div></section>' +
      '<section class="section section--white"><div class="wrap">' +
        secHead(T.sections, T.sampleNote, urlFor('products'), T.nav.shop) +
        '<div class="cats">' + CATS.map(function (c) {
          return '<a class="cat" href="' + urlFor('products') + '#' + c.id + '"><img src="' + c.photo + '" alt="" loading="lazy"><span class="cat__b"><strong>' + esc(tr(c)) + '</strong></span></a>';
        }).join('') + '</div></div></section>' +
      '<section class="section"><div class="wrap">' +
        secHead(T.featured, T.sampleNote, urlFor('products'), T.nav.shop) +
        '<div class="grid">' + featured.map(cardHTML).join('') + '</div></div></section>' +
      '<section class="section section--white"><div class="wrap">' +
        secHead(T.offersTitle, L('خصومات نموذجية على أصناف مختارة', 'Sample discounts on selected items'), urlFor('offers'), T.nav.offers) +
        '<div class="offers">' + OFFERS.slice(0, 3).map(offerCard).join('') + '</div></div></section>' +
      '<section class="section"><div class="wrap">' +
        secHead(T.branchesTitle, L('حالة الفتح محسوبة مباشرة بتوقيت الرياض', 'Open status computed live in Riyadh time'), urlFor('branches'), T.nav.branches) +
        '<div class="br-grid">' + S.branches.map(branchCard).join('') + '</div></div></section>' +
      '<section class="section section--white"><div class="wrap">' +
        secHead(T.nav.services, L('خدمات الصيدلية داخل الفرع وعبر التوصيل', 'In-branch services and delivery'), urlFor('services'), T.nav.services) +
        '<div class="svc-grid">' + S.services.slice(0, 3).map(function (s) {
          return '<article class="svc"><img src="' + s.photo + '" alt="" loading="lazy"><div class="svc__b"><h3>' + esc(tr(s)) + '</h3><p>' + esc(tr({ ar: s.dar, en: s.den })) + '</p></div></article>';
        }).join('') + '</div></div></section>' +
      '<section class="section"><div class="wrap"><div class="cta-band"><div><h2>' + esc(L('عندك سؤال عن دواء أو فرع؟', 'A question about a medicine or a branch?')) + '</h2><p>' + esc(L('المساعد يرد من بيانات الموقع نفسها، والأسئلة الطبية تُحوّل للصيدلي.', 'The assistant answers from the site’s own data; medical questions go to a pharmacist.')) + '</p></div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn--green" type="button" data-ask>' + icon('chat') + esc(T.assistant) + '</button>' +
        '<button class="btn btn--ghost" type="button" data-order>' + icon('cart') + esc(T.order) + '</button></div></div></div></section>';
    $('#app').innerHTML = html;
  }

  /* ---------- products ---------- */
  var norm = function (s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\w\u0600-\u06FF ]+/g, ' ').replace(/\s+/g, ' ').trim();
  };
  function renderProducts() {
    var hashCat = (location.hash || '').replace('#', '');
    var state = { cat: catById(hashCat) ? hashCat : 'all', q: '', sort: 'default', shown: 24 };
    var html = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.nav.shop) + '</h2><p>' + esc(T.sampleNote) + '</p></div></div>' +
      '<div class="toolbar"><div class="searchbox">' + icon('search') +
        '<input id="q" type="search" placeholder="' + esc(T.search) + '" autocomplete="off" aria-label="' + esc(T.search) + '"></div>' +
        '<select id="sort" class="pill" aria-label="' + esc(L('ترتيب', 'Sort')) + '">' +
          '<option value="default">' + esc(L('الافتراضي', 'Default')) + '</option>' +
          '<option value="low">' + esc(L('الأقل سعراً', 'Price: low to high')) + '</option>' +
          '<option value="high">' + esc(L('الأعلى سعراً', 'Price: high to low')) + '</option>' +
          '<option value="off">' + esc(L('أعلى خصم', 'Biggest discount')) + '</option>' +
        '</select>' +
        '<span class="count-note" id="cnt"></span></div>' +
      '<div class="pill-row" id="pills">' + [['all', T.allCats]].concat(CATS.map(function (c) { return [c.id, tr(c)]; })).map(function (c) {
        return '<button class="pill' + (state.cat === c[0] ? ' on' : '') + '" type="button" data-cat="' + c[0] + '">' + esc(c[1]) + '</button>';
      }).join('') + '</div>' +
      '<div class="grid" id="grid"></div><div class="loadmore" id="more"></div>' +
      '</div></section>';
    $('#app').innerHTML = html;
    function list() {
      var out = PRODUCTS.filter(function (p) {
        if (state.cat !== 'all' && p.cat !== state.cat) return false;
        if (!state.q) return true;
        var q = norm(state.q);
        var cat = catById(p.cat);
        var hay = norm([p.ar, p.en, p.size, cat ? cat.ar + ' ' + cat.en : ''].join(' '));
        return q.split(' ').every(function (w) { return hay.indexOf(w) > -1; });
      });
      if (state.sort === 'low') out.sort(function (a, b) { return a.price - b.price; });
      if (state.sort === 'high') out.sort(function (a, b) { return b.price - a.price; });
      if (state.sort === 'off') out.sort(function (a, b) { return (b.old - b.price) - (a.old - a.price); });
      return out;
    }
    function paint() {
      var all = list(), show = all.slice(0, state.shown);
      $('#grid').innerHTML = show.length ? show.map(cardHTML).join('') : '<div class="empty" style="grid-column:1/-1">' + icon('search') + '<p>' + esc(T.noResults) + '</p></div>';
      $('#cnt').textContent = all.length + ' ' + T.results;
      $('#more').innerHTML = all.length > state.shown ? '<button class="btn btn--ghost" type="button" id="moreBtn">' + esc(L('عرض المزيد', 'Show more')) + '</button>' : '';
      var mb = $('#moreBtn'); if (mb) mb.addEventListener('click', function () { state.shown += 24; paint(); });
    }
    $('#q').addEventListener('input', function (e) { state.q = e.target.value; state.shown = 24; paint(); });
    $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; paint(); });
    $$('#pills .pill').forEach(function (b) {
      b.addEventListener('click', function () {
        state.cat = b.getAttribute('data-cat'); state.shown = 24;
        $$('#pills .pill').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); paint();
      });
    });
    paint();
  }

  /* ---------- offers ---------- */
  function renderOffers() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.offersTitle) + '</h2><p>' + esc(L('كل العروض هنا نماذج للعرض فقط، وليست عروض صيدلية حقيقية.', 'All offers here are display samples, not a real pharmacy’s promotions.')) + '</p></div></div>' +
      '<div class="grid">' + OFFERS.map(function (o) {
        var card = cardHTML({ id: o.p.id, cat: o.p.cat, ar: o.p.ar, en: o.p.en, size: o.p.size, price: o.p.price, old: o.p.old || Math.round(o.p.price / (1 - o.off / 100) * 100) / 100 });
        return card.replace('class="badge"', 'class="badge badge--off"');
      }).join('') + '</div></div></section>';
  }

  /* ---------- branches ---------- */
  function renderBranches() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.branchesTitle) + '</h2><p>' + esc(T.statusNote) + '</p></div></div>' +
      '<div class="br-grid">' + S.branches.map(branchCard).join('') + '</div>' +
      '<div class="note-card" style="margin-top:20px">' + icon('info') + '<div>' + esc(L('أسماء الفروع والعناوين وأرقام الهاتف في هذا الموقع نماذج خيالية للعرض، ولا تخص أي صيدلية قائمة. أرقام الهاتف غير فعّالة.', 'Branch names, addresses and phone numbers here are fictional display samples and do not belong to any real pharmacy. The phone numbers are not active.')) + '</div></div>' +
      '</div></section>';
  }

  /* ---------- single branch ---------- */
  function renderBranch() {
    var id = document.body.getAttribute('data-branch');
    var b = S.branches.filter(function (x) { return x.id === id; })[0] || S.branches[0];
    var st = branchStatus(b);
    var mapSrc = 'https://maps.google.com/maps?q=' + b.lat + ',' + b.lng + '&z=14&hl=' + LANG + '&output=embed';
    var days = T.weekdays;
    var today = riyadhNow().day;
    var rows = b.hours.map(function (h, i) {
      var txt = (h[0] === 0 && h[1] === 24) ? T.open24 : fmtHM(h[0] * 60) + ' – ' + fmtHM(h[1] * 60);
      return '<tr class="' + (i === today ? 'today' : '') + '"><td>' + esc(days[i]) + '</td><td>' + esc(txt) + '</td></tr>';
    }).join('');
    $('#app').innerHTML = '<section class="bp-hero"><div class="wrap">' +
      '<div class="crumb"><a href="' + urlFor('branches') + '">' + esc(T.nav.branches) + '</a> ' + icon('send') + ' <span>' + esc(tr(b.name)) + '</span></div>' +
      '<h1>' + esc(tr(b.name)) + '</h1>' +
      '<div class="meta">' + statusHTML(b) + '<span>' + esc(tr(b.city)) + ' · ' + esc(tr(b.district)) + '</span></div>' +
      '</div></section>' +
      '<section class="section"><div class="wrap bp-grid">' +
        '<div style="display:grid;gap:16px">' +
          '<div class="panel"><h2>' + esc(T.hours) + '</h2><table class="hours-table">' + rows + '</table>' +
            '<p class="map-note">' + esc(T.statusNote) + '</p></div>' +
          '<div class="panel"><h2>' + esc(T.address) + '</h2><div class="kv">' +
            '<div>' + icon('pin') + '<div><b>' + esc(T.address) + '</b>' + esc(tr(b.address)) + '</div></div>' +
            '<div>' + icon('phone') + '<div><b>' + esc(T.phone) + '</b><span dir="ltr">' + esc(b.phone) + '</span> <span class="chip">' + esc(tr(S.contact.phoneNote)) + '</span></div></div>' +
            '<div>' + icon('truck') + '<div><b>' + esc(T.delivery) + '</b>' + esc(tr(S.delivery)) + '</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:16px"><button class="btn btn--green" type="button" data-order>' + icon('cart') + esc(T.order) + '</button>' +
          '<a class="btn btn--ghost" href="' + mapSrc.replace('&output=embed', '') + '" target="_blank" rel="noopener noreferrer">' + icon('pin') + esc(T.map) + '</a></div></div>' +
        '</div>' +
        '<div class="panel"><h2>' + esc(T.map) + '</h2>' +
          '<iframe class="map" src="' + mapSrc + '" loading="lazy" title="' + esc(tr(b.name)) + '" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
          '<p class="map-note">' + esc(L('موقع تقريبي للعرض — ليس عنوان صيدلية حقيقية.', 'Approximate display location — not a real pharmacy address.')) + '</p></div>' +
      '</div></section>';
  }

  /* ---------- about ---------- */
  function renderAbout() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.nav.about) + '</h2><p>' + esc(L('هوية محايدة جاهزة لإعادة التسمية باسم أي صيدلية.', 'A neutral brand ready to be renamed for any pharmacy.')) + '</p></div></div>' +
      '<div class="bp-grid"><div style="display:grid;gap:16px">' +
        '<div class="panel"><p style="color:var(--ink-2)">' + esc(L('هذا الموقع نموذج كامل لموقع صيدلية: عربي وإنجليزي، صفحة لكل فرع بمواعيدها وحالة فتح مباشرة، كتالوج أقسام وأصناف بأسعار، بحث، قائمة طلب تُرسل على واتساب، ومساعد يرد من بيانات الموقع. كل الأسماء والأصناف والأسعار والفروع هنا نماذج للعرض.', 'This is a complete pharmacy website sample: Arabic and English, a page per branch with hours and live open status, a catalog with sections and prices, search, a request list sent on WhatsApp, and an assistant that answers from the site’s own data. Every name, item, price and branch here is a display sample.')) + '</p></div>' +
        '<div class="panel"><h2>' + esc(L('ما الذي يمكن تغييره؟', 'What can be changed?')) + '</h2><div class="chips">' +
          [L('الاسم والهوية', 'Name and identity'), L('الفروع والعناوين', 'Branches and addresses'), L('الأصناف والأسعار', 'Items and prices'), L('المواعيد', 'Opening hours'), L('رقم واتساب الطلب', 'Order WhatsApp number'), L('الألوان والشعار', 'Colours and logo')].map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') +
        '</div></div></div>' +
        '<div class="panel"><img src="svc-loyalty.webp" alt="" style="width:100%;border-radius:16px;aspect-ratio:4/3;object-fit:cover" loading="lazy">' +
        '<div class="note-card" style="margin-top:16px">' + icon('info') + '<div>' + esc(L('كل بيانات هذه النسخة تجريبية: لا سجل تجاري ولا رقم ضريبي ولا ترخيص منشأة، ولا أرقام هواتف فعّالة.', 'All data in this version is sample: no commercial registration, VAT number or facility licence, and no active phone numbers.')) + '</div></div></div>' +
      '</div></div></section>';
  }

  /* ---------- services ---------- */
  function renderServices() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.nav.services) + '</h2><p>' + esc(L('خدمات نموذجية تعرض ما يمكن إضافته لموقع صيدلية.', 'Sample services showing what a pharmacy site can include.')) + '</p></div></div>' +
      '<div class="svc-grid">' + S.services.map(function (s) {
        return '<article class="svc"><img src="' + s.photo + '" alt="" loading="lazy"><div class="svc__b"><h3>' + esc(tr(s)) + '</h3><p>' + esc(tr({ ar: s.dar, en: s.den })) + '</p></div></article>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- contact ---------- */
  function renderContact() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.contactTitle) + '</h2><p>' + esc(L('البيانات هنا تجريبية ولا تُرسل أي رسالة فعلياً.', 'Details here are samples and no message is actually sent.')) + '</p></div></div>' +
      '<div class="bp-grid"><div class="panel"><form id="cForm" style="display:grid;gap:6px">' +
        '<label class="field"><span>' + esc(T.name) + '</span><input type="text" maxlength="60" autocomplete="name"></label>' +
        '<label class="field"><span>' + esc(T.message) + '</span><textarea rows="4" maxlength="400" style="width:100%;padding:11px 13px;border-radius:12px;border:1.5px solid var(--line);resize:vertical"></textarea></label>' +
        '<div style="margin-top:14px"><button class="btn btn--green" type="submit">' + icon('send') + esc(T.send) + '</button></div>' +
      '</form></div>' +
      '<div class="panel"><h2>' + esc(L('قنوات التواصل', 'Contact channels')) + '</h2><div class="kv">' +
        '<div>' + icon('phone') + '<div><b>' + esc(T.phone) + '</b><span dir="ltr">' + esc(S.contact.phone) + '</span> <span class="chip">' + esc(tr(S.contact.phoneNote)) + '</span></div></div>' +
        '<div>' + icon('send') + '<div><b>' + esc(L('البريد', 'Email')) + '</b><span dir="ltr">' + esc(S.contact.email) + '</span> <span class="chip">' + esc(tr(S.contact.emailNote)) + '</span></div></div>' +
        '<div>' + icon('clock') + '<div><b>' + esc(T.hours) + '</b>' + esc(tr(S.contact.hoursNote)) + '</div></div>' +
      '</div><div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:16px"><button class="btn btn--green" type="button" data-order>' + icon('cart') + esc(T.order) + '</button>' +
      '<button class="btn btn--ghost" type="button" data-ask>' + icon('chat') + esc(T.assistant) + '</button></div></div>' +
      '</div></div></section>';
    var f = $('#cForm');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); sampleNotice(); });
  }

  /* ---------- faq ---------- */
  function renderFaq() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.nav.faq) + '</h2><p>' + esc(T.sampleNote) + '</p></div></div>' +
      '<div class="faq-list">' + S.faq.map(function (f) {
        return '<details class="faq-item"><summary>' + esc(tr(f.q)) + '</summary><div class="a">' + esc(tr(f.a)) + '</div></details>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- privacy ---------- */
  function renderPrivacy() {
    var blocks = [
      [L('بيانات هذا الموقع', 'Data on this site'), L('كل الأصناف والأسعار والفروع وأرقام الهاتف في هذا الموقع نماذج للعرض فقط. لا يوجد سجل تجاري ولا رقم ضريبي ولا ترخيص منشأة، ولا تُرسل أي بيانات إلى أي جهة.', 'All items, prices, branches and phone numbers on this site are display samples only. There is no commercial registration, VAT number or facility licence, and no data is sent to any party.')],
      [L('قائمة الطلب', 'The request list'), L('قائمة الطلب تُحفظ داخل متصفحك فقط (تخزين محلي) ولا تُرسل إلى أي خادم. في النسخة الفعلية تُفتح محادثة واتساب مع الفرع بقائمة الأصناف التي اخترتها.', 'The request list is stored in your browser only (local storage) and is not sent to any server. On a live site, a WhatsApp chat opens with the branch and the list of items you chose.')],
      [L('ملفات تعريف الارتباط', 'Cookies'), L('لا يستخدم هذا الموقع ملفات تعريف ارتباط للتتبع ولا أدوات تحليل.', 'This site uses no tracking cookies and no analytics.')],
      [L('المساعد', 'The assistant'), L('المساعد يرد من بيانات الموقع المكتوبة فقط، ولا يطلب أي بيانات شخصية. الأسئلة الطبية الشخصية تُحوّل للصيدلي.', 'The assistant answers only from the site’s written data and asks for no personal data. Personal medical questions are handed to a pharmacist.')]
    ];
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.nav.privacy) + '</h2></div></div>' +
      '<div style="display:grid;gap:12px;max-width:820px">' + blocks.map(function (b) {
        return '<div class="panel"><h2>' + esc(b[0]) + '</h2><p style="color:var(--ink-2);font-size:14.5px">' + esc(b[1]) + '</p></div>';
      }).join('') + '</div></div></section>';
  }

  /* ---------- tools ---------- */
  function renderTools() {
    $('#app').innerHTML = '<section class="section"><div class="wrap">' +
      '<div class="sec-head"><div><h2>' + esc(T.nav.tools) + '</h2><p>' + esc(T.toolsNote) + '</p></div></div>' +
      '<div class="tool-grid">' +
        '<div class="panel tool"><h2>' + esc(T.bmi) + '</h2><p style="font-size:13px;color:var(--ink-3)">' + esc(T.bmiHint) + '</p>' +
          '<label>' + esc(T.height) + ' (cm)</label><input id="tH" type="number" inputmode="numeric" min="80" max="230" value="170">' +
          '<label>' + esc(T.weight) + ' (kg)</label><input id="tW" type="number" inputmode="decimal" min="25" max="250" value="70">' +
          '<div style="margin-top:14px"><button class="btn btn--green btn--sm" type="button" id="bmiBtn">' + esc(T.calc) + '</button></div>' +
          '<div class="out" id="bmiOut" hidden></div></div>' +
        '<div class="panel tool"><h2>' + esc(T.water) + '</h2><p style="font-size:13px;color:var(--ink-3)">' + esc(T.waterHint) + '</p>' +
          '<label>' + esc(T.weight) + ' (kg)</label><input id="wW" type="number" inputmode="decimal" min="25" max="250" value="70">' +
          '<label>' + esc(T.activity) + '</label><select id="wA"><option value="30">' + esc(T.low) + '</option><option value="35" selected>' + esc(T.mid) + '</option><option value="40">' + esc(T.high) + '</option></select>' +
          '<div style="margin-top:14px"><button class="btn btn--green btn--sm" type="button" id="wBtn">' + esc(T.calc) + '</button></div>' +
          '<div class="out" id="wOut" hidden></div></div>' +
      '</div></div></section>';
    $('#bmiBtn').addEventListener('click', function () {
      var h = parseFloat($('#tH').value) / 100, w = parseFloat($('#tW').value);
      var o = $('#bmiOut'); o.hidden = false;
      if (!h || !w) { o.textContent = '—'; return; }
      var bmi = w / (h * h);
      var label = bmi < 18.5 ? L('أقل من الطبيعي', 'Below normal') : bmi < 25 ? L('وزن طبيعي', 'Normal weight') : bmi < 30 ? L('زيادة في الوزن', 'Overweight') : L('سمنة', 'Obese');
      o.innerHTML = bmi.toFixed(1) + ' · ' + esc(label) + '<small>' + esc(T.toolsNote) + '</small>';
    });
    $('#wBtn').addEventListener('click', function () {
      var w = parseFloat($('#wW').value), a = parseFloat($('#wA').value);
      var o = $('#wOut'); o.hidden = false;
      if (!w) { o.textContent = '—'; return; }
      var ml = Math.round(w * a);
      o.innerHTML = (ml / 1000).toFixed(1) + ' ' + L('لتر يومياً', 'litres a day') + ' (' + ml + ' ml)<small>' + esc(T.toolsNote) + '</small>';
    });
  }

  /* ---------- 404 ---------- */
  function render404() {
    $('#app').innerHTML = '<section class="section"><div class="wrap" style="text-align:center;padding:60px 0">' +
      '<div style="font-size:64px;font-weight:800;color:var(--navy)">404</div>' +
      '<h2 style="margin:8px 0 10px">' + esc(T.notFound) + '</h2>' +
      '<p style="color:var(--ink-2);margin-bottom:20px">' + esc(L('الرابط غير موجود في هذا الموقع التجريبي.', 'This link does not exist on this demo site.')) + '</p>' +
      '<a class="btn btn--green" href="' + urlFor('home') + '">' + esc(T.backHome) + '</a></div></section>';
  }

  /* ---------- assistant (answers from SITE data only) ---------- */
  var KEY = {
    hours: ['مواعيد', 'ساعات', 'وقت', 'يفتح', 'يقفل', 'تفتح', 'مفتوح', 'دوام', 'open', 'hours', 'close', 'closes', 'time'],
    now: ['مفتوح الان', 'مفتوح الآن', 'دلوقتي', 'الان', 'الآن', 'open now', 'now', 'opened'],
    delivery: ['توصيل', 'دليفري', 'شحن', 'delivery', 'deliver', 'shipping'],
    order: ['طلب', 'اطلب', 'اشتري', 'اوردر', 'order', 'buy', 'purchase', 'whatsapp', 'واتساب'],
    pharm: ['صيدلي', 'دكتور', 'استشارة', 'طبي', 'pharmacist', 'doctor', 'consult', 'medical'],
    offers: ['عرض', 'عروض', 'خصم', 'تخفيض', 'offer', 'discount', 'deal', 'sale'],
    branch: ['فرع', 'فروع', 'عنوان', 'وين', 'فين', 'مكان', 'branch', 'branches', 'address', 'where', 'location', 'map'],
    price: ['سعر', 'بكم', 'كم', 'price', 'cost', 'how much'],
    contact: ['رقم', 'هاتف', 'تواصل', 'اتصال', 'phone', 'call', 'contact', 'email']
  };
  function has(text, arr) { for (var i = 0; i < arr.length; i++) if (text.indexOf(norm(arr[i])) > -1) return true; return false; }
  function branchListText() {
    return S.branches.map(function (b) {
      var st = branchStatus(b);
      return '• ' + tr(b.name) + ' — ' + tr(b.district) + '، ' + tr(b.city) + ' — ' + (st.open ? T.open + (st.until != null ? ' (' + T.closesAt + ' ' + fmtHM(st.until) + ')' : '') : T.closed);
    }).join('\n');
  }
  function searchProducts(q) {
    var words = norm(q).split(' ').filter(function (w) { return w.length > 2; });
    if (!words.length) return [];
    return PRODUCTS.filter(function (p) {
      var cat = catById(p.cat);
      var hay = norm([p.ar, p.en, p.size, cat ? cat.ar + ' ' + cat.en : ''].join(' '));
      return words.some(function (w) { return hay.indexOf(w) > -1; });
    }).slice(0, 4);
  }
  function answer(q) {
    var text = norm(q);
    var prod = searchProducts(q);
    if (has(text, KEY.pharm)) return { text: T.assistantPharm };
    if (has(text, KEY.now)) {
      return { text: L('حالة الفروع الآن (بتوقيت الرياض):', 'Branch status right now (Riyadh time):') + '\n' + branchListText() };
    }
    if (has(text, KEY.hours) && !prod.length) {
      var d = riyadhNow().day;
      return { text: L('مواعيد اليوم لكل فرع:', "Today's hours for each branch:") + '\n' + S.branches.map(function (b) {
        var h = b.hours[d];
        var txt = (h[0] === 0 && h[1] === 24) ? T.open24 : fmtHM(h[0] * 60) + ' – ' + fmtHM(h[1] * 60);
        return '• ' + tr(b.name) + ': ' + txt;
      }).join('\n') + '\n' + L('الجدول الكامل لكل أيام الأسبوع في صفحة كل فرع.', 'The full week is on each branch page.') };
    }
    if (has(text, KEY.delivery)) return { text: tr(S.delivery) + '\n' + L('الأسعار والتوصيل في هذه النسخة نماذج للعرض.', 'Prices and delivery in this version are display samples.') };
    if (has(text, KEY.order)) return { text: L('الطلب بيتم كده: تضيف الأصناف لقائمة الطلب، تختار الفرع، وتضغط إرسال. في النسخة الفعلية تفتح محادثة واتساب مع الفرع بالقائمة. هنا النسخة تجريبية وما تفتحش أي محادثة.', 'Ordering works like this: add items to the request list, choose a branch, then send. On a live site this opens a WhatsApp chat with the branch and the list. Here it is a demo and no chat opens.') };
    if (has(text, KEY.offers)) return { text: L('العروض النموذجية الحالية:', 'Current sample offers:') + '\n' + OFFERS.slice(0, 4).map(function (o) { return '• ' + pName(o.p) + ' — ' + money(o.p.price) + ' ' + T.sar + ' (' + o.off + '% ' + T.off + ')'; }).join('\n') };
    if (has(text, KEY.contact)) return { text: L('أرقام التواصل في هذه النسخة تجريبية وغير فعّالة: ', 'Contact numbers in this version are samples and not active: ') + S.contact.phone + '\n' + L('الطلب يتم من قائمة الطلب مباشرة.', 'Ordering goes through the request list directly.') };
    if (has(text, KEY.branch)) return { text: L('عناوين الفروع:', 'Branch addresses:') + '\n' + S.branches.map(function (b) { return '• ' + tr(b.name) + ' — ' + tr(b.address) + ' — ' + tr(b.city); }).join('\n') };
    if (prod.length) {
      return { text: L('لقيت الأصناف دي في الكتالوج النموذجي:', 'I found these in the sample catalog:') + '\n' + prod.map(function (p) {
        return '• ' + pName(p) + ' (' + p.size + ') — ' + money(p.price) + ' ' + T.sar;
      }).join('\n') + '\n' + L('تقدر تضيفها من صفحة التسوق.', 'You can add them from the shop page.') };
    }
    if (has(text, KEY.price)) return { text: L('قولّي اسم الصنف وأنا أدور عليه في الكتالوج النموذجي وأقولك سعره.', 'Tell me the item name and I will look it up in the sample catalog and give you its price.') };
    return { text: T.assistantFallback };
  }
  function initAssistant() {
    var fab = document.createElement('button');
    fab.className = 'abc-fab'; fab.type = 'button'; fab.setAttribute('aria-label', T.assistant);
    fab.innerHTML = icon('chat'); fab.id = 'abcFab';
    var panel = document.createElement('div');
    panel.className = 'abc-panel'; panel.id = 'abcPanel'; panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', T.assistant);
    panel.innerHTML = '<div class="abc-head"><div>' + icon('chat') + '</div><div><strong>' + esc(T.assistant) + '</strong><small>' + esc(L('يرد من بيانات الموقع', 'Answers from site data')) + '</small></div>' +
      '<button class="close" type="button" id="abcClose" aria-label="' + esc(T.noticeClose) + '">' + icon('close') + '</button></div>' +
      '<div class="abc-body" id="abcBody"></div>' +
      '<div class="abc-chips" id="abcChips">' + T.assistantChips.map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join('') + '</div>' +
      '<form class="abc-form" id="abcForm"><input id="abcInput" type="text" placeholder="' + esc(T.assistantPlaceholder) + '" aria-label="' + esc(T.assistantPlaceholder) + '"><button type="submit" aria-label="' + esc(T.assistantSend) + '">' + icon('send') + '</button></form>';
    document.body.appendChild(fab); document.body.appendChild(panel);
    function say(text, who) {
      var d = document.createElement('div'); d.className = 'msg ' + (who || 'bot'); d.textContent = text;
      $('#abcBody').appendChild(d); $('#abcBody').scrollTop = 99999;
    }
    function open() { panel.classList.add('open'); if (!$('#abcBody').childNodes.length) say(T.assistantIntro); $('#abcInput').focus(); }
    function close() { panel.classList.remove('open'); }
    fab.addEventListener('click', function () { panel.classList.contains('open') ? close() : open(); });
    $('#abcClose').addEventListener('click', close);
    $('#abcForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#abcInput').value.trim(); if (!v) return;
      say(v, 'user'); $('#abcInput').value = '';
      setTimeout(function () { say(answer(v).text); }, 180);
    });
    $$('#abcChips button').forEach(function (b) {
      b.addEventListener('click', function () { say(b.textContent, 'user'); setTimeout(function () { say(answer(b.textContent).text); }, 180); });
    });
    window.__openAssistant = open;
  }

  /* ---------- cart + modal shells ---------- */
  function shell() {
    var d = document.createElement('div');
    d.className = 'drawer'; d.id = 'drawer';
    d.innerHTML = '<div class="drawer__bg" data-close="drawer"></div>' +
      '<div class="drawer__panel" role="dialog" aria-modal="true" aria-label="' + esc(T.orderList) + '">' +
        '<div class="drawer__head"><h2>' + esc(T.orderList) + '</h2><button class="icon-btn" type="button" data-close="drawer" aria-label="' + esc(T.noticeClose) + '">' + icon('close') + '</button></div>' +
        '<div class="drawer__body" id="cartBody"></div>' +
        '<div class="drawer__foot" id="cartFoot" hidden>' +
          '<label class="field"><span>' + esc(T.cartBranch) + '</span><select id="cartBranch"></select></label>' +
          '<label class="field"><span>' + esc(T.cartName) + '</span><input id="cartName" type="text" maxlength="60" autocomplete="name"></label>' +
          '<div class="total"><div>' + esc(T.cartTotal) + '<small>' + esc(T.cartNote) + '</small></div><div id="cartTotalVal">0</div></div>' +
          '<button class="btn btn--green" type="button" id="cartSend">' + icon('send') + esc(T.cartSend) + '</button>' +
          '<p class="hint">' + esc(L('هذه نسخة تجريبية: لا تُفتح أي محادثة واتساب ولا يوجد رقم فعّال.', 'This is a demo: no WhatsApp chat opens and no number is active.')) + '</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(d);
    var m = document.createElement('div');
    m.className = 'modal'; m.id = 'modal';
    m.innerHTML = '<div class="modal__bg" data-close="modal"></div><div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
      '<h2><span class="modal__icon" id="modalIcon"></span><span id="modalTitle"></span></h2>' +
      '<p id="modalBody"></p>' +
      '<div class="actions"><button class="btn btn--green btn--sm" type="button" id="modalOk">' + esc(T.noticeClose) + '</button></div></div>';
    document.body.appendChild(m);
  }

  /* ---------- wiring ---------- */
  function wire() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      var add = t.closest ? t.closest('[data-add]') : null;
      if (add) { addToCart(add.getAttribute('data-add'), add); return; }
      var q = t.closest ? t.closest('[data-q]') : null;
      if (q) { var id = q.getAttribute('data-id'), c = readCart(); setQty(id, (c[id] || 0) + parseInt(q.getAttribute('data-q'), 10)); return; }
      if (t.closest && t.closest('[data-order]')) { $('#drawer').classList.add('open'); renderCart(); return; }
      if (t.closest && t.closest('[data-ask]')) { if (window.__openAssistant) window.__openAssistant(); return; }
      var cl = t.closest ? t.closest('[data-close]') : null;
      if (cl) {
        var w = cl.getAttribute('data-close');
        if (w === 'drawer') $('#drawer').classList.remove('open');
        if (w === 'sheet') { $('#sheet').classList.remove('open'); }
        if (w === 'modal') hideModal();
        return;
      }
      if (t.id === 'cartBtn') { $('#drawer').classList.add('open'); renderCart(); return; }
      if (t.closest && t.closest('#menuBtn')) { $('#sheet').classList.add('open'); return; }
      if (t.id === 'modalOk') { hideModal(); return; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { hideModal(); var d = $('#drawer'); if (d) d.classList.remove('open'); var s = $('#sheet'); if (s) s.classList.remove('open'); } });
    var send = $('#cartSend');
    if (send) send.addEventListener('click', sampleNotice);
    window.addEventListener('storage', function () { renderCart(); });
  }

  /* ---------- init ---------- */
  function init() {
    applyBrand();
    renderHeader();
    renderTabbar();
    shell();
    var map = {
      home: renderHome, products: renderProducts, offers: renderOffers, branches: renderBranches,
      branch: renderBranch, about: renderAbout, services: renderServices, contact: renderContact,
      faq: renderFaq, privacy: renderPrivacy, tools: renderTools, notfound: render404
    };
    (map[page] || renderHome)();
    initAssistant();
    renderFooter();
    wire();
    renderCart();
    var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
