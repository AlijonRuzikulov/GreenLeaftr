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
    return String(s || '').toLocaleLowerCase('tr-TR').replace(/\u0307/g, '').replace(/[ışçğöüâîû]/g, function (c) { return FOLD[c]; });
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
  function waLink(text) {
    if (!CFG.whatsapp) return '';
    return 'https://wa.me/' + encodeURIComponent(CFG.whatsapp) + (text ? '?text=' + encodeURIComponent(text) : '');
  }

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
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.3-.3-.3-.6-.5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
    tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m9 13 8-6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4M11 8v6M8 11h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  /* ---------------- Ortak düzen ---------------- */
  function renderHeader(page) {
    var el = $('#site-header');
    if (!el) return;
    var links = [
      ['index.html', 'Ana Sayfa', 'home'],
      ['urunler.html', 'Ürünler', 'products'],
      ['sertifikalar.html', 'Sertifikalar', 'certs'],
      ['index.html#hakkinda', 'Greenleaf Hakkında', 'about'],
      ['index.html#iletisim', 'İletişim', 'contact']
    ];
    var nav = links.map(function (l) {
      var active = (l[2] === page || (page === 'product' && l[2] === 'products'));
      return '<a href="' + l[0] + '"' + (active ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
    }).join('');
    var cta = CFG.whatsapp
      ? '<a class="btn btn-sm btn-primary header-cta has-icon" href="' + esc(waLink('Merhaba, Greenleaf ürünleri hakkında bilgi almak istiyorum.')) + '" target="_blank" rel="noopener">' + ICON.wa + '<span>Bilgi Al</span></a>'
      : '<a class="btn btn-sm btn-primary header-cta" href="index.html#iletisim"><span>Bize Ulaşın</span></a>';

    el.className = 'site-header';
    el.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand brand-logo" href="index.html" aria-label="' + esc(CFG.siteName) + ' ana sayfa">' +
          '<img class="logo-mark" src="assets/img/logo-mark.png" alt="" width="44" height="43">' +
          '<span class="brand-text"><img class="logo-word" src="assets/img/logo-word.png" alt="Greenleaf" width="127" height="24"><small>' + esc(CFG.tagline || '') + '</small></span>' +
        '</a>' +
        '<nav class="main-nav" id="main-nav" aria-label="Ana menü">' + nav + '</nav>' +
        cta +
        '<button class="icon-btn menu-btn" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="main-nav">' + ICON.menu + '</button>' +
      '</div>';

    var btn = $('.menu-btn', el);
    btn.addEventListener('click', function () {
      var open = el.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      btn.innerHTML = open ? ICON.close : ICON.menu;
    });
    $$('#main-nav a', el).forEach(function (a) {
      a.addEventListener('click', function () {
        el.classList.remove('nav-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = ICON.menu;
      });
    });
  }

  function contactItems() {
    var items = [];
    if (CFG.whatsapp) items.push({ icon: ICON.wa, label: 'WhatsApp', value: CFG.phoneDisplay || ('+' + CFG.whatsapp), href: waLink('Merhaba, Greenleaf ürünleri hakkında bilgi almak istiyorum.'), ext: true });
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
          '<p>Greenleaf ürünlerinin içerikleri, kullanım bilgileri ve üreticinin uluslararası kalite belgeleri tek yerde. Bu site bir katalogdur; online satış yapılmaz.</p>' +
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
    var cat = catById(p.cat);
    return '<article class="card' + (inStock(p.id) ? '' : ' is-out') + '">' +
      '<a class="card-link" href="urun.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(p.name) + '">' +
        '<div class="card-media">' + imgTag(p) + '</div>' +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="brand-chip">' + esc(p.brand) + '</span>' + (cat ? '<span class="card-cat">' + esc(cat.name) + '</span>' : '') + '</div>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<div class="card-foot">' + (p.size ? '<span class="size">' + esc(p.size) + '</span>' : '<span></span>') + stockBadge(p.id) + '</div>' +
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

  pages.home = function () {
    // Kategori kartları
    var cg = $('#category-grid');
    if (cg) {
      cg.innerHTML = CATS.map(function (c) {
        var items = PRODUCTS.filter(function (p) { return p.cat === c.id; });
        var thumbs = items.slice(0, 3).map(function (p) { return '<span class="cat-thumb">' + imgTag(p) + '</span>'; }).join('');
        return '<a class="cat-card" href="urunler.html?kategori=' + c.id + '">' +
          '<div class="cat-thumbs">' + thumbs + '</div>' +
          '<div class="cat-info"><h3>' + esc(c.name) + '</h3><p>' + esc(c.desc) + '</p><span class="cat-count">' + items.length + ' ürün ' + ICON.arrow + '</span></div>' +
        '</a>';
      }).join('');
    }
    // Öne çıkan ürünler
    var fg = $('#featured-grid');
    if (fg) fg.innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 8).map(productCard).join('');

    // Hero kolajı
    var hc = $('#hero-collage');
    if (hc) {
      var picks = ['sealuxe-kolajen-serum', 'carich-probiyotik-dis-macunu', 'ilife-papatya-kopuk-sabun', 'nilrich-kolajen-icecek'];
      hc.innerHTML = picks.map(function (id, i) {
        var p = productById(id);
        return p ? '<a class="collage-item c' + (i + 1) + '" href="urun.html?id=' + p.id + '">' + imgTag(p).replace('loading="lazy"', 'loading="eager" fetchpriority="high"') + '<span>' + esc(p.brand) + '</span></a>' : '';
      }).join('');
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

    var pc = $('#product-count');
    if (pc) pc.textContent = PRODUCTS.length;
  };

  pages.products = function () {
    var grid = $('#product-grid');
    var chips = $('#cat-chips');
    var search = $('#q');
    var brandSel = $('#brand');
    var onlyStock = $('#only-stock');
    var count = $('#result-count');
    var upd = $('#stock-updated');

    var state = {
      cat: param('kategori') || '',
      brand: param('marka') || '',
      q: param('q') || '',
      stock: param('stok') === '1'
    };
    if (state.cat && !catById(state.cat)) state.cat = '';

    // Marka listesi
    var brands = [];
    PRODUCTS.forEach(function (p) { if (brands.indexOf(p.brand) < 0) brands.push(p.brand); });
    brands.sort(function (a, b) { return a.localeCompare(b, 'tr'); });
    brandSel.innerHTML = '<option value="">Tüm markalar</option>' + brands.map(function (b) {
      return '<option value="' + esc(b) + '">' + esc(b) + '</option>';
    }).join('');

    search.value = state.q;
    brandSel.value = brands.indexOf(state.brand) >= 0 ? state.brand : '';
    state.brand = brandSel.value;
    onlyStock.checked = state.stock;
    if (upd && STOCK.updated) upd.textContent = 'Stok bilgisi son güncelleme: ' + fmtDate(STOCK.updated, true);

    function renderChips() {
      var all = [{ id: '', name: 'Tümü' }].concat(CATS);
      chips.innerHTML = all.map(function (c) {
        var n = c.id ? PRODUCTS.filter(function (p) { return p.cat === c.id; }).length : PRODUCTS.length;
        return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(c.name) + ' <span>' + n + '</span></button>';
      }).join('');
    }

    function syncUrl() {
      var sp = new URLSearchParams();
      if (state.cat) sp.set('kategori', state.cat);
      if (state.brand) sp.set('marka', state.brand);
      if (state.q) sp.set('q', state.q);
      if (state.stock) sp.set('stok', '1');
      var qs = sp.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }

    // Sayfalama: ilk PAGE ürün, sonra "Daha fazla göster"
    var PAGE = 48, results = [], shown = 0;
    var more = $('#load-more'), moreBtn = $('#load-more-btn');
    function updateMore() {
      if (!more) return;
      var left = results.length - shown;
      more.hidden = left <= 0;
      if (left > 0) moreBtn.textContent = 'Daha fazla göster (' + left + ' ürün daha)';
    }
    if (moreBtn) moreBtn.addEventListener('click', function () {
      var next = results.slice(shown, shown + PAGE);
      grid.insertAdjacentHTML('beforeend', next.map(productCard).join(''));
      shown += next.length;
      updateMore();
    });

    function render() {
      var q = lower(state.q.trim());
      var list = PRODUCTS.filter(function (p) {
        if (state.cat && p.cat !== state.cat) return false;
        if (state.brand && p.brand !== state.brand) return false;
        if (state.stock && !inStock(p.id)) return false;
        if (q) {
          var hay = lower([p.name, p.brand, p.desc, p.ingredients].join(' '));
          return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
        }
        return true;
      });
      // stoktakiler önce
      list.sort(function (a, b) { return (inStock(b.id) ? 1 : 0) - (inStock(a.id) ? 1 : 0); });
      count.textContent = list.length + ' ürün';
      results = list;
      shown = Math.min(PAGE, list.length);
      grid.innerHTML = list.length
        ? list.slice(0, shown).map(productCard).join('')
        : '<div class="empty"><h3>Sonuç bulunamadı</h3><p>Farklı bir arama yapmayı veya filtreleri temizlemeyi deneyin.</p><button type="button" class="btn btn-ghost" id="clear-filters">Filtreleri temizle</button></div>';
      updateMore();
      var clr = $('#clear-filters');
      if (clr) clr.addEventListener('click', function () {
        state = { cat: '', brand: '', q: '', stock: false };
        search.value = ''; brandSel.value = ''; onlyStock.checked = false;
        renderChips(); render(); syncUrl();
      });
      var cat = catById(state.cat);
      document.title = (cat ? cat.name + ' — ' : 'Ürünler — ') + CFG.siteName;
    }

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      renderChips(); render(); syncUrl();
    });
    var t;
    search.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { state.q = search.value; render(); syncUrl(); }, 150);
    });
    brandSel.addEventListener('change', function () { state.brand = brandSel.value; render(); syncUrl(); });
    onlyStock.addEventListener('change', function () { state.stock = onlyStock.checked; render(); syncUrl(); });

    renderChips();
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
      ? '<a class="btn btn-primary btn-lg" href="' + esc(ask) + '" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp ile Bilgi Al</a>'
      : '<a class="btn btn-primary btn-lg" href="index.html#iletisim">Bilgi almak için bize ulaşın</a>';

    function section(title, body, cls) {
      return body ? '<section class="pd-section' + (cls ? ' ' + cls : '') + '"><h2>' + title + '</h2>' + body + '</section>' : '';
    }
    var features = p.features && p.features.length
      ? '<ul class="check-list">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '';

    var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4);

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
            '<div class="card-meta"><a class="brand-chip" href="urunler.html?marka=' + encodeURIComponent(p.brand) + '">' + esc(p.brand) + '</a>' + (cat ? '<span class="card-cat">' + esc(cat.name) + '</span>' : '') + '</div>' +
            '<h1>' + esc(p.name) + '</h1>' +
            '<div class="pd-row">' + (p.size ? '<span class="size size-lg">' + esc(p.size) + '</span>' : '') + stockBadge(p.id, true) + '</div>' +
            '<p class="pd-desc">' + esc(p.desc) + '</p>' +
            features +
            (p.note ? '<p class="pd-note">' + esc(p.note) + '</p>' : '') +
            '<div class="pd-cta">' + cta + '</div>' +
            '<p class="pd-cta-note">Bu site bir katalogdur; online satış yapılmaz. Fiyat ve teslimat bilgisi için bize ulaşın.</p>' +
            '<a class="pd-cert" href="sertifikalar.html">' +
              '<span class="cert-ico">' + ICON.shield + '</span>' +
              '<span><strong>Üretici kalite belgeleri</strong><small>' + CERTS.map(function (c) { return esc(c.code.replace(/:\d+$/, '')); }).join(' · ') + ' — belgeleri inceleyin</small></span>' +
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
        ? '<section class="section section-alt"><div class="container"><div class="section-head"><h2>Benzer ürünler</h2><a class="link-arrow" href="urunler.html?kategori=' + p.cat + '">Tümünü gör ' + ICON.arrow + '</a></div><div class="product-grid">' + related.map(productCard).join('') + '</div></div></section>'
        : '');
  };

  pages.certs = function () {
    var list = $('#cert-list');
    list.innerHTML = CERTS.map(function (c) {
      function row(k, v) { return v ? '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>' : ''; }
      return '<article class="cert-card" id="' + c.id + '">' +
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
            '<button type="button" class="btn btn-ghost" data-lightbox="' + esc(c.img) + '" data-caption="' + esc(c.code + ' — ' + c.holder) + '">' + ICON.zoom + 'Belgeyi görüntüle</button>' +
            '<a class="btn btn-ghost" href="' + esc(c.pdf) + '" target="_blank" rel="noopener">' + ICON.ext + 'Orijinal PDF</a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    var arch = $('#cert-archive');
    if (arch) arch.href = window.GL_CERT_ARCHIVE;

    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); target.classList.add('flash'); }, 60);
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
      document.body.classList.add('ready');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.GL = { inStock: inStock, productById: productById, esc: esc, fmtDate: fmtDate, ICON: ICON };
})();
