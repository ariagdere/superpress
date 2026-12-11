// src/pages/favicon.ico.js
// Sitenin kökündeki /favicon.ico adresi. Google ve bazı tarayıcılar sayfadaki
// <link rel="icon"> yerine doğrudan buraya bakabiliyor. Eskiden bu adres 404
// sayfası dönüyordu (bu sitede kök ikon dosyası yoktu); artık Layout'taki
// ikonun aynısı (R2'deki dosya) döner.
export const prerender = false;

const ICON_URL = 'https://assets.superpress.com.tr/favicon-suprepress.png';

export async function GET() {
  try {
    const res = await fetch(ICON_URL, { cf: { cacheEverything: true, cacheTtl: 86400 } });
    if (!res.ok) return new Response(null, { status: 404 });
    return new Response(res.body, {
      headers: {
        'Content-Type': res.headers.get('Content-Type') || 'image/png',
        'Cache-Control': 'public, max-age=604800',
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
