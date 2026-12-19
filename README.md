# Odivon.Web

Odivon corporate website and expandable product catalogue. Built with React, TypeScript and Vinext on Vite.

## Development

Node.js 22 LTS is required (see `.nvmrc`).

```sh
npm ci
npm run dev
```

## Validation

```sh
npx tsc --noEmit
npm run build
npm run i18n:check
```

## Routes and content

- `/`: company website.
- `/urunler`: product cards, details dialogs and optional external demo links.
- `/gizlilik-politikasi`, `/kullanim-sartlari`: privacy policy (KVKK) and terms of use.
- `lib/products.ts`: the 12 founder-supplied product names. Add future products to this catalogue and supply verified bilingual descriptions, scope and `demoUrl` values.
- `lib/messages.ts` and `lib/ui-messages.ts`: Turkish and English content.
- `components/site-shell.tsx`: shared navigation, language selector and light/dark appearance.

## Languages

The site speaks 7 languages: Turkish, English, German, Russian, Arabic (right to left), French and Spanish. Turkish and English are written by hand as `{ tr, en }` pairs in the content files. The other five are translated from the English text: `lib/translations/<code>.json` maps each English string to its translation, and `lib/i18n.ts` fills the `de`, `ru`, `ar`, `fr` and `es` entries when a visitor picks that language (the file is downloaded only then). Static HTML stays Turkish. When you add or change English copy, add the same text to each translation file; `npm run i18n:check` lists anything missing and exits with an error until it is complete. Blog posts and presentation PDFs stay Turkish/English. `app/rtl.css` fixes layout for Arabic.

Product readiness, detailed capabilities and demo URLs have not yet been supplied. No live demo endpoints are fabricated. Language and appearance preferences are stored in the visitor's browser.

## Product presentations

Every product has a 7-slide demo and sales presentation, in Turkish and English:

- `/urunler/<id>/sunum`: the presentation in the browser (arrow keys, swipe, full screen). Linked from the product page.
- `public/sunumlar/<id>-tr.pdf` and `<id>-en.pdf`: the same slides as 16:9 PDFs, downloadable from the product page and the presentation.
- `lib/product-presentations.ts`: the customer challenges and demo flow per product, plus the shared slides (why Odivon, next step). Name, audience, description, outcome and features come from `lib/products.ts`. Add an entry here for every new product.

Regenerate the PDFs after changing product or presentation content (needs Chrome or Edge; set `CHROME_PATH` for another Chromium browser):

```sh
npm run build:static
npm run presentations              # all products
npm run presentations -- odivon-gym   # one product
```

The PDFs are committed in `public/sunumlar`, so Cloudflare serves them without a browser at build time.

## SEO, analytics and legal pages

- `lib/site.ts`: canonical URL, Google Analytics 4 ID and company details for the legal pages. Fields marked TODO must be filled before launch.
- `lib/page-meta.ts`: title and description per route (Turkish in the HTML, English after the visitor switches language).
- `robots.txt`, `sitemap.xml` and `llms.txt` are generated into `public/` by `scripts/generate-seo-files.mjs` before every `dev`, `build` and `build:static`. Add new routes to `sitePages` in `lib/site.ts`.
- `/gizlilik-politikasi` and `/kullanim-sartlari`: legal texts in `lib/legal-content.ts`. Have them reviewed by a lawyer.
- Cookie banner (`components/cookie-consent.tsx`): Google Analytics loads only after the visitor accepts analytics. Visitors can change their choice from the footer.
- `app/not-found.tsx`: custom 404 page, exported as `404.html`.
- `npm run check:links` checks internal links, anchors, the sitemap and external links in `dist/client` (`-- --offline` skips external URLs).

## Cloudflare deployment

The site is deployed by Cloudflare Workers Builds (project `odivon-web`) on every push to `main`.

- `npm run build`: Cloudflare Workers build (Vinext with the Cloudflare Vite plugin).
- `npm run build:static`: plain static export to `dist/client` (no Cloudflare runtime plugins), used for local checks such as `npm run check:links`.
- No application environment variables are required. The Canlı Destek widget is loaded from MainAPI (`components/live-support.tsx`).

`.openai/hosting.json` identifies the private Sites preview and contains no credentials.

## GitHub versus GitHub Pages

Pushing to GitHub saves source code. Hosting is done by Cloudflare (see above). GitHub Pages is a separate static hosting service; no Pages workflow is configured. A repository-path Pages deployment also needs a base path for links and assets; do not upload this root-domain export unchanged to `/Odivon.Web/`.

Do not commit environment files, credentials, dependencies or generated output.
