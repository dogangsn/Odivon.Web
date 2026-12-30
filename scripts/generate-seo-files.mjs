// Writes (and the repo commits, so any build command serves them)
// public/robots.txt, public/sitemap.xml and public/llms.txt from the
// site settings and product catalogue, so they never drift from the code.
// Node 22 strips TypeScript types, so the .ts sources import directly.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { site, sitePages } from '../lib/site.ts';
import { products } from '../lib/products.ts';
import { pageMeta } from '../lib/page-meta.ts';
import { blogPosts } from '../lib/blog-posts.ts';

const out = name => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const today = site.contentUpdated;
const abs = path => `${site.url}${path === '/' ? '/' : path}`;

// AI search and assistant crawlers are welcomed explicitly so the products
// can be cited in ChatGPT, Claude, Perplexity, Gemini and Copilot answers.
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'YandexBot'];
writeFileSync(out('robots.txt'), [
  'User-agent: *',
  'Allow: /',
  '',
  ...aiBots.map(bot => `User-agent: ${bot}`),
  'Allow: /',
  '',
  `Sitemap: ${site.url}/sitemap.xml`,
  '',
].join('\n'));

const productPages = products.map(p => ({ path: `/urunler/${p.id}`, priority: p.status === 'available' ? 0.8 : 0.5, changefreq: 'monthly' }));
const deckPages = products.map(p => ({ path: `/urunler/${p.id}/sunum`, priority: 0.4, changefreq: "monthly" }));
const postPages = blogPosts.map(p => ({ path: `/blog/${p.slug}`, priority: 0.7, changefreq: 'monthly', lastmod: p.updated }));
const urls = [...sitePages, ...productPages, ...deckPages, ...postPages].map(page => [
  '  <url>',
  `    <loc>${abs(page.path)}</loc>`,
  `    <lastmod>${page.lastmod ?? today}</lastmod>`,
  `    <changefreq>${page.changefreq}</changefreq>`,
  `    <priority>${page.priority.toFixed(1)}</priority>`,
  '  </url>',
].join('\n'));
writeFileSync(out('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

// RSS feed of the blog (linked from /blog and <head>), newest first.
const xml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rssDate = iso => new Date(`${iso}T09:00:00+03:00`).toUTCString();
writeFileSync(out('rss.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
  '<channel>',
  '  <title>Odivon Blog</title>',
  `  <link>${site.url}/blog</link>`,
  `  <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>`,
  `  <description>${xml(pageMeta['/blog'].tr.description)}</description>`,
  '  <language>tr-TR</language>',
  ...(blogPosts.length ? [`  <lastBuildDate>${rssDate(blogPosts.map(p => p.updated).sort().at(-1))}</lastBuildDate>`] : []),
  ...blogPosts.map(p => [
    '  <item>',
    `    <title>${xml(p.title)}</title>`,
    `    <link>${site.url}/blog/${p.slug}</link>`,
    `    <guid isPermaLink="true">${site.url}/blog/${p.slug}</guid>`,
    `    <pubDate>${rssDate(p.published)}</pubDate>`,
    `    <category>${xml(p.category)}</category>`,
    `    <description>${xml(p.description)}</description>`,
    '  </item>',
  ].join('\n')),
  '</channel>',
  '</rss>',
  '',
].join('\n'));

const page = p => `${site.url}/urunler/${p.id}`;
const link = p => p.demoUrl ?? page(p);
const line = p => `- [${p.name}](${link(p)}): ${p.description.en} (${p.category.en}; ${p.audience.en.replace(/^For /, 'for ')})`;
const lineTr = p => `- [${p.name}](${link(p)}): ${p.category.tr}. ${p.description.tr} Öne çıkanlar: ${p.features.tr.join(', ')}.`;
const available = products.filter(p => p.status === 'available');
const upcoming = products.filter(p => p.status !== 'available');
writeFileSync(out('llms.txt'), [
  `# ${site.name}`,
  '',
  `> ${pageMeta['/'].en.description} Each product is a separate web application with a live demo. Turkish is the primary language; English is available.`,
  '',
  `Odivon builds independent, ready-to-use cloud (SaaS) products for specific industries, primarily for businesses in Türkiye. Contact: ${site.email}, ${site.phone}. Address: ${site.address.full}. Website: ${site.url}`,
  '',
  '## Which Odivon product fits which need',
  '',
  ...available.map(p => `- ${p.audience.en}: ${p.name}, product page ${page(p)}, live app ${link(p)}`),
  '',
  '## Pages',
  '',
  ...sitePages.map(page => `- [${pageMeta[page.path].en.title}](${abs(page.path)}): ${pageMeta[page.path].en.description}`),
  '',
  '## Available products',
  '',
  ...available.map(line),
  '',
  '## In development',
  '',
  ...upcoming.map(line),
  '',
  '## Blog (Turkish guides)',
  '',
  ...blogPosts.map(p => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
  '',
  '## Türkçe özet',
  '',
  `${pageMeta['/'].tr.description} Her ürün kendi demosuyla ayrı bir web uygulamasıdır. İletişim: ${site.email}, ${site.phone}, ${site.address.full}`,
  '',
  ...available.map(lineTr),
  '',
].join('\n'));

// Every PDF in public/sunumlar is a print of /urunler/<id>/sunum, so Google
// sees each one as a copy of that page ("Duplicate without user-selected
// canonical" in Search Console). Cloudflare serves public/ as static assets
// and reads _headers there: each PDF gets a rel="canonical" Link header to
// its HTML page. PDFs of hidden products are kept out of the index.
const deckDir = fileURLToPath(new URL('../public/sunumlar/', import.meta.url));
const deckFiles = existsSync(deckDir) ? readdirSync(deckDir).filter(f => f.endsWith('.pdf')).sort() : [];
const headerRules = deckFiles.map(file => {
  const id = file.replace(/-(tr|en)\.pdf$/, '');
  const product = products.find(p => p.id === id);
  return product
    ? `/sunumlar/${file}\n  Link: <${site.url}/urunler/${product.id}/sunum>; rel="canonical"`
    : `/sunumlar/${file}\n  X-Robots-Tag: noindex`;
});
writeFileSync(out('_headers'), `# Generated by scripts/generate-seo-files.mjs. Do not edit by hand.\n${headerRules.join('\n\n')}\n`);

console.log(`SEO files written: robots.txt, sitemap.xml (${urls.length} URLs), rss.xml (${blogPosts.length} posts), llms.txt (${products.length} products), _headers (${deckFiles.length} PDFs)`);
