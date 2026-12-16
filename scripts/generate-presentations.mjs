// Prints every product presentation (/urunler/<id>/sunum) to a 16:9 PDF in
// public/sunumlar/<id>-<tr|en>.pdf, using a local Chrome or Edge in headless
// mode. Run `npm run build:static` first, or pass --build.
//
//   npm run presentations            # all products, both languages
//   npm run presentations -- odivon-gym odivon-vet
//
// Set CHROME_PATH to use another Chromium-based browser.
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../lib/products.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist', 'client');
const outDir = join(root, 'public', 'sunumlar');
const args = process.argv.slice(2);
const locales = ['tr', 'en'];

if (args.includes('--build')) {
  const build = spawnSync(process.execPath, [join(root, 'scripts', 'build-static.mjs')], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status ?? 1);
}
if (!existsSync(join(dist, 'urunler'))) {
  console.error('dist/client is missing. Run `npm run build:static` first, or pass --build.');
  process.exit(1);
}

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find(path => path && existsSync(path));
if (!browser) {
  console.error('No Chrome or Edge found. Set CHROME_PATH.');
  process.exit(1);
}

const wanted = args.filter(arg => !arg.startsWith('--'));
const selected = wanted.length ? products.filter(p => wanted.includes(p.id)) : products;
if (wanted.length && selected.length !== wanted.length) {
  console.error(`Unknown product id: ${wanted.filter(id => !products.some(p => p.id === id)).join(', ')}`);
  process.exit(1);
}

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain', '.rsc': 'text/x-component' };
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  const candidates = [path, `${path}.html`, join(path, 'index.html')].map(p => join(dist, p));
  const file = candidates.find(p => p.startsWith(dist) && existsSync(p) && statSync(p).isFile());
  if (!file) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

mkdirSync(outDir, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'odivon-deck-'));

function print(product, locale) {
  const target = join(outDir, `${product.id}-${locale}.pdf`);
  const url = `${origin}/urunler/${product.id}/sunum?lang=${locale}`;
  const flags = ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions', `--user-data-dir=${join(profile, `${product.id}-${locale}`)}`, '--no-pdf-header-footer', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=10000', `--print-to-pdf=${target}`, url];
  return new Promise((resolve, reject) => {
    const child = spawn(browser, flags, { stdio: 'ignore' });
    const timer = setTimeout(() => { child.kill(); reject(new Error(`Timed out: ${url}`)); }, 90_000);
    child.on('exit', () => {
      clearTimeout(timer);
      if (!existsSync(target) || statSync(target).size < 10_000) reject(new Error(`PDF not written: ${target}`));
      else resolve(target);
    });
  });
}

const jobs = selected.flatMap(product => locales.map(locale => ({ product, locale })));
let failed = 0;
const queue = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const { product, locale } = job;
    try {
      const file = await print(product, locale);
      // Keep an already-built dist/client in step with public/.
      mkdirSync(join(dist, 'sunumlar'), { recursive: true });
      copyFileSync(file, join(dist, 'sunumlar', `${product.id}-${locale}.pdf`));
      console.log(`✓ ${product.id}-${locale}.pdf (${Math.round(statSync(file).size / 1024)} KB)`);
    } catch (error) {
      failed++;
      console.error(`✗ ${product.id}-${locale}: ${error.message}`);
    }
  }
}));

server.close();
rmSync(profile, { recursive: true, force: true });
console.log(`${jobs.length - failed}/${jobs.length} presentations written to public/sunumlar`);
process.exit(failed ? 1 : 0);
