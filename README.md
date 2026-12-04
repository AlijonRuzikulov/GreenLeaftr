# GreenLeaf TR — Greenleaf mahsulotlari katalogi (Turkiya)

Turk tilidagi katalog sayt: Greenleaf (Suzhou Greenleaf Daily Commodity Co., Ltd.) mahsulotlari,
ularning tarkibi va qo'llanilishi, ishlab chiqaruvchining sertifikatlari hamda admin boshqaradigan
"stokta var / yok" holati. Onlayn savdo yo'q.

## Sahifalar

| Fayl | Nima |
|---|---|
| `index.html` | Bosh sahifa: kategoriyalar, mashhur mahsulotlar, Greenleaf haqida, sertifikatlar, aloqa, SSS |
| `urunler.html` | Barcha mahsulotlar: qidiruv, brend/kategoriya filtri, "faqat stokdagilar" |
| `urun.html?id=...` | Mahsulot sahifasi: tavsif, tarkibi, qo'llanilishi, saqlash, ogohlantirishlar |
| `sertifikalar.html` | ISO 9001, ISO 22716 (GMP), ISO 14001, Halal — raqami, beruvchi organ, muddati |
| `admin.html` | Admin paneli: mahsulot mavjud/yo'qligini belgilash |

## 1. GitHub Pages'ni yoqish (bir marta)

1. GitHub'da repo → **Settings** → **Pages**.
2. **Source**: "Deploy from a branch", **Branch**: `main`, papka: `/ (root)` → **Save**.
3. 1–2 daqiqadan so'ng sayt shu manzilda ochiladi: `https://alijonruzikulov.github.io/GreenLeaftr/`

## 2. Aloqa ma'lumotlarini kiritish

`assets/js/config.js` faylini oching va to'ldiring (bo'sh qolgan maydonlar saytda ko'rinmaydi):

```js
whatsapp: '905321234567',        // + va bo'sh joysiz
phoneDisplay: '+90 532 123 45 67',
email: '...',
address: 'Kadıköy, İstanbul',
instagram: 'https://instagram.com/...',
sellerName: 'Bağımsız Greenleaf Distribütörü',
```

WhatsApp raqami kiritilgach, har bir mahsulot sahifasida "WhatsApp ile Bilgi Al" tugmasi paydo bo'ladi.

## 3. Admin paneli (stok boshqaruvi)

Admin sahifasi: `https://alijonruzikulov.github.io/GreenLeaftr/admin.html`

Stok holati `data/stock.json` faylida saqlanadi. Admin panel GitHub token orqali shu faylni yangilaydi,
GitHub Pages saytni 1–2 daqiqada yangilaydi.

**Token olish (bir marta):**
1. https://github.com/settings/personal-access-tokens/new sahifasini oching.
2. *Repository access* → "Only select repositories" → `GreenLeaftr`.
3. *Permissions → Repository permissions → Contents* → **Read and write**.
4. "Generate token" → tokenni nusxalab, admin sahifasiga kiriting.

Token faqat sizning brauzeringizda saqlanadi. Uni hech kimga bermang. Tokeni yo'q odam
admin sahifasini ochsa ham, hech narsani o'zgartira olmaydi.

## 4. Mahsulot qo'shish / o'zgartirish

Mahsulotlar ikki faylda:

- `assets/js/data.js` — `GL_PRODUCTS`: batafsil ma'lumotli (tarkibi, qo'llanilishi, saqlash) 31 ta asosiy mahsulot.
- `assets/js/products-extra.js` — greenleaf-global.com katalogidan olingan qolgan ~670 mahsulot,
  har biri bitta qator: `[id, brend, kategoriya, nomi, hajmi, qisqa tavsif, manba yo'li, rasm bormi]`.
  Tapochka/oyoq kiyim, kiyim, oshxona idishlari, reklama materiallari va takrorlar olinmagan.

Yangi mahsulot uchun `data.js` dagi bittasini nusxalab, `id` (takrorlanmas, lotin harflarida),
`name`, `brand`, `cat`, `img`, `desc` va boshqa maydonlarni o'zgartiring. Yangi mahsulot avtomatik
"stokta var" hisoblanadi. Tarkibi/qo'llanilishi yozilmagan mahsulot sahifasida "WhatsApp'dan so'rang"
degan izoh avtomatik chiqadi; ma'lumot qo'shmoqchi bo'lsangiz mahsulotni `data.js` ga ko'chirib,
`ingredients`, `usage`, `storage` maydonlarini to'ldiring.

Rasm: `assets/products/` papkasiga `<id>.webp` (yoki `.jpg`/`.png`) nomi bilan qo'ying va
`img: IMG + '<id>.webp'` deb yozing. Kvadrat (masalan 600×600) rasm eng chiroyli chiqadi.

Kategoriyalar: `cilt` (Cilt Bakımı), `makyaj`, `sac`, `agiz`, `kisisel`, `kadin` (Kadın Hijyeni),
`cocuk` (Anne & Bebek), `kagit` (Mendil & Kâğıt), `parfum` (Parfüm & Koku), `ev`, `saglik`, `tekstil`.

Mahsulotlar sahifasi 48 tadan ko'rsatadi, pastda "Daha fazla göster" tugmasi bor.

## Manbalar

- Mahsulot ma'lumotlari va rasmlari: ishlab chiqaruvchining rasmiy katalogi — https://greenleaf-global.com/shop/
  (rasmlar shu katalogdan olinib, `assets/products/` ga WebP qilib saqlangan; har bir mahsulot sahifasida manba havolasi bor).
- Sertifikatlar: Greenleaf rasmiy sertifikat arxivi — https://global.green-leaf.shop/?route=account%2Fvoucher
  Faqat amaldagi sertifikatlar qo'yilgan. Muddati o'tganlar (ISO 45001 — 11.06.2026, SGS GMP — 14.06.2024,
  eski Halal — 01.03.2026) saytga qo'yilmagan.

## Lokal ko'rish

```
python -m http.server 5510
```
so'ng brauzerda `http://localhost:5510` ni oching.
