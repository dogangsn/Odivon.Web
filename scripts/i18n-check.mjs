// Lists English strings that have no translation in lib/translations/<code>.json, and
// translations whose English text no longer exists on the site.
//   npm run i18n:check            report per language, exit 1 if anything is missing
//   npm run i18n:check -- --dump  write every English string to tmp/i18n-en.json
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({ root, configFile: false, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom', resolve: { alias: { '@': root.replace(/\/$/, '') } }, optimizeDeps: { noDiscovery: true, include: [] } });
const contentModules = ['messages', 'ui-messages', 'consent-messages', 'page-meta', 'product-seo', 'products', 'product-presentations', 'partner-content', 'legal-content'];
let i18n;
try {
  for (const name of contentModules) await server.ssrLoadModule(`/lib/${name}.ts`);
  i18n = await server.ssrLoadModule('/lib/i18n.ts');
} finally {
  await server.close();
}
const english = i18n.englishStrings();
if (process.argv.includes('--dump')) {
  mkdirSync(`${root}tmp`, { recursive: true });
  writeFileSync(`${root}tmp/i18n-en.json`, JSON.stringify(english, null, 1));
  console.log(`${english.length} English strings written to tmp/i18n-en.json`);
}
// Brand names, codes and similar strings that read the same in every language.
const same = new Set(english.filter(text => !/[a-z]{2}/i.test(text) || /^Odivon\w*$/.test(text)));
let failed = false;
for (const code of ['de', 'ru', 'ar', 'fr', 'es']) {
  const dict = JSON.parse(readFileSync(`${root}lib/translations/${code}.json`, 'utf8'));
  const missing = english.filter(text => !(text in dict) && !same.has(text));
  const stale = Object.keys(dict).filter(text => !english.includes(text));
  console.log(`${code}: ${english.length - missing.length}/${english.length} translated, ${missing.length} missing, ${stale.length} unused`);
  missing.slice(0, 10).forEach(text => console.log(`  missing: ${text.slice(0, 100)}`));
  stale.slice(0, 10).forEach(text => console.log(`  unused: ${text.slice(0, 100)}`));
  if (missing.length) failed = true;
}
process.exit(failed ? 1 : 0);
