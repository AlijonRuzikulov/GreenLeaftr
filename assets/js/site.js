/* =========================================================
   GreenLeaf TR — site scripti (katalog, ürün, sertifikalar)
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.GL_CONFIG || {};
  var PRODUCTS = window.GL_PRODUCTS || [];
  var CATS = window.GL_CATEGORIES || [];
  var CERTS = window.GL_CERTIFICATES || [];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Arama için: küçük harf + Türkçe/aksanlı harfleri sadeleştir (CARICH → carich, şampuan → sampuan)
  var FOLD = { 'ı': 'i', 'ş': 's', 'ç': 'c', 'ğ': 'g', 'ö': 'o', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  function lower(s) {
    return String(s || '').toLocaleLowerCase('tr-TR').replace(/̇/g, '').replace(/[ışçğöüâîû]/g, function (c) { return FOLD[c]; });
  }
  function param(name) { return new URLSearchParams(location.search).get(name); }

  var MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  function fmtDate(iso, long) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    if (long) return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear();
  }
  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  function productById(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function countBy(key) {
    var m = {};
    PRODUCTS.forEach(function (p) { m[p[key]] = (m[p[key]] || 0) + 1; });
    return m;
  }
  function waLink(text) {
    if (!CFG.whatsapp) return '';
    return 'https://wa.me/' + encodeURIComponent(CFG.whatsapp) + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  var WA_GENERAL = 'Merhaba, Greenleaf ürünleri hakkında bilgi almak istiyorum.';

  /* ---------------- Stok ---------------- */
  var STOCK = { items: {}, updated: '' };
  function inStock(id) { return STOCK.items[id] !== false; }
  function loadStock() {
    if (!window.fetch) return Promise.resolve();
    return fetch('data/stock.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.items) { STOCK.items = d.items; STOCK.updated = d.updated || ''; } })
      .catch(function () { /* yerel dosyada açılırsa: tüm ürünler mevcut kabul edilir */ });
  }

  /* ---------------- İkonlar ---------------- */
  var ICON = {
    leaf: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 26C6 13.5 14 6 27 5c0 13-8 21-21 21z" fill="currentColor"/><path d="M8.5 23.5 20 12" stroke="var(--leaf-vein,#fff)" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.3-.3-.3-.6-.5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
    tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m9 13 8-6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    box: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.1A8 8 0 1 1 20 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 11h7M8.5 14h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4M11 8v6M8 11h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  /* ---------------- Ortak düzen ---------------- */
  function renderHeader(page) {
    var el = $('#site-header');
    if (!el) return;
    var counts = countBy('cat');
    var mega = CATS.map(function (c) {
      var cover = productById(c.cover) || PRODUCTS.filter(function (p) { return p.cat === c.id; })[0];
      return '<a href="urunler.html?kategori=' + c.id + '">' +
        '<span class="mega-thumb">' + (cover ? '<img src="' + esc(cover.img) + '" alt="" loading="lazy">' : '') + '</span>' +
        '<span><strong>' + esc(c.name) + '</strong><small>' + (counts[c.id] || 0) + ' ürün</small></span></a>';
    }).join('') +
      '<a class="mega-all link-arrow" href="urunler.html"><span>Tüm ürünleri görüntüle · ' + PRODUCTS.length + ' ürün</span>' + ICON.arrow + '</a>';

    var cur = function (k) { return (k === page || (page === 'product' && k === 'products')) ? ' aria-current="page"' : ''; };
    var nav =
      '<a href="index.html"' + cur('home') + '>Ana Sayfa</a>' +
      '<div class="nav-drop" id="nav-drop"><button type="button" aria-expanded="false" aria-controls="mega">Kategoriler' + ICON.chev + '</button>' +
        '<div class="mega" id="mega">' + mega + '</div></div>' +
      '<a href="urunler.html"' + cur('products') + '>Ürünler</a>' +
      '<a href="sertifikalar.html"' + cur('certs') + '>Sertifikalar</a>' +
      '<a href="index.html#hakkinda">Hakkımızda</a>' +
      '<a href="index.html#iletisim">İletişim</a>';

    var cta = CFG.whatsapp
      ? '<a class="btn btn-sm btn-primary header-cta" href="' + esc(waLink(WA_GENERAL)) + '" target="_blank" rel="noopener" aria-label="WhatsApp ile bilgi al">' + ICON.wa + '<span>Bilgi Al</span></a>'
      : '<a class="btn btn-sm btn-primary header-cta" href="index.html#iletisim"><span>Bize Ulaşın</span></a>';

    el.className = 'site-header';
    el.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand brand-logo" href="index.html" aria-label="' + esc(CFG.siteName) + ' ana sayfa">' +
          '<img class="logo-mark" src="assets/img/logo-mark.png" alt="" width="44" height="43">' +
          '<span class="brand-text"><img class="logo-word" src="assets/img/logo-word.png" alt="Greenleaf" width="127" height="24"><small>' + esc(CFG.tagline || '') + '</small></span>' +
        '</a>' +
        '<nav class="main-nav" id="main-nav" aria-label="Ana menü">' + nav + '</nav>' +
        '<div class="header-actions">' +
          '<button class="icon-btn search-btn" type="button" aria-label="Ürün ara">' + ICON.search + '</button>' +
          cta +
          '<button class="icon-btn menu-btn" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="main-nav">' + ICON.menu + '</button>' +
        '</div>' +
      '</div>';

    // Mobil menü
    var btn = $('.menu-btn', el);
    function closeNav() {
      el.classList.remove('nav-open');
      document.body.style.overflow = '';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Menüyü aç');
      btn.innerHTML = ICON.menu;
    }
    btn.addEventListener('click', function () {
      var open = el.classList.toggle('nav-open');
      document.body.style.overflow = open ? 'hidden' : '';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      btn.innerHTML = open ? ICON.close : ICON.menu;
    });
    $$('#main-nav a', el).forEach(function (a) { a.addEventListener('click', closeNav); });

    // Kategoriler menüsü (masaüstünde üzerine gelince, dokunmatikte tıklayınca)
    var drop = $('#nav-drop', el), dropBtn = $('button', drop), hideT;
    function setDrop(open) { drop.classList.toggle('open', open); dropBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    dropBtn.addEventListener('click', function () { setDrop(!drop.classList.contains('open')); });
    var hoverable = window.matchMedia && window.matchMedia('(hover: hover) and (min-width: 961px)');
    drop.addEventListener('mouseenter', function () { if (hoverable && hoverable.matches) { clearTimeout(hideT); setDrop(true); } });
    drop.addEventListener('mouseleave', function () { if (hoverable && hoverable.matches) hideT = setTimeout(function () { setDrop(false); }, 160); });
    document.addEventListener('click', function (e) { if (!drop.contains(e.target) && !(hoverable && !hoverable.matches)) setDrop(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setDrop(false); closeSearch(); } });

    // Arama katmanı
    var ov = document.createElement('div');
    ov.className = 'search-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-label', 'Ürün ara');
    ov.innerHTML =
      '<div class="search-box">' +
        '<form action="urunler.html" role="search">' + ICON.search +
          '<input type="search" name="q" placeholder="Ürün, marka veya içerik ara…" aria-label="Ürün ara" autocomplete="off">' +
          '<button class="btn btn-primary" type="submit">Ara</button>' +
        '</form>' +
        '<div class="search-suggest"><span>Popüler:</span>' +
          ['SEALUXE', 'CARICH', 'iLiFE', 'Nilrich'].map(function (b) { return '<a class="tag" href="urunler.html?marka=' + encodeURIComponent(b) + '">' + b + '</a>'; }).join('') +
          '<a class="tag" href="urunler.html?q=şampuan">Şampuan</a><a class="tag" href="urunler.html?q=krem">Krem</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    function openSearch() { ov.classList.add('open'); setTimeout(function () { $('input', ov).focus(); }, 50); }
    function closeSearch() { ov.classList.remove('open'); }
    $('.search-btn', el).addEventListener('click', openSearch);
    ov.addEventListener('click', function (e) { if (e.target === ov) closeSearch(); });
  }

  function contactItems() {
    var items = [];
    if (CFG.whatsapp) items.push({ icon: ICON.wa, label: 'WhatsApp', value: CFG.phoneDisplay || ('+' + CFG.whatsapp), href: waLink(WA_GENERAL), ext: true });
    if (CFG.phoneDisplay) items.push({ icon: ICON.phone, label: 'Telefon', value: CFG.phoneDisplay, href: 'tel:' + CFG.phoneDisplay.replace(/[^\d+]/g, '') });
    if (CFG.email) items.push({ icon: ICON.mail, label: 'E-posta', value: CFG.email, href: 'mailto:' + CFG.email });
    if (CFG.instagram) items.push({ icon: ICON.ig, label: 'Instagram', value: CFG.instagram.replace(/^https?:\/\/(www\.)?/, ''), href: CFG.instagram, ext: true });
    if (CFG.telegram) items.push({ icon: ICON.tg, label: 'Telegram', value: CFG.telegram.replace(/^https?:\/\/(www\.)?/, ''), href: CFG.telegram, ext: true });
    if (CFG.address) items.push({ icon: ICON.pin, label: 'Adres', value: CFG.address });
    if (CFG.workingHours) items.push({ icon: ICON.clock, label: 'Çalışma saatleri', value: CFG.workingHours });
    return items;
  }

  function renderFooter() {
    var el = $('#site-footer');
    if (!el) return;
    var contacts = contactItems().filter(function (c) { return c.href; }).map(function (c) {
      return '<li><a href="' + esc(c.href) + '"' + (c.ext ? ' target="_blank" rel="noopener"' : '') + '>' + c.icon + '<span>' + esc(c.value) + '</span></a></li>';
    }).join('');
    var cats = CATS.map(function (c) { return '<li><a href="urunler.html?kategori=' + c.id + '">' + esc(c.name) + '</a></li>'; }).join('');
    var year = new Date().getFullYear();

    el.className = 'site-footer';
    el.innerHTML =
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<a class="brand brand-light brand-logo" href="index.html" aria-label="' + esc(CFG.siteName) + ' ana sayfa">' +
          '<img class="logo-mark" src="assets/img/logo-mark.png" alt="" width="44" height="43">' +
          '<span class="brand-text"><img class="logo-word" src="assets/img/logo-word.png" alt="Greenleaf" width="127" height="24"><small>' + esc(CFG.sellerName || '') + '</small></span></a>' +
          '<p>Greenleaf ürünlerinin içerikleri, stok durumu ve üreticinin uluslararası kalite belgeleri tek yerde. Bu site bir katalogdur; online satış yapılmaz.</p>' +
        '</div>' +
        '<div><h3>Kategoriler</h3><ul>' + cats + '</ul></div>' +
        '<div><h3>Site</h3><ul>' +
          '<li><a href="urunler.html">Tüm ürünler</a></li>' +
          '<li><a href="sertifikalar.html">Sertifikalar</a></li>' +
          '<li><a href="index.html#hakkinda">Greenleaf hakkında</a></li>' +
          '<li><a href="index.html#sss">Sıkça sorulan sorular</a></li>' +
        '</ul></div>' +
        '<div><h3>İletişim</h3>' + (contacts ? '<ul class="footer-contacts">' + contacts + '</ul>' : '<p class="muted-light">İletişim bilgileri yakında eklenecek.</p>') + '</div>' +
      '</div>' +
      '<div class="container footer-bottom">' +
        '<p class="disclaimer">Bu site, ' + esc(CFG.sellerName || 'bağımsız bir distribütör') + ' tarafından hazırlanmış bir ürün kataloğudur ve Suzhou Greenleaf Daily Commodity Co., Ltd.\'nin resmi web sitesi değildir. Ürün görselleri ve bilgileri üreticinin yayımladığı kaynaklardan alınmıştır; marka ve logolar sahiplerine aittir.</p>' +
        '<p class="copy">© ' + year + ' ' + esc(CFG.siteName) + ' · <a href="admin.html" rel="nofollow">Yönetici</a></p>' +
      '</div>';

    if (CFG.whatsapp && !$('.wa-float')) {
      var fab = document.createElement('a');
      fab.className = 'wa-float';
      fab.href = waLink(WA_GENERAL);
      fab.target = '_blank';
      fab.rel = 'noopener';
      fab.setAttribute('aria-label', 'WhatsApp ile yazın');
      fab.innerHTML = ICON.wa;
      document.body.appendChild(fab);
    }
  }

  /* ---------------- Bileşenler ---------------- */
  function imgTag(p, cls) {
    return '<img class="' + (cls || '') + '" src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-fallback="' + esc(p.brand) + '">';
  }
  // Görsel yüklenemezse marka adıyla yer tutucu göster
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset && t.dataset.fallback !== undefined && !t.dataset.failed) {
      t.dataset.failed = '1';
      var ph = document.createElement('div');
      ph.className = 'img-fallback';
      ph.innerHTML = '<span class="brand-mark">' + ICON.leaf + '</span><span>' + esc(t.dataset.fallback) + '</span>';
      t.replaceWith(ph);
    }
  }, true);

  function stockBadge(id, large) {
    return inStock(id)
      ? '<span class="stock stock-in' + (large ? ' stock-lg' : '') + '"><i></i>Stokta var</span>'
      : '<span class="stock stock-out' + (large ? ' stock-lg' : '') + '"><i></i>Şu an stokta yok</span>';
  }

  function productCard(p) {
    var ok = inStock(p.id);
    return '<article class="card' + (ok ? '' : ' is-out') + '">' +
      '<a class="card-link" href="urun.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(p.name) + '">' +
        '<div class="card-media">' + imgTag(p) +
          (ok ? '' : '<span class="card-out">Stokta yok</span>') +
          '<span class="card-cta">İncele' + ICON.arrow + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<span class="card-brand">' + esc(p.brand) + '</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<div class="card-foot">' + (p.size ? '<span class="size">' + esc(p.size) + '</span>' : '<span></span>') + (ok ? '<span class="stock stock-in"><i></i>Stokta</span>' : '') + '</div>' +
        '</div>' +
      '</a>' +
    '</article>';
  }

  function certStatus(c) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var valid = new Date(c.validUntil) >= today;
    return valid
      ? '<span class="cert-status ok">' + ICON.shield + 'Geçerli · son tarih ' + fmtDate(c.validUntil) + '</span>'
      : '<span class="cert-status expired">Süresi doldu · ' + fmtDate(c.validUntil) + '</span>';
  }

  // Görünür olunca yumuşak giriş animasyonu
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- Lightbox ---------------- */
  function openLightbox(src, caption) {
    var dlg = $('#lightbox');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'lightbox';
      dlg.className = 'lightbox';
      dlg.innerHTML = '<button class="icon-btn lightbox-close" type="button" aria-label="Kapat">' + ICON.close + '</button><figure><img alt=""><figcaption></figcaption></figure>';
      document.body.appendChild(dlg);
      $('.lightbox-close', dlg).addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    }
    $('img', dlg).src = src;
    $('img', dlg).alt = caption || '';
    $('figcaption', dlg).textContent = caption || '';
    if (dlg.showModal) dlg.showModal(); else window.open(src, '_blank');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-lightbox]');
    if (t) { e.preventDefault(); openLightbox(t.getAttribute('data-lightbox'), t.getAttribute('data-caption')); }
  });

  /* ---------------- Sayfalar ---------------- */
  var pages = {};

  // Ana sayfada gösterilen markalar (ürün sayısı otomatik hesaplanır)
  var BRANDS = [
    ['SEALUXE', 'Premium cilt bakımı ve makyaj'],
    ['CARICH', 'Ağız, saç ve vücut bakımı'],
    ['iLiFE', 'Ev temizliği ve hijyen'],
    ['Nilrich', 'Sağlıklı yaşam ve içecekler'],
    ['Greenleaf', 'Günlük bakım ürünleri'],
    ['PINK POINT', 'Renkli makyaj'],
    ['YIBEILE', 'Anne ve çocuk bakımı'],
    ['Moon Flore', 'Lüks bakım ve makyaj']
  ];

  pages.home = function () {
    var catCount = countBy('cat');
    var brandCount = countBy('brand');

    ['product-count', 'stat-products'].forEach(function (id) { var e = $('#' + id); if (e) e.textContent = PRODUCTS.length; });
    var sc = $('#stat-cats'); if (sc) sc.textContent = CATS.length;

    // Hero görsel kompozisyonu
    var hc = $('#hero-collage');
    if (hc) {
      var picks = ['sealuxe-bose-krem', 'altin-ruzgar-ve-yesim-ciyi-eau-de-parfum', 'sealuxe-kolajen-serum', 'nilrich-kolajen-icecek'];
      hc.innerHTML = '<div class="ring"></div>' + picks.map(function (id, i) {
        var p = productById(id);
        return p ? '<a class="float-card f' + (i + 1) + '" href="urun.html?id=' + p.id + '">' + imgTag(p).replace('loading="lazy"', 'loading="eager"' + (i === 0 ? ' fetchpriority="high"' : '')) + '<span>' + esc(p.brand) + '</span></a>' : '';
      }).join('') +
        '<div class="hero-badge">' + ICON.shield + '<div><strong>Üretici belgeli</strong><small>ISO 9001 · ISO 22716 · Helal</small></div></div>';
    }

    // Sertifika şeridi
    var cs = $('#cert-strip');
    if (cs) {
      cs.innerHTML = CERTS.map(function (c) {
        return '<a class="cert-pill" href="sertifikalar.html#' + c.id + '">' +
          '<span class="cert-ico">' + ICON.shield + '</span>' +
          '<span><strong>' + esc(c.code) + '</strong><small>' + esc(c.title) + '</small></span>' +
        '</a>';
      }).join('');
    }

    // Kategori kartları
    var cg = $('#category-grid');
    if (cg) {
      cg.innerHTML = CATS.map(function (c, i) {
        var cover = productById(c.cover) || PRODUCTS.filter(function (p) { return p.cat === c.id; })[0];
        return '<a class="cat-card reveal" style="transition-delay:' + (i % 4) * 60 + 'ms" href="urunler.html?kategori=' + c.id + '">' +
          '<div class="cat-media">' + (cover ? imgTag(cover).replace(/alt="[^"]*"/, 'alt=""') : '') + '</div>' +
          '<div class="cat-info"><div><h3>' + esc(c.name) + '</h3><span class="cat-count">' + (catCount[c.id] || 0) + ' ürün</span></div><span class="cat-arrow">' + ICON.arrow + '</span></div>' +
        '</a>';
      }).join('');
    }

    // Markalar
    var bg = $('#brand-grid');
    if (bg) {
      bg.innerHTML = BRANDS.filter(function (b) { return brandCount[b[0]]; }).map(function (b) {
        var items = PRODUCTS.filter(function (p) { return p.brand === b[0]; });
        var pick = items.filter(function (p) { return p.featured; })[0] || items[0];
        return '<a class="brand-tile" href="urunler.html?marka=' + encodeURIComponent(b[0]) + '"><strong>' + esc(b[0]) + '</strong><span>' + esc(b[1]) + '</span><em>' + brandCount[b[0]] + ' ürün →</em>' +
          (pick ? '<span class="brand-img"><img src="' + esc(pick.img) + '" alt="" loading="lazy"></span>' : '') + '</a>';
      }).join('');
    }

    // Öne çıkan ürünler
    var fg = $('#featured-grid');
    if (fg) fg.innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 8).map(productCard).join('');

    // Nasıl çalışır — butonlar
    var ha = $('#how-actions');
    if (ha) {
      ha.innerHTML = (CFG.whatsapp ? '<a class="btn btn-wa btn-lg" href="' + esc(waLink(WA_GENERAL)) + '" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp\'tan yazın</a>' : '') +
        '<a class="btn btn-outline-light btn-lg" href="urunler.html">Ürünlere göz atın</a>';
    }

    // Sertifika önizleme
    var cp = $('#cert-preview');
    if (cp) {
      cp.innerHTML = CERTS.map(function (c) {
        return '<a class="cert-mini" href="sertifikalar.html#' + c.id + '">' +
          '<span class="cert-mini-img"><img src="' + esc(c.img) + '" alt="' + esc(c.code + ' belgesi') + '" loading="lazy"></span>' +
          '<span class="cert-mini-body"><strong>' + esc(c.code) + '</strong><small>' + esc(c.body.replace(/ \(.*\)$/, '')) + '</small>' + certStatus(c) + '</span>' +
        '</a>';
      }).join('');
    }

    // İletişim
    var cc = $('#contact-cards');
    if (cc) {
      var items = contactItems();
      cc.innerHTML = items.length
        ? items.map(function (c) {
            var inner = '<span class="contact-ico">' + c.icon + '</span><span><small>' + esc(c.label) + '</small><strong>' + esc(c.value) + '</strong></span>';
            return c.href
              ? '<a class="contact-card" href="' + esc(c.href) + '"' + (c.ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>'
              : '<div class="contact-card">' + inner + '</div>';
          }).join('')
        : '<p class="muted">İletişim bilgileri yakında eklenecek.</p>';
    }
  };

  pages.products = function () {
    var grid = $('#product-grid');
    var catList = $('#cat-list');
    var brandList = $('#brand-list');
    var search = $('#q');
    var sortSel = $('#sort');
    var onlyStock = $('#only-stock');
    var count = $('#result-count');
    var active = $('#active-filters');
    var upd = $('#stock-updated');
    var meta = $('#page-meta');
    var title = $('#page-title');

    var catCount = countBy('cat');
    var brandCount = countBy('brand');
    var brands = Object.keys(brandCount).sort(function (a, b) { return brandCount[b] - brandCount[a] || a.localeCompare(b, 'tr'); });

    var state = {
      cat: param('kategori') || '',
      brand: param('marka') || '',
      q: param('q') || '',
      stock: param('stok') === '1',
      sort: param('sirala') || ''
    };
    if (state.cat && !catById(state.cat)) state.cat = '';
    if (state.brand && !brandCount[state.brand]) state.brand = '';
    if (['', 'az', 'brand'].indexOf(state.sort) < 0) state.sort = '';

    search.value = state.q;
    sortSel.value = state.sort;
    onlyStock.checked = state.stock;
    if (meta) meta.innerHTML = '<b>' + PRODUCTS.length + '</b> ürün · <b>' + CATS.length + '</b> kategori · <b>' + brands.length + '</b> marka';
    if (upd && STOCK.updated) upd.textContent = 'Stok güncellemesi: ' + fmtDate(STOCK.updated, true);

    // Mobil filtre paneli
    var panel = $('#filters'), backdrop = $('#filters-backdrop');
    function setPanel(open) {
      panel.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }
    $('#filters-open').addEventListener('click', function () { setPanel(true); });
    $('#filters-close').addEventListener('click', function () { setPanel(false); });
    $('#filters-apply').addEventListener('click', function () { setPanel(false); grid.scrollIntoView({ block: 'start' }); });
    backdrop.addEventListener('click', function () { setPanel(false); });

    var BRAND_SHOW = 10, brandsExpanded = false;
    function renderFilters() {
      catList.innerHTML = [{ id: '', name: 'Tüm kategoriler' }].concat(CATS).map(function (c) {
        var n = c.id ? (catCount[c.id] || 0) : PRODUCTS.length;
        return '<li><button type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(c.name) + '<span>' + n + '</span></button></li>';
      }).join('');
      var shown = brandsExpanded ? brands : brands.slice(0, BRAND_SHOW);
      if (state.brand && shown.indexOf(state.brand) < 0) shown = shown.concat([state.brand]);
      brandList.innerHTML = [''].concat(shown).map(function (b) {
        return '<li><button type="button" data-brand="' + esc(b) + '" aria-pressed="' + (state.brand === b) + '">' + (b ? esc(b) : 'Tüm markalar') + '<span>' + (b ? brandCount[b] : PRODUCTS.length) + '</span></button></li>';
      }).join('') + (brands.length > BRAND_SHOW
        ? '<li><button type="button" class="more-btn" data-more="1">' + (brandsExpanded ? 'Daha az göster' : 'Tüm markaları göster (' + brands.length + ')') + '</button></li>' : '');
    }

    function syncUrl() {
      var sp = new URLSearchParams();
      if (state.cat) sp.set('kategori', state.cat);
      if (state.brand) sp.set('marka', state.brand);
      if (state.q) sp.set('q', state.q);
      if (state.stock) sp.set('stok', '1');
      if (state.sort) sp.set('sirala', state.sort);
      var qs = sp.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }

    function renderActive() {
      var chips = [];
      var cat = catById(state.cat);
      if (cat) chips.push(['cat', cat.name]);
      if (state.brand) chips.push(['brand', state.brand]);
      if (state.q) chips.push(['q', '"' + state.q + '"']);
      if (state.stock) chips.push(['stock', 'Stoktakiler']);
      active.innerHTML = chips.length
        ? chips.map(function (c) { return '<button type="button" class="af-chip" data-clear="' + c[0] + '">' + esc(c[1]) + '<i aria-hidden="true">×</i></button>'; }).join('') +
          (chips.length > 1 ? '<button type="button" class="af-clear" data-clear="all">Tümünü temizle</button>' : '')
        : '';
    }

    // Sayfalama: ilk PAGE ürün, sonra "Daha fazla göster"
    var PAGE = 24, results = [], shown = 0;
    var more = $('#load-more'), moreBtn = $('#load-more-btn'), prog = $('#load-progress');
    function updateMore() {
      var left = results.length - shown;
      more.hidden = left <= 0;
      if (prog) prog.style.width = (results.length ? Math.round(shown / results.length * 100) : 0) + '%';
      if (left > 0) moreBtn.textContent = 'Daha fazla göster · ' + shown + ' / ' + results.length;
    }
    moreBtn.addEventListener('click', function () {
      var next = results.slice(shown, shown + PAGE);
      grid.insertAdjacentHTML('beforeend', next.map(productCard).join(''));
      shown += next.length;
      updateMore();
    });

    function render() {
      var q = lower(state.q.trim());
      var words = q ? q.split(/\s+/) : [];
      var list = PRODUCTS.filter(function (p) {
        if (state.cat && p.cat !== state.cat) return false;
        if (state.brand && p.brand !== state.brand) return false;
        if (state.stock && !inStock(p.id)) return false;
        if (words.length) {
          var c = catById(p.cat);
          var hay = lower([p.name, p.brand, p.desc, p.ingredients, c ? c.name : ''].join(' '));
          return words.every(function (w) { return hay.indexOf(w) >= 0; });
        }
        return true;
      });
      if (state.sort === 'az') list.sort(function (a, b) { return a.name.localeCompare(b.name, 'tr'); });
      else if (state.sort === 'brand') list.sort(function (a, b) { return a.brand.localeCompare(b.brand, 'tr') || a.name.localeCompare(b.name, 'tr'); });
      // stoktakiler önce (sıralama kararlı)
      list.sort(function (a, b) { return (inStock(b.id) ? 1 : 0) - (inStock(a.id) ? 1 : 0); });

      results = list;
      shown = Math.min(PAGE, list.length);
      count.innerHTML = '<b>' + list.length + '</b> ürün bulundu';
      grid.innerHTML = list.length
        ? list.slice(0, shown).map(productCard).join('')
        : '<div class="empty"><h3>Sonuç bulunamadı</h3><p>Farklı bir arama yapmayı veya filtreleri temizlemeyi deneyin. Aradığınız ürünü bize de sorabilirsiniz.</p><button type="button" class="btn btn-ghost" data-clear="all">Filtreleri temizle</button></div>';
      updateMore();
      renderActive();

      var cat = catById(state.cat);
      if (title) title.innerHTML = cat ? esc(cat.name) : (state.brand ? esc(state.brand) : 'Tüm <em>ürünler</em>');
      document.title = (cat ? cat.name : (state.brand || 'Ürünler')) + ' — ' + CFG.siteName;
      $('#filters-apply').textContent = list.length + ' ürünü göster';
    }

    function update() { renderFilters(); render(); syncUrl(); }

    catList.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-cat]');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      update();
    });
    brandList.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-more')) { brandsExpanded = !brandsExpanded; renderFilters(); return; }
      state.brand = b.getAttribute('data-brand');
      update();
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-clear]');
      if (!b) return;
      var k = b.getAttribute('data-clear');
      if (k === 'cat' || k === 'all') state.cat = '';
      if (k === 'brand' || k === 'all') state.brand = '';
      if (k === 'q' || k === 'all') { state.q = ''; search.value = ''; }
      if (k === 'stock' || k === 'all') { state.stock = false; onlyStock.checked = false; }
      update();
    });
    var t;
    search.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { state.q = search.value; render(); syncUrl(); }, 160);
    });
    sortSel.addEventListener('change', function () { state.sort = sortSel.value; render(); syncUrl(); });
    onlyStock.addEventListener('change', function () { state.stock = onlyStock.checked; render(); syncUrl(); });

    renderFilters();
    render();
  };

  pages.product = function () {
    var root = $('#product-root');
    var p = productById(param('id'));
    if (!p) {
      root.innerHTML = '<div class="container section"><div class="empty"><h1>Ürün bulunamadı</h1><p>Aradığınız ürün katalogda yer almıyor olabilir.</p><a class="btn btn-primary" href="urunler.html">Tüm ürünlere dön</a></div></div>';
      return;
    }
    var cat = catById(p.cat);
    document.title = p.name + ' — ' + CFG.siteName;
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', p.desc.slice(0, 155));

    var ask = waLink('Merhaba, "' + p.name + '" ürünü hakkında bilgi almak istiyorum. Stokta var mı?');
    var cta = ask
      ? '<a class="btn btn-wa btn-lg" href="' + esc(ask) + '" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp ile Bilgi Al</a>'
      : '<a class="btn btn-primary btn-lg" href="index.html#iletisim">Bilgi almak için bize ulaşın</a>';

    function section(title, body, cls) {
      return body ? '<section class="pd-section' + (cls ? ' ' + cls : '') + '"><h2>' + title + '</h2>' + body + '</section>' : '';
    }
    var features = p.features && p.features.length
      ? '<ul class="check-list">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '';

    var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; });
    // önce aynı markadan, sonra aynı kategoriden
    related = related.filter(function (x) { return x.brand === p.brand; }).concat(related.filter(function (x) { return x.brand !== p.brand; })).slice(0, 4);

    // Ayrıntılı bilgi (içerik/kullanım) yoksa yönlendirme notu göster
    var hasDetails = p.ingredients || p.usage || p.nutrition || p.storage || p.warnings;
    var askDetails = waLink('Merhaba, "' + p.name + '" ürününün içeriği ve kullanımı hakkında bilgi almak istiyorum.');
    var detailsNote = hasDetails ? '' : section('Ayrıntılı bilgi',
      '<p>Bu ürünün içerik, kullanım ve saklama bilgilerini ürün kutusundan sizinle paylaşabiliriz. ' +
      (askDetails
        ? '<a href="' + esc(askDetails) + '" target="_blank" rel="noopener">Bize WhatsApp\'tan yazın</a>.'
        : '<a href="index.html#iletisim">Bize ulaşın</a>.') + '</p>');

    root.innerHTML =
      '<div class="container">' +
        '<nav class="breadcrumb" aria-label="Sayfa yolu"><a href="index.html">Ana Sayfa</a><span>/</span><a href="urunler.html">Ürünler</a>' +
          (cat ? '<span>/</span><a href="urunler.html?kategori=' + cat.id + '">' + esc(cat.name) + '</a>' : '') + '</nav>' +
        '<div class="pd-grid">' +
          '<div class="pd-media"><div class="pd-media-inner">' + imgTag(p).replace('loading="lazy"', 'loading="eager"') + '</div></div>' +
          '<div class="pd-info">' +
            '<div class="card-meta"><a class="brand-chip" href="urunler.html?marka=' + encodeURIComponent(p.brand) + '">' + esc(p.brand) + '</a>' + (cat ? '<span class="card-cat">· ' + esc(cat.name) + '</span>' : '') + '</div>' +
            '<h1>' + esc(p.name) + '</h1>' +
            '<div class="pd-row">' + (p.size ? '<span class="size size-lg">' + esc(p.size) + '</span>' : '') + stockBadge(p.id, true) + '</div>' +
            '<p class="pd-desc">' + esc(p.desc) + '</p>' +
            features +
            (p.note ? '<p class="pd-note">' + esc(p.note) + '</p>' : '') +
            '<div class="pd-cta">' + cta + '</div>' +
            '<p class="pd-cta-note">Bu site bir katalogdur; online satış yapılmaz. Fiyat ve teslimat bilgisini WhatsApp\'tan hemen paylaşalım.</p>' +
            '<ul class="pd-trust">' +
              '<li>' + ICON.shield + '<span><strong>Üretici belgeli</strong>ISO 9001 · ISO 22716 · Helal</span></li>' +
              '<li>' + ICON.box + '<span><strong>Orijinal ürün</strong>Greenleaf üretim tesisinden</span></li>' +
              '<li>' + ICON.chat + '<span><strong>Hızlı yanıt</strong>WhatsApp\'tan kişisel destek</span></li>' +
            '</ul>' +
            '<a class="pd-cert" href="sertifikalar.html">' +
              '<span class="cert-ico">' + ICON.shield + '</span>' +
              '<span><strong>Üretici kalite belgeleri</strong><small>' + CERTS.map(function (c) { return esc(c.code.replace(/:\d+$/, '')); }).join(' · ') + '</small></span>' +
              ICON.arrow +
            '</a>' +
          '</div>' +
        '</div>' +
        '<div class="pd-details">' +
          section('İçindekiler', p.ingredients ? '<p>' + esc(p.ingredients) + '</p>' : '') +
          section('Kullanım', p.usage ? '<p>' + esc(p.usage) + '</p>' : '') +
          section('Besin değerleri', p.nutrition ? '<p>' + esc(p.nutrition) + '</p>' : '') +
          section('Saklama', p.storage ? '<p>' + esc(p.storage) + '</p>' : '') +
          section('Uyarılar', p.warnings ? '<p>' + esc(p.warnings) + '</p>' : '', 'pd-warn') +
          detailsNote +
        '</div>' +
        (p.source ? '<p class="pd-source">Bilgi kaynağı: <a href="' + esc(p.source) + '" target="_blank" rel="noopener">üreticinin ürün kataloğu ' + ICON.ext + '</a></p>' : '') +
      '</div>' +
      (related.length
        ? '<section class="section section-alt"><div class="container"><div class="section-head"><div><span class="eyebrow">Benzer ürünler</span><h2>Bunlar da <em>ilginizi</em> çekebilir</h2></div><a class="link-arrow" href="urunler.html?kategori=' + p.cat + '">Tümünü gör ' + ICON.arrow + '</a></div><div class="product-grid">' + related.map(productCard).join('') + '</div></div></section>'
        : '') +
      (ask ? '<div class="pd-sticky"><a class="btn btn-wa" href="' + esc(ask) + '" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp ile Bilgi Al</a></div>' : '');

    // Mobil alt çubuk: asıl WhatsApp düğmesi ekrandayken gizle (aynı düğme iki kez görünmesin)
    var sticky = $('.pd-sticky', root), mainCta = $('.pd-cta', root);
    if (sticky && mainCta && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        sticky.classList.toggle('is-hidden', entries[0].isIntersecting);
      }).observe(mainCta);
    }
  };

  pages.certs = function () {
    var list = $('#cert-list');
    list.innerHTML = CERTS.map(function (c) {
      function row(k, v) { return v ? '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>' : ''; }
      return '<article class="cert-card reveal" id="' + c.id + '">' +
        '<button type="button" class="cert-image" data-lightbox="' + esc(c.img) + '" data-caption="' + esc(c.code + ' — ' + c.holder) + '" aria-label="' + esc(c.code) + ' belgesini büyüt">' +
          '<img src="' + esc(c.img) + '" alt="' + esc(c.code + ' sertifikası') + '" loading="lazy">' +
          '<span class="zoom-hint">' + ICON.zoom + 'Büyüt</span>' +
        '</button>' +
        '<div class="cert-body">' +
          certStatus(c) +
          '<h2>' + esc(c.code) + '</h2>' +
          '<p class="cert-title">' + esc(c.title) + '</p>' +
          '<dl class="cert-dl">' +
            row('Belge sahibi', esc(c.holder)) +
            row('Belge no', '<code>' + esc(c.number) + '</code>') +
            row('Belgelendiren kuruluş', esc(c.body)) +
            row('Akreditasyon', esc(c.accreditation)) +
            row('İlk belgelendirme', fmtDate(c.firstCertified, true)) +
            row('Düzenlenme tarihi', fmtDate(c.issued, true)) +
            row('Son geçerlilik tarihi', fmtDate(c.validUntil, true)) +
            row('Kapsam', esc(c.scope)) +
            row('Doğrulama', esc(c.verify)) +
          '</dl>' +
          '<div class="cert-actions">' +
            '<button type="button" class="btn btn-primary" data-lightbox="' + esc(c.img) + '" data-caption="' + esc(c.code + ' — ' + c.holder) + '">' + ICON.zoom + 'Belgeyi görüntüle</button>' +
            '<a class="btn btn-ghost" href="' + esc(c.pdf) + '" target="_blank" rel="noopener">' + ICON.ext + 'Orijinal PDF</a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    var arch = $('#cert-archive');
    if (arch) arch.href = window.GL_CERT_ARCHIVE;

    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.classList.add('in'); target.scrollIntoView({ block: 'start' }); target.classList.add('flash'); }, 60);
    }
  };

  /* ---------------- Başlat ---------------- */
  function init() {
    var page = document.body.getAttribute('data-page');
    $$('[data-cfg]').forEach(function (el) {
      var v = CFG[el.getAttribute('data-cfg')];
      if (v) el.textContent = v;
    });
    renderHeader(page);
    renderFooter();
    loadStock().then(function () {
      if (pages[page]) pages[page]();
      initReveal();
      document.body.classList.add('ready');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.GL = { inStock: inStock, productById: productById, esc: esc, fmtDate: fmtDate, ICON: ICON };
})();
