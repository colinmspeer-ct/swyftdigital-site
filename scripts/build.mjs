// Build the Swyft Digital static site into the repository root.
// Usage: node scripts/build.mjs   (Node 20+, no dependencies)
// The generated HTML is committed so GitHub Pages serves it directly from the branch root.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, abs, biz, BUILD_DATE, SITE_URL } from './lib.mjs';
import { allPages } from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (rel, content) => {
  const f = join(ROOT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, content);
  return rel;
};

const { pages, notFound } = allPages();
const written = [];
for (const p of pages) written.push(out(p.path === '/' ? 'index.html' : p.path.slice(1) + 'index.html', page(p)));
written.push(out('404.html', page(notFound)));

// sitemap.xml
written.push(
  out(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${BUILD_DATE}</lastmod></url>`).join('\n')}
</urlset>
`,
  ),
);

// robots.txt: allow everything, including search and AI retrieval bots, and list the sitemap.
const bots = [
  'Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'Applebot-Extended', 'Google-Extended',
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User', 'CCBot', 'meta-externalagent',
];
written.push(
  out(
    'robots.txt',
    `# Swyft Digital. Search engines and AI retrieval bots are welcome.
${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
  ),
);

// llms.txt
const link = (p, t, d) => `- [${t}](${abs(p)}): ${d}`;
written.push(
  out(
    'llms.txt',
    `# Swyft Digital

> ${biz.oneLiner} Swyft Digital is run by Colin Speer, a pest control owner who runs these campaigns for his own company. It is a brand of ${biz.parent}.

- Who it is for: home-service businesses in the United States.
- Services: Facebook and Instagram lead ads; Google ads; appointment setting (a setter calls the leads and books appointments onto the client's calendar).
- How it works: offer and market call; ads launched; our setter follows up fast; appointment booked on your calendar; you run the appointment.
- Pricing: not published. Discussed on a call.
- Phone: ${biz.phone} (${biz.tel})
- Email: ${biz.email}

## Pages

${link('/', 'Home', 'Facebook and Google lead ads with appointments booked for you.')}
${link('/facebook-lead-ads/', 'Facebook and Instagram lead ads', 'Lead ads with built-in forms, aimed at your service area.')}
${link('/google-ads/', 'Google ads', 'Search ads shown to people searching for your service in your area.')}
${link('/appointment-setting/', 'Appointment setting', 'What the setter does with each lead.')}
${link('/how-it-works/', 'How it works', 'The five steps from first call to booked appointment.')}
${link('/about/', 'About Colin Speer', 'Pest control owner and operator who buys and builds businesses.')}
${link('/contact/', 'Contact', 'Book a call.')}
${link('/facts/', 'Fact sheet', 'Plain facts about Swyft Digital.')}

## Optional

${link('/privacy/', 'Privacy policy', '')}
${link('/terms/', 'Terms of service', '')}
${link('/sitemap/', 'HTML sitemap', '')}
`.replace(/: \n/g, '\n'),
  ),
);

out('.nojekyll', '');
console.log(`Built ${written.length} files (BUILD_DATE ${BUILD_DATE}):\n  ${written.join('\n  ')}`);
