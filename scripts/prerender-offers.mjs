import { build } from 'vite';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

// Server-render just the offer routes, reusing the actual React components and
// translations. No browser state, cookies or external requests are captured.
const cache = path.resolve('.cache/offers-ssr');
await build({ build: { ssr: 'src/offers-server.jsx', outDir: cache, emptyOutDir: true } });
const { offerRoutes, renderOfferRoute } = await import(pathToFileURL(path.join(cache, 'offers-server.js')));
const template = await readFile('dist/index.html', 'utf8');
const origin = 'https://www.riadalassalafes.com';

for (const route of offerRoutes) {
  let body = await renderOfferRoute(route.path, route.locale);
  const headTags = [];
  body = body.replace(/<title>[\s\S]*?<\/title>|<meta\b[^>]*\/>|<link\b[^>]*\/>/g, tag => {
    headTags.push(tag);
    return '';
  });
  const html = template
    .replace('<html lang="en">', `<html lang="${route.locale}">`)
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/, '')
    .replace('</head>', `${headTags.join('\n')}\n</head>`)
    .replace('<div id="app"></div>', `<div id="app" data-prerendered="offers">${body}</div>`);
  const directory = path.join('dist', route.path);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
  console.log(`Prerendered ${route.locale}: ${route.path}`);
}

const pairs = [ { fr: '/offers', en: '/en/offers' } ];
for (let i = 2; i < offerRoutes.length; i += 2) pairs.push({ fr: offerRoutes[i].path, en: offerRoutes[i + 1].path });
const urls = pairs.flatMap(pair => Object.values(pair).map(route =>
  `  <url><loc>${origin}${route}</loc>${Object.entries(pair).map(([locale, alt]) => `<xhtml:link rel="alternate" hreflang="${locale}" href="${origin}${alt}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${origin}${pair.fr}"/></url>`
));
await writeFile('dist/sitemap-offers.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${origin}/sitemap-offers.xml</loc></sitemap></sitemapindex>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
await rm(cache, { recursive: true, force: true });
