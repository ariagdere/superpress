// Eski WordPress sitesinden (superpress.com.tr) kalan adreslerin yeni karşılıkları.
// src/middleware.js bu listeye bakıp 301 yönlendirme yapar.
//
// Anahtar: eski yol — küçük harf, sondaki "/" olmadan, %20 vb. çözülmüş halde.
// Değer:   yeni yol ya da "@" ile başlayan belge kısayolu (adres her istekte veritabanından okunur,
//          katalog dosyası değişse de yönlendirme güncel kalır):
//          @katalog     → Türkçe katalog
//          @catalog-en  → İngilizce katalog
//
// Kaynak: eski sitenin sitemap'i (wp-sitemap-*.xml) ve ana sayfadaki linkler.

const tr = (code) => `/urunler/${code}`;
const en = (code) => `/en/products/${code}`;
const kategori = (slug) => `/kategori/${slug}`;
const category = (slug) => `/en/category/${slug}`;

export const REDIRECTS = {
  // ── Sayfalar (TR) — ilk beşi yeni sitede de var: sadece sonu "/" ile gelen eski adres yönlenir ──
  '/hakkimizda': '/hakkimizda',
  '/iletisim': '/iletisim',
  '/kalite-politikasi': '/kalite-politikasi',
  '/gizlilik-ve-guvenlik': '/gizlilik-ve-guvenlik',
  '/en': '/en',
  '/urunlerimiz': '/kategori/',
  '/form-basarili': '/iletisim',
  '/ornek-urun': '/kategori/',
  '/ornek-urun-2': '/kategori/',

  // ── Sayfalar (EN) ──
  '/about-us': '/en/about',
  '/contact': '/en/contact',
  '/form-successful': '/en/contact',
  '/quality-policy': '/en/quality-policy',
  '/products': '/en/category/',

  // ── Kategoriler ──
  '/mekanik-pabuc-sikma-penseleri': kategori('mechanical-crimping-tools'),
  '/hidrolik-pabuc-sikma-penseleri': kategori('hydraulic-crimping-tools'),
  '/kablo-kesme-makaslari': kategori('cable-cutting-tools'),
  '/mechanical-crimping-tools': category('mechanical-crimping-tools'),
  '/hydraulic-crimping-tools': category('hydraulic-crimping-tools'),
  '/cable-cutting-tools': category('cable-cutting-tools'),
  '/category/kkm': kategori('cable-cutting-tools'),
  '/category/kkm-en': category('cable-cutting-tools'),

  // ── Ürünler ──
  '/mekanik-kablo-makasi-sp-km-250': tr('SP-KM/250'),
  '/mekanik-kablo-makasi-sp-km-500': tr('SP-KM/500'),
  '/circir-mekanizmali-mekanik-kablo-makasi-sp-kmc-500': tr('SP-KMC/500'),
  '/mechanical-cutting-tool-sp-km-250': en('SP-KM/250'),
  '/mechanical-cutting-tool-sp-km-500': en('SP-KM/500'),
  '/ratchet-cutting-tool-sp-kmc-500': en('SP-KMC/500'),

  // ── Dosyalar ──
  '/superpress katalog high.pdf': '@katalog',
};
