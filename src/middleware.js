// Canlıya geçiş yönlendirmeleri (301):
//  1) www.superpress.com.tr → superpress.com.tr
//  2) Eski WordPress sitesinin adresleri → yeni karşılıkları (liste: src/lib/redirects.js)
// İkisi birlikte gerekiyorsa tek seferde yönlendirir.
import { defineMiddleware } from 'astro:middleware';
import { env } from 'cloudflare:workers';
import { REDIRECTS } from './lib/redirects.js';
import { getKeyDocuments } from './lib/queries.js';

function lookupKey(pathname) {
  let p = pathname;
  try {
    p = decodeURIComponent(pathname);
  } catch {
    // bozuk %-kodlamalı adres: olduğu gibi bak
  }
  return p.toLowerCase().replace(/\/+$/, '') || '/';
}

// "@" ile başlayan hedefler güncel katalog adresine çözülür (katalog dosyası değişse de doğru dosyaya gider)
async function resolveDocument(token) {
  const lang = token === '@catalog-en' ? 'en' : 'tr';
  try {
    const docs = await getKeyDocuments(env.DB, lang);
    const url = docs.catalogUrl;
    if (url) return url;
  } catch (e) {
    console.error('Belge yönlendirmesi çözülemedi:', e);
  }
  return lang === 'en' ? '/en' : '/';
}

export const onRequest = defineMiddleware(async (context, next) => {
  const url = context.url;
  const isWww = url.hostname.startsWith('www.');

  let target = REDIRECTS[lookupKey(url.pathname)];
  if (target === url.pathname) target = undefined; // yeni sitede de aynı adres

  if (target === undefined && !isWww) return next();

  if (target?.startsWith('@')) target = await resolveDocument(target);

  const origin = `${url.protocol}//${isWww ? url.hostname.slice(4) : url.hostname}${url.port ? `:${url.port}` : ''}`;
  const location = target === undefined ? `${origin}${url.pathname}${url.search}` : new URL(target, origin).toString();

  return new Response(null, { status: 301, headers: { Location: location } });
});
