/* =========================================================
   Stok yönetimi (admin paneli)
   Stok bilgisi GitHub deposundaki data/stock.json dosyasında tutulur.
   Kaydetme, GitHub Contents API ile yeni bir commit oluşturur;
   GitHub Pages siteyi ~1–2 dakika içinde günceller.
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.GL_CONFIG || {};
  var GH = CFG.github || {};
  var PRODUCTS = window.GL_PRODUCTS || [];
  var CATS = window.GL_CATEGORIES || [];
  var TOKEN_KEY = 'gl-admin-token';
  var API = 'https://api.github.com/repos/' + GH.owner + '/' + GH.repo;

  var $ = function (s) { return document.querySelector(s); };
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

  var token = '';
  var sha = '';
  var saved = {};   // GitHub'daki son durum
  var current = {}; // ekrandaki durum
  var savedUpdated = '';
  var filter = { q: '', cat: '' };

  /* ---------- Depolama (try/catch: gizli pencerede hata verebilir) ---------- */
  function store(key, val) {
    try { if (val == null) localStorage.removeItem(key); else localStorage.setItem(key, val); } catch (e) { /* yok say */ }
  }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ---------- Base64 (UTF-8) ---------- */
  function b64encode(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64decode(b64) {
    var bin = atob(String(b64).replace(/\s/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  /* ---------- GitHub API ---------- */
  function gh(path, opts) {
    opts = opts || {};
    var headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + token,
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (opts.body) headers['Content-Type'] = 'application/json';
    return fetch(API + path, { method: opts.method || 'GET', headers: headers, body: opts.body, cache: 'no-store' })
      .then(function (r) {
        return r.text().then(function (t) {
          var data = null;
          try { data = t ? JSON.parse(t) : null; } catch (e) { data = null; }
          if (!r.ok) {
            var err = new Error((data && data.message) || ('HTTP ' + r.status));
            err.status = r.status;
            throw err;
          }
          return data;
        });
      });
  }

  function verifyToken() {
    return gh('').then(function (repo) {
      if (!repo.permissions || !repo.permissions.push) {
        var e = new Error('Bu token ile depoya yazma izni yok. Token oluştururken "Contents: Read and write" iznini verin.');
        e.status = 403;
        throw e;
      }
      return repo;
    });
  }

  function loadStock() {
    return gh('/contents/' + GH.stockPath + '?ref=' + encodeURIComponent(GH.branch)).then(function (file) {
      sha = file.sha;
      var data = {};
      try { data = JSON.parse(b64decode(file.content)); } catch (e) { data = {}; }
      saved = {};
      PRODUCTS.forEach(function (p) { saved[p.id] = !(data.items && data.items[p.id] === false); });
      savedUpdated = data.updated || '';
      current = JSON.parse(JSON.stringify(saved));
    }).catch(function (e) {
      if (e.status === 404) { // dosya yoksa: hepsi stokta
        sha = '';
        saved = {};
        PRODUCTS.forEach(function (p) { saved[p.id] = true; });
        current = JSON.parse(JSON.stringify(saved));
        return;
      }
      throw e;
    });
  }

  function saveStock() {
    var items = {};
    PRODUCTS.forEach(function (p) { items[p.id] = !!current[p.id]; });
    var body = { updated: new Date().toISOString(), items: items };
    var changed = changes();
    var msg = 'Stok güncellendi: ' + changed.map(function (id) {
      var p = PRODUCTS.find(function (x) { return x.id === id; });
      return (p ? p.name : id) + (current[id] ? ' → var' : ' → yok');
    }).join(', ');
    if (msg.length > 300) msg = 'Stok güncellendi (' + changed.length + ' ürün)';

    var payload = { message: msg, content: b64encode(JSON.stringify(body, null, 2) + '\n'), branch: GH.branch };
    if (sha) payload.sha = sha;
    return gh('/contents/' + GH.stockPath, { method: 'PUT', body: JSON.stringify(payload) }).then(function (res) {
      sha = res.content.sha;
      saved = JSON.parse(JSON.stringify(current));
      savedUpdated = body.updated;
    });
  }

  /* ---------- Arayüz ---------- */
  function toast(text, kind) {
    var el = document.createElement('div');
    el.className = 'msg show ' + (kind || 'info');
    el.textContent = text;
    $('#toasts').appendChild(el);
    setTimeout(function () { el.remove(); }, kind === 'err' ? 9000 : 5000);
  }
  function showMsg(el, text, kind) {
    el.className = 'msg show ' + kind;
    el.textContent = text;
  }

  function changes() {
    return PRODUCTS.filter(function (p) { return saved[p.id] !== current[p.id]; }).map(function (p) { return p.id; });
  }

  function visible() {
    var q = lower(filter.q.trim());
    return PRODUCTS.filter(function (p) {
      if (filter.cat && p.cat !== filter.cat) return false;
      if (q && lower(p.name + ' ' + p.brand).indexOf(q) < 0) return false;
      return true;
    });
  }

  function fmt(iso) {
    if (!iso) return 'bilinmiyor';
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function render() {
    var list = visible();
    var catName = {};
    CATS.forEach(function (c) { catName[c.id] = c.name; });
    $('#rows').innerHTML = list.length ? list.map(function (p) {
      var on = !!current[p.id];
      var changed = saved[p.id] !== current[p.id];
      return '<div class="row' + (changed ? ' changed' : '') + '">' +
        '<img src="' + esc(p.img) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility=\'hidden\'">' +
        '<div><div class="row-name">' + esc(p.name) + '</div><div class="row-meta">' + esc(p.brand) + ' · ' + esc(catName[p.cat] || '') + (p.size ? ' · ' + esc(p.size) : '') + '</div></div>' +
        '<label class="toggle"><span class="' + (on ? 'state-in' : 'state-out') + '">' + (on ? 'Stokta var' : 'Stokta yok') + '</span>' +
          '<input type="checkbox" data-id="' + esc(p.id) + '"' + (on ? ' checked' : '') + ' aria-label="' + esc(p.name) + ' stok durumu">' +
          '<span class="toggle-track" aria-hidden="true"></span></label>' +
      '</div>';
    }).join('') : '<div class="empty"><p>Ürün bulunamadı.</p></div>';

    var inCount = PRODUCTS.filter(function (p) { return current[p.id]; }).length;
    $('#count-in').textContent = inCount;
    $('#count-out').textContent = PRODUCTS.length - inCount;
    $('#last-update').textContent = 'Son kayıt: ' + fmt(savedUpdated) + ' · ' + PRODUCTS.length + ' ürün';

    var n = changes().length;
    $('#savebar').classList.toggle('show', n > 0);
    $('#savebar-text').textContent = n + ' üründe kaydedilmemiş değişiklik var.';
  }

  function showLogin(message, kind) {
    $('#admin-view').hidden = true;
    $('#login-view').hidden = false;
    $('#logout').hidden = true;
    $('#savebar').classList.remove('show');
    if (message) showMsg($('#login-msg'), message, kind || 'err');
    $('#token').focus();
  }

  function showAdmin() {
    $('#login-view').hidden = true;
    $('#admin-view').hidden = false;
    $('#logout').hidden = false;
    render();
  }

  function errorText(e) {
    if (e.status === 401) return 'Token geçersiz veya süresi dolmuş. Lütfen yeni bir token girin.';
    if (e.status === 403) return e.message.indexOf('izni') >= 0 ? e.message : 'Erişim reddedildi: ' + e.message;
    if (e.status === 404) return 'Depo bulunamadı ya da token bu depoya erişemiyor (' + GH.owner + '/' + GH.repo + ').';
    if (e.status === 409) return 'Stok dosyası başka bir yerden değiştirilmiş. Güncel durum yüklendi; değişikliklerinizi tekrar yapıp kaydedin.';
    return 'Bir hata oluştu: ' + e.message;
  }

  function connect(t, remember) {
    token = t;
    var btn = $('#login-btn');
    btn.disabled = true;
    btn.textContent = 'Kontrol ediliyor…';
    return verifyToken()
      .then(loadStock)
      .then(function () {
        if (remember) store(TOKEN_KEY, token); else store(TOKEN_KEY, null);
        showAdmin();
      })
      .catch(function (e) {
        token = '';
        store(TOKEN_KEY, null);
        showLogin(errorText(e), 'err');
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = 'Giriş yap';
      });
  }

  /* ---------- Olaylar ---------- */
  function init() {
    var rn = $('#repo-name');
    if (rn) rn.textContent = GH.repo;

    var catSel = $('#admin-cat');
    catSel.innerHTML = '<option value="">Tüm kategoriler</option>' + CATS.map(function (c) {
      return '<option value="' + c.id + '">' + esc(c.name) + '</option>';
    }).join('');

    $('#login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var t = $('#token').value.trim();
      if (!t) return;
      connect(t, $('#remember').checked);
    });

    $('#logout').addEventListener('click', function () {
      if (changes().length && !confirm('Kaydedilmemiş değişiklikler silinecek. Çıkış yapılsın mı?')) return;
      token = '';
      store(TOKEN_KEY, null);
      $('#token').value = '';
      showLogin('Çıkış yapıldı.', 'info');
    });

    $('#rows').addEventListener('change', function (e) {
      var id = e.target.getAttribute('data-id');
      if (!id) return;
      current[id] = e.target.checked;
      render();
    });

    $('#admin-q').addEventListener('input', function (e) { filter.q = e.target.value; render(); });
    catSel.addEventListener('change', function (e) { filter.cat = e.target.value; render(); });

    $('#all-in').addEventListener('click', function () { visible().forEach(function (p) { current[p.id] = true; }); render(); });
    $('#all-out').addEventListener('click', function () { visible().forEach(function (p) { current[p.id] = false; }); render(); });

    $('#discard').addEventListener('click', function () {
      current = JSON.parse(JSON.stringify(saved));
      render();
    });

    $('#save').addEventListener('click', function () {
      var btn = $('#save');
      btn.disabled = true;
      btn.textContent = 'Kaydediliyor…';
      saveStock()
        .then(function () {
          render();
          toast('Kaydedildi. Değişiklikler 1–2 dakika içinde sitede görünecek.', 'ok');
        })
        .catch(function (e) {
          if (e.status === 401) { token = ''; store(TOKEN_KEY, null); showLogin(errorText(e)); return; }
          if (e.status === 409 || e.status === 422) {
            // Dosya başka yerden değişmiş: güncel durumu yükle, bu oturumdaki değişiklikleri üstüne uygula
            var pending = {};
            changes().forEach(function (id) { pending[id] = current[id]; });
            return loadStock().then(function () {
              Object.keys(pending).forEach(function (id) { current[id] = pending[id]; });
              render();
              toast('Stok dosyası başka bir yerden değiştirilmiş. Güncel durum yüklendi ve değişiklikleriniz üzerine uygulandı — tekrar "Kaydet" e basın.', 'err');
            });
          }
          toast(errorText(e), 'err');
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = 'Kaydet ve yayınla';
        });
    });

    window.addEventListener('beforeunload', function (e) {
      if (changes().length) { e.preventDefault(); e.returnValue = ''; }
    });

    var savedToken = read(TOKEN_KEY);
    if (savedToken) {
      $('#login-view').hidden = true;
      connect(savedToken, true);
    } else {
      showLogin();
    }
  }

  if (!GH.owner || !GH.repo) {
    document.addEventListener('DOMContentLoaded', function () {
      $('#login-view').hidden = false;
      showMsg($('#login-msg'), 'config.js içinde GitHub depo bilgisi (github.owner / github.repo) eksik.', 'err');
    });
    return;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
