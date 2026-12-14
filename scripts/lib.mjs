// Shared helpers and page chrome for the Swyft Digital static site.
// Every internal link and asset path is written RELATIVE to the page that contains it,
// so the same HTML works at https://colinmspeer-ct.github.io/swyftdigital-site/ (preview)
// and at https://swyftdigital.com/ (production, not attached yet).

export const SITE_URL = 'https://swyftdigital.com'; // canonical host (trailing-slash URLs)
// Bump BUILD_DATE when page content changes; it feeds sitemap.xml lastmod and the fact sheet.
export const BUILD_DATE = process.env.BUILD_DATE ?? '2026-12-13';

export const biz = {
  name: 'Swyft Digital',
  parent: 'Swyft Solutions LLC',
  parentSite: 'https://swyft-hq.com/',
  email: 'colin@swyft-hq.com',
  phone: '267-606-8667',
  tel: '+12676068667',
  person: 'Colin Speer',
  oneLiner:
    'Swyft Digital runs Facebook, Instagram and Google lead ads for home-service businesses in the United States. Our setter calls the leads and books appointments onto your calendar.',
};

export const businessTypes = [
  'Pest control',
  'Lawn care',
  'HVAC',
  'Plumbing',
  'Roofing',
  'Electrical',
  'Cleaning',
  'Other home service',
];

export const nav = [
  ['/facebook-lead-ads/', 'Facebook lead ads'],
  ['/google-ads/', 'Google ads'],
  ['/appointment-setting/', 'Appointment setting'],
  ['/how-it-works/', 'How it works'],
  ['/about/', 'About'],
];

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Visible TODO for a fact Colin still has to confirm. Also left as an HTML comment for search. */
export const todo = (t) => `<!-- TODO: ${t.replace(/--/g, '-')} --><span class="todo">TODO: ${esc(t)}</span>`;

export const abs = (p) => SITE_URL + p;
const ORG_ID = abs('/#organization');
const SITE_ID = abs('/#website');
export const PERSON_ID = abs('/about/#colin-speer');

/**
 * Rewrite root-relative internal URLs ("/about/", "/assets/x.css", "/contact/#lead-form")
 * into URLs relative to the page at `pagePath`. 404.html uses a <base> instead (prefix "").
 */
export function relativize(html, pagePath, { base = false } = {}) {
  const depth = pagePath.split('/').filter(Boolean).length;
  const prefix = base ? '' : '../'.repeat(depth);
  return html.replace(/(href|src|action)="\/(?!\/)([^"]*)"/g, (_, attr, rest) => {
    let url = prefix + rest;
    if (url === '') url = './';
    else if (url.startsWith('#')) url = './' + url;
    return `${attr}="${url}"`;
  });
}

const arrow =
  '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const phoneIco =
  '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>';

export const cta = (href, text, { ghost = false, small = false } = {}) =>
  `<a class="btn${ghost ? ' btn-ghost' : ''}${small ? ' btn-sm' : ''}" href="${href}">${text}${arrow}</a>`;
export const callBtn = (ghost = true) =>
  `<a class="btn${ghost ? ' btn-ghost' : ''}" href="tel:${biz.tel}">${phoneIco} Call ${biz.phone}</a>`;
export const eyebrow = (t) => `<span class="eyebrow"><span class="dot" aria-hidden="true"></span>${t}</span>`;

const logo = (eager = false) =>
  `<a class="logo" href="/" aria-label="Swyft Digital home"><img src="/assets/logo-white.svg" alt="Swyft Digital logo: the Swyft wordmark" width="139" height="22"${
    eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'
  }><span class="logo-sub">Digital</span></a>`;

function header(path) {
  const items = nav
    .map(([h, t]) => `<li><a href="${h}"${h === path ? ' aria-current="page"' : ''}>${t}</a></li>`)
    .join('');
  return `<div class="topbar">
  <div class="wrap topbar-inner">
    <p class="topbar-note">Lead ads + appointment setting for home-service businesses</p>
    <a class="topbar-phone" href="tel:${biz.tel}">${phoneIco}<span>Call ${biz.phone}</span></a>
  </div>
</div>
<header class="site-header">
  <div class="wrap header-inner">
    ${logo(true)}
    <nav class="nav-desktop" aria-label="Main"><ul>${items}</ul></nav>
    <div class="header-actions">
      ${cta('/contact/#lead-form', 'Book a call', { small: true })}
      <details class="nav-mobile">
        <summary aria-label="Open menu"><span></span><span></span><span></span></summary>
        <nav aria-label="Mobile"><ul><li><a href="/">Home</a></li>${items}<li><a href="/contact/">Contact</a></li><li><a href="tel:${biz.tel}">Call ${biz.phone}</a></li></ul></nav>
      </details>
    </div>
  </div>
</header>`;
}

function footer() {
  const col = (title, items) =>
    `<div><p class="foot-title">${title}</p><ul>${items.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>`;
  return `<footer class="site-footer">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      ${logo()}
      <p>${esc(biz.oneLiner)}</p>
      <p class="foot-contact"><a href="tel:${biz.tel}">${biz.phone}</a><br><a href="mailto:${biz.email}">${biz.email}</a></p>
    </div>
    ${col('Services', [
      ['/facebook-lead-ads/', 'Facebook &amp; Instagram lead ads'],
      ['/google-ads/', 'Google ads'],
      ['/appointment-setting/', 'Appointment setting'],
    ])}
    ${col('Company', [
      ['/how-it-works/', 'How it works'],
      ['/about/', 'About Colin Speer'],
      ['/contact/', 'Contact'],
      ['/facts/', 'Fact sheet'],
    ])}
    ${col('Site', [
      ['/sitemap/', 'HTML sitemap'],
      ['/sitemap.xml', 'XML sitemap'],
      ['/privacy/', 'Privacy policy'],
      ['/terms/', 'Terms of service'],
    ])}
  </div>
  <div class="wrap foot-legal">
    <p>© ${BUILD_DATE.slice(0, 4)} ${biz.parent}. Swyft Digital is a brand of ${biz.parent}.</p>
  </div>
</footer>`;
}

export function breadcrumbs(trail) {
  const items = [['Home', '/'], ...trail];
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map(([n, p], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`))
    .join('')}</ol></nav>`;
  const schema = {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })),
  };
  return { html, schema };
}

export const answerBlock = (text, label = 'In short') =>
  `<div class="answer" role="note"><p class="answer-label">${label}</p><p>${text}</p></div>`;

/** Plain text for schema: drop TODO markers and tags so schema matches the visible sentence. */
export const plain = (html) =>
  html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<span class="todo">[\s\S]*?<\/span>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

export function faqSection(faqs, heading = 'Frequently asked questions', id = 'faq') {
  const html = `<section class="section wrap faq" id="${id}" aria-labelledby="${id}-h">
  <h2 id="${id}-h">${heading}</h2>
  <div class="faq-list">${faqs
    .map((f, i) => `<details${i === 0 ? ' open' : ''}><summary><h3>${esc(f.q)}</h3></summary><div class="faq-a"><p>${f.a}</p></div></details>`)
    .join('')}</div>
</section>`;
  const schema = {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
  };
  return { html, schema };
}

/** The lead form. Same mechanism as swyft-hq.com: a mailto form to colin@swyft-hq.com, enhanced by site.js. */
export function formFields(idPrefix) {
  const id = (n) => `${idPrefix}-${n}`;
  const opts = businessTypes.map((o) => `<option>${esc(o)}</option>`).join('');
  return `<form class="lead-form" action="mailto:${biz.email}?subject=Swyft%20Digital%3A%20book%20a%20call" method="post" enctype="text/plain" data-email="${biz.email}">
      <!-- TODO: if Colin provides a HighLevel form or calendar embed, replace this mailto form with it. -->
      <div class="row2">
        <label for="${id('name')}">Name<input id="${id('name')}" name="name" autocomplete="name" required></label>
        <label for="${id('company')}">Company<input id="${id('company')}" name="company" autocomplete="organization" required></label>
      </div>
      <div class="row2">
        <label for="${id('email')}">Email<input id="${id('email')}" name="email" type="email" autocomplete="email" required></label>
        <label for="${id('phone')}">Phone<input id="${id('phone')}" name="phone" type="tel" autocomplete="tel" required></label>
      </div>
      <label for="${id('type')}">Business type<select id="${id('type')}" name="business_type" required><option value="" selected disabled>Choose one…</option>${opts}</select></label>
      <input type="hidden" name="page" value="">
      <label class="hp" aria-hidden="true">Leave blank<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
      <button class="btn btn-block" type="submit">Book a call${arrow}</button>
      <p class="form-note">Submitting opens your email app with the details filled in, addressed to ${biz.email}. Prefer the phone? Call <a href="tel:${biz.tel}">${biz.phone}</a>.</p>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>`;
}

export function leadSection({ heading = 'Book a call', sub } = {}) {
  return `<section class="section wrap" id="lead-form" aria-labelledby="lead-h">
  <div class="lead">
    <div class="lead-copy">
      ${eyebrow('Book a call')}
      <h2 id="lead-h">${heading}</h2>
      <p>${sub ?? 'Tell us your company, what you sell and the area you serve. We will set up a call to talk through the offer, the market and cost.'}</p>
      <ul class="lead-facts">
        <li>Phone: <a href="tel:${biz.tel}">${biz.phone}</a></li>
        <li>Email: <a href="mailto:${biz.email}">${biz.email}</a></li>
        <li>Cost is discussed on the call. No prices are published on this site.</li>
      </ul>
    </div>
    ${formFields('lf')}
  </div>
</section>`;
}

export const finalCta = (heading = 'Want the leads called and booked for you?', text = 'Book a call. Tell us what you sell and where you work, and we will talk through the offer, the market and cost.') =>
  `<section class="section wrap">
  <div class="final-cta">
    <h2>${heading}</h2>
    <p>${text}</p>
    <div class="cta-row center-row">${cta('/contact/#lead-form', 'Book a call')}${callBtn()}</div>
  </div>
</section>`;

export const related = (links) =>
  `<section class="section wrap" aria-labelledby="rel-h">
  <h2 id="rel-h" class="h-sm">Related pages</h2>
  <div class="grid3">${links.map(card).join('')}</div>
</section>`;

export const card = ({ href, kicker = '', title, body }) =>
  `<a class="card" href="${href}">${kicker ? `<p class="kicker">${kicker}</p>` : ''}<h3>${title}</h3><p>${body}</p><span class="card-go" aria-hidden="true">${arrow}</span></a>`;

export const orgSchema = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: biz.name,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/assets/logo-digital.png'), width: 1200, height: 240 },
  image: abs('/assets/og-image.png'),
  description: biz.oneLiner,
  telephone: biz.tel,
  email: biz.email,
  areaServed: { '@type': 'Country', name: 'United States' },
  parentOrganization: { '@type': 'Organization', name: biz.parent, url: biz.parentSite },
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: biz.tel, email: biz.email, areaServed: 'US', availableLanguage: 'English' },
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: abs('/'),
  name: biz.name,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-US',
});

export const orgRef = () => ({ '@id': ORG_ID });

export const serviceSchema = ({ path, name, serviceType, description }) => ({
  '@type': 'Service',
  '@id': abs(path) + '#service',
  name,
  serviceType,
  description,
  url: abs(path),
  provider: orgRef(),
  areaServed: { '@type': 'Country', name: 'United States' },
  audience: { '@type': 'BusinessAudience', name: 'Home-service businesses' },
});

export function page({ path, title, description, body, schema = [], pageType = 'WebPage', noindex = false, is404 = false }) {
  const canonical = abs(path);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      orgSchema(),
      websiteSchema(),
      { '@type': pageType, '@id': canonical + '#webpage', url: canonical, name: title, description, isPartOf: { '@id': SITE_ID }, inLanguage: 'en-US' },
      ...schema.filter(Boolean),
    ],
  };
  const baseScript = is404
    ? `<script>(function(){var h=location.hostname,p=h.slice(-10)===".github.io"?"/"+(location.pathname.split("/")[1]||"")+"/":"/";var b=document.createElement("base");b.href=p.replace(/\\/\\/+$/,"/");document.head.appendChild(b);})();</script>\n`
    : '';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${baseScript}<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${is404 ? '' : `<link rel="canonical" href="${canonical}">\n`}<meta name="robots" content="${noindex ? 'noindex' : 'index, follow, max-image-preview:large'}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Swyft Digital">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs('/assets/og-image.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Swyft Digital: Facebook and Google lead ads with appointments booked for you">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${abs('/assets/og-image.png')}">
<meta name="theme-color" content="#0b0d0b">
<link rel="icon" href="/assets/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/site.css">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
<div class="sticky-cta">
  <a class="btn" href="/contact/#lead-form">Book a call</a>
  <a class="btn btn-ghost" href="tel:${biz.tel}">Call</a>
</div>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
  // Absolute URLs (canonical, og, JSON-LD) are untouched: they start with https://.
  return relativize(html, path, { base: is404 });
}
