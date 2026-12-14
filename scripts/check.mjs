// Checks the built site: internal links and anchors resolve, one H1 per page, unique titles,
// JSON-LD parses, FAQ schema matches visible FAQ text, every page within 2 clicks of home,
// money pages linked from nav/footer, no visible TODO text (comments only), no CNAME, no prices or guarantee language.
// Usage: node scripts/check.mjs
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['/', '/facebook-lead-ads/', '/google-ads/', '/appointment-setting/', '/how-it-works/', '/about/', '/contact/', '/facts/', '/privacy/', '/terms/', '/sitemap/'];
const money = ['/facebook-lead-ads/', '/google-ads/', '/appointment-setting/'];
const fileOf = (p) => join(ROOT, p === '/' ? 'index.html' : p.slice(1) + 'index.html');
const errors = [];
const fail = (m) => errors.push(m);
const strip = (h) => h.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const html = Object.fromEntries(pages.map((p) => [p, readFileSync(fileOf(p), 'utf8')]));
html['/404.html'] = readFileSync(join(ROOT, '404.html'), 'utf8');

function resolveLink(from, href) {
  // Returns the site path ("/about/") and anchor for a relative href, or null for external.
  if (/^(https?:|mailto:|tel:)/.test(href)) return null;
  const [pathPart, anchor = ''] = href.split('#');
  const base = from === '/404.html' ? '/' : from;
  let target = pathPart === '' ? base : posix.normalize(posix.join(base, pathPart));
  if (pathPart.endsWith('/') && !target.endsWith('/')) target += '/';
  if (pathPart === './' || pathPart === '../' || pathPart.endsWith('../')) target = target.endsWith('/') ? target : target + '/';
  return { target, anchor };
}

const titles = new Map();
const graph = new Map();
for (const [p, h] of Object.entries(html)) {
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${p}: ${h1s} <h1>`);
  const t = h.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!t) fail(`${p}: no title`);
  else if (titles.has(t)) fail(`${p}: duplicate title with ${titles.get(t)}`);
  else titles.set(t, p);
  if (!/Swyft Digital/.test(t)) fail(`${p}: title missing brand`);
  if (p !== '/404.html' && !h.includes(`<link rel="canonical" href="https://swyftdigital.com${p}">`)) fail(`${p}: canonical`);
  if (/(href|src|action)="\/(?!\/)/.test(h)) fail(`${p}: root-relative URL found (must be relative)`);

  // JSON-LD
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let nodes = [];
  for (const m of ld) {
    try { nodes.push(...JSON.parse(m[1])['@graph']); } catch (e) { fail(`${p}: JSON-LD parse: ${e.message}`); }
  }
  const types = nodes.map((n) => n['@type']);
  for (const need of ['Organization', 'WebSite']) if (!types.includes(need)) fail(`${p}: missing ${need}`);
  if (p !== '/' && p !== '/404.html' && !types.includes('BreadcrumbList')) fail(`${p}: missing BreadcrumbList`);
  if (money.includes(p) && !types.includes('Service')) fail(`${p}: missing Service`);
  if (p === '/about/' && !types.includes('Person')) fail(`${p}: missing Person`);
  const org = nodes.find((n) => n['@type'] === 'Organization');
  if (org && (org.telephone !== '+12676068667' || org.email !== 'colin@swyft-hq.com' || org.parentOrganization?.name !== 'Swyft Solutions LLC' || org.address)) fail(`${p}: Organization facts`);
  const squash = (t) => t.replace(/\s+/g, '');
  const visible = strip(h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<head>[\s\S]*?<\/head>/, ''));
  const faq = nodes.find((n) => n['@type'] === 'FAQPage');
  if (faq) {
    const shown = (h.match(/<details/g) || []).filter(Boolean).length - (h.match(/class="nav-mobile"/g) || []).length;
    if (shown !== faq.mainEntity.length) fail(`${p}: FAQ schema has ${faq.mainEntity.length} Qs, page shows ${shown}`);
    for (const q of faq.mainEntity) {
      if (!visible.includes(q.name)) fail(`${p}: FAQ question not visible: ${q.name}`);
      if (!squash(visible).includes(squash(q.acceptedAnswer.text))) fail(`${p}: FAQ answer not visible: ${q.acceptedAnswer.text.slice(0, 60)}`);
    }
  }
  if (p === '/' && !faq) fail('/: FAQPage missing');
  if (/\$\s?\d/.test(visible)) fail(`${p}: price-like text`);
  if (/\d+\s?%/.test(visible)) fail(`${p}: percentage stat`);
  if (/testimonial|guaranteed results|we guarantee/i.test(visible)) fail(`${p}: testimonial/guarantee wording`);
  // Internal notes must never be visible: TODOs live only in HTML comments.
  const noComments = h.replace(/<!--[\s\S]*?-->/g, '');
  if (/\bTODO\b/i.test(noComments)) fail(`${p}: visible TODO text outside an HTML comment`);
  if (/class="[^"]*\btodo\b/.test(h)) fail(`${p}: .todo element present`);

  // links
  const out = new Set();
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const r = resolveLink(p, m[1]);
    if (!r) continue;
    let f = join(ROOT, r.target);
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!existsSync(f)) { fail(`${p}: broken link ${m[1]} -> ${r.target}`); continue; }
    if (r.anchor && f.endsWith('.html')) {
      const th = readFileSync(f, 'utf8');
      if (!th.includes(`id="${r.anchor}"`)) fail(`${p}: missing anchor #${r.anchor} on ${r.target}`);
    }
    if (pages.includes(r.target)) out.add(r.target);
  }
  graph.set(p, out);
  if (p !== '/404.html') {
    const nav = h.match(/<nav class="nav-desktop"[\s\S]*?<\/nav>/)?.[0] ?? '';
    const foot = h.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    for (const m of money) {
      const rel = '../'.repeat(p.split('/').filter(Boolean).length) + m.slice(1);
      if (!nav.includes(`href="${rel}"`)) fail(`${p}: nav missing ${m} (${rel})`);
      if (!foot.includes(`href="${rel}"`)) fail(`${p}: footer missing ${m}`);
    }
    if (!foot.includes('sitemap.xml"') || !/href="[^"]*sitemap\/"/.test(foot)) fail(`${p}: footer sitemap links`);
    if (!/href="tel:\+12676068667"/.test(h.slice(0, h.indexOf('</header>')))) fail(`${p}: phone not in header area`);
  }
}

// click depth from home
const depth = new Map([['/', 0]]);
const q = ['/'];
while (q.length) { const c = q.shift(); for (const n of graph.get(c) || []) if (!depth.has(n)) { depth.set(n, depth.get(c) + 1); q.push(n); } }
for (const p of pages) if (!(depth.get(p) <= 2)) fail(`${p}: click depth ${depth.get(p)}`);

if (existsSync(join(ROOT, 'CNAME'))) fail('CNAME file present (not approved yet)');
const robots = readFileSync(join(ROOT, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap: https://swyftdigital.com/sitemap.xml') || /Disallow: \//.test(robots)) fail('robots.txt');
const sm = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
for (const p of pages) if (!sm.includes(`<loc>https://swyftdigital.com${p}</loc>`)) fail(`sitemap.xml missing ${p}`);
if ((sm.match(/<lastmod>/g) || []).length !== pages.length) fail('sitemap.xml lastmod');

const todos = Object.entries(html).flatMap(([p, h]) => [...h.matchAll(/<!-- TODO: ([\s\S]*?) -->/g)].map((m) => `${p}: ${m[1]}`));
console.log(`Click depth: ${[...depth].map(([k, v]) => `${k}=${v}`).join(' ')}`);
console.log(`TODO markers: ${todos.length}`);
if (process.argv.includes('--todos')) console.log(todos.join('\n'));
if (errors.length) { console.error('FAIL\n' + errors.join('\n')); process.exit(1); }
console.log(`OK: ${Object.keys(html).length} pages checked.`);
