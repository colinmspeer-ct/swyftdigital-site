// Page content. Original copy only. No invented stats, testimonials, clients, prices or guarantees.
// Anything Colin has not confirmed is a visible todo('…') marker, never a guess.
import {
  biz, esc, todo, cta, callBtn, eyebrow, breadcrumbs, answerBlock, faqSection, formFields, leadSection,
  finalCta, related, card, serviceSchema, orgRef, PERSON_ID, abs, plain, nav, BUILD_DATE,
} from './lib.mjs';

const hero = (crumbs, h1, lede, extra = '') => `<section class="hero hero-sub">
  <div class="hero-grid" aria-hidden="true"></div><div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap">
    ${crumbs}
    <h1>${h1}</h1>
    <p class="lede">${lede}</p>
    ${extra}
  </div>
</section>`;

const ctaRow = () => `<div class="cta-row">${cta('/contact/#lead-form', 'Book a call')}${callBtn()}</div>`;

// Cards reused across pages for internal linking.
const C = {
  fb: { href: '/facebook-lead-ads/', kicker: 'Service', title: 'Facebook &amp; Instagram lead ads', body: 'Ads in the feeds of homeowners in your service area, with a quote form built into the ad.' },
  google: { href: '/google-ads/', kicker: 'Service', title: 'Google ads', body: 'Search ads that show when someone in your area searches for the service you offer.' },
  setter: { href: '/appointment-setting/', kicker: 'Included', title: 'Appointment setting', body: 'Our setter calls the leads from your ads and books them onto your calendar.' },
  how: { href: '/how-it-works/', kicker: 'Process', title: 'How it works', body: 'From the first call about your offer to the appointment on your calendar.' },
  about: { href: '/about/', kicker: 'Who runs it', title: 'About Colin Speer', body: 'A pest control owner who runs these campaigns for his own company.' },
  contact: { href: '/contact/#lead-form', kicker: 'Next step', title: 'Book a call', body: 'Talk through your offer, your market and cost.' },
};

// The five steps, shared by Home and How it works so the two never disagree.
const steps = [
  ['Offer and market call', 'We talk through what you sell, the offer you want to run and the area you serve. Ad budget and our cost are covered on this call.'],
  ['Ads launched', 'We build and launch the campaigns on Facebook and Instagram, Google, or both, aimed at the area you serve.'],
  ['Our setter follows up fast', 'When a lead comes in, our setter calls them while the request is still fresh, answers basic questions and asks what they need.'],
  ['Appointment booked on your calendar', 'When the lead wants an appointment, the setter books it onto your calendar.'],
  ['You run the appointment', 'You or your team show up, quote the job and close it. The customer is yours.'],
];
const stepsList = (cls = '') =>
  `<ol class="steps ${cls}">${steps.map(([t, d], i) => `<li><span class="step-n">0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>`;

/* ------------------------------------------------------------------ Home */
const homeFaqs = [
  {
    q: 'Who pays for the ad spend?',
    a: `Ad spend is the money paid to Facebook or Google to show the ads. You fund it, and the budget is agreed with you on the call before anything launches. ${todo('confirm how ad spend is billed: charged to the client’s own card in their ad account, or billed through Swyft Digital.')}`,
  },
  {
    q: 'Where do the appointments land?',
    a: `On your calendar. When our setter reaches a lead who wants an appointment, the setter books it onto your calendar so it sits with the rest of your schedule. ${todo('list the calendar tools the setter can book into (for example Google Calendar, HighLevel, a field-service CRM).')}`,
  },
  {
    q: 'Which areas do you work in?',
    a: 'We work with home-service businesses across the United States. The ads are aimed at the area you actually serve, which we set with you on the first call.',
  },
  {
    q: 'How much does it cost?',
    a: `Cost is discussed on a call. It depends on what you sell, the area you serve and the ad budget you want to run. <a href="/contact/#lead-form">Book a call</a> or phone <a href="tel:${biz.tel}">${biz.phone}</a>.`,
  },
  {
    q: 'Do I have to run both Facebook and Google ads?',
    a: 'No. You can run Facebook and Instagram lead ads, Google ads, or both. We talk through which fits your offer and market on the first call.',
  },
  {
    q: 'Do you only work with pest control companies?',
    a: 'No. Swyft Digital works with home-service businesses. Colin Speer owns a pest control company and runs these campaigns for it, which is where the approach comes from.',
  },
];

function home() {
  const faq = faqSection(homeFaqs, 'Lead ads and appointment setting: common questions');
  const body = `<section class="hero hero-home">
  <div class="hero-grid" aria-hidden="true"></div><div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap hero-split">
    <div class="hero-copy">
      ${eyebrow('For home-service businesses')}
      <h1>Facebook and Google lead ads, with the appointments booked for you.</h1>
      <p class="lede">Our ads bring in the leads. Our setter calls them and books them onto your calendar. You run the appointment.</p>
      <div class="cta-row">${cta('/contact/#lead-form', 'Book a call')}${callBtn()}</div>
    </div>
    <div class="hero-form" id="hero-form">
      <h2 class="hero-form-h">Book a call</h2>
      <p class="muted small">Five fields. We will reply to set up a call.</p>
      ${formFields('hf')}
    </div>
  </div>
</section>

<section class="section wrap answer-wrap" aria-label="Summary">
  ${answerBlock('Swyft Digital runs paid lead ads on Facebook, Instagram and Google for home-service businesses. When a lead comes in, our appointment setter calls them and books the appointment onto the owner’s calendar. Swyft Digital is run by Colin Speer, a pest control owner who runs these same campaigns for his own company.', 'What Swyft Digital does')}
</section>

<section class="section wrap" aria-labelledby="how-h">
  <div class="split">
    <div>
      ${eyebrow('How it works')}
      <h2 id="how-h">How our lead ads and appointment setting work</h2>
      <p class="muted">Five steps from the first call to an appointment you run. We do not promise a number of leads or appointments.</p>
      <p><a href="/how-it-works/">See the full process</a></p>
    </div>
    ${stepsList()}
  </div>
</section>

<section class="band" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="section-head">
      <h2 id="svc-h">Two ad channels, one setter calling the leads</h2>
      <p>Pick one channel or run both. Every lead from either one goes to our setter, who works to book it onto your calendar.</p>
    </div>
    <div class="grid2">
      ${card({ href: '/facebook-lead-ads/', kicker: 'Facebook &amp; Instagram', title: 'Facebook lead ads for home services', body: 'Ads that reach homeowners in your service area on Facebook and Instagram, with a quote form built into the ad so they never leave the app.' })}
      ${card({ href: '/google-ads/', kicker: 'Google', title: 'Google ads for home services', body: 'Search ads that show when someone nearby searches Google for the service you offer, so you reach people already looking.' })}
    </div>
    <p class="band-note">Both include <a href="/appointment-setting/">appointment setting</a>: our setter calls the leads and books them for you.</p>
  </div>
</section>

<section class="section wrap" aria-labelledby="why-h">
  <div class="split">
    <div>
      ${eyebrow('Why Swyft Digital')}
      <h2 id="why-h">Why home-service owners work with Swyft Digital</h2>
    </div>
    <div class="why">
      <div><h3>Run by a pest control owner</h3><p>Colin Speer owns a pest control company and runs these Facebook and Google lead campaigns for it. Swyft Digital runs the same kind of campaigns for other home-service owners. <a href="/about/">About Colin</a></p></div>
      <div><h3>The ads and the follow-up in one place</h3><p>The team running your ads also has the setter calling the leads, so a new lead does not sit in an inbox between two vendors.</p></div>
      <div><h3>More reasons</h3><p>${todo('add any further reasons Colin approves (for example setter hours, contract terms, reporting). Do not add stats or client results without proof.')}</p></div>
    </div>
  </div>
</section>

<section class="band" aria-labelledby="keep-h">
  <div class="wrap">
    <div class="section-head">
      <h2 id="keep-h">What you keep vs. what we run</h2>
      <p>You keep the business and the customer. We run the ads and the calls that turn leads into appointments.</p>
    </div>
    <div class="keep-run">
      <article class="keep">
        <h3>What you keep</h3>
        <ul class="ticks">
          <li>Your offer and your pricing. You approve the offer before any ad runs.</li>
          <li>Your calendar. Appointments land on it.</li>
          <li>The appointment itself: you or your team quote and close the job.</li>
          <li>The customer and the work.</li>
          <li>${todo('confirm who owns the ad accounts (Facebook Business Manager, Google Ads) and the lead data.')}</li>
        </ul>
      </article>
      <article class="run">
        <h3>What we run</h3>
        <ul class="ticks">
          <li>Facebook and Instagram lead ad campaigns.</li>
          <li>Google ads campaigns.</li>
          <li>Ad copy and targeting for the area you serve.</li>
          <li>The setter who calls the leads.</li>
          <li>Booking appointments onto your calendar.</li>
          <li>${todo('confirm what reporting the client gets and how often.')}</li>
        </ul>
      </article>
    </div>
  </div>
</section>

${faq.html}

${finalCta()}`;
  return {
    path: '/',
    title: 'Facebook & Google Lead Ads With Appointment Setting | Swyft Digital',
    description: 'Swyft Digital runs Facebook, Instagram and Google lead ads for home-service businesses. Our setter calls the leads and books appointments onto your calendar.',
    body,
    schema: [faq.schema],
  };
}

/* ------------------------------------------------------------------ Facebook */
function facebook() {
  const path = '/facebook-lead-ads/';
  const bc = breadcrumbs([['Facebook lead ads', path]]);
  const lede = 'Ads that reach homeowners in your service area on Facebook and Instagram, with a quote form built into the ad. Our setter calls each lead and books the appointment onto your calendar.';
  const faq = faqSection([
    { q: 'Do I need a Facebook Page to run lead ads?', a: `Yes. Facebook lead ads run from a business Facebook Page. ${todo('confirm whether Swyft Digital sets up the Page and Business Manager for clients who do not have one.')}` },
    { q: 'Do the ads also show on Instagram?', a: 'They can. Meta runs Facebook and Instagram ads from the same campaign, so one campaign can place your ad in both apps.' },
    { q: 'What happens after someone fills out the form?', a: 'The lead goes to our setter, who calls them, confirms what they need and books an appointment onto your calendar if they want one.' },
  ], 'Facebook lead ads: questions', 'fb-faq');
  const body = `${hero(bc.html, 'Facebook and Instagram lead ads for home-service businesses', lede, ctaRow())}

<section class="section wrap">
  ${answerBlock('Facebook lead ads are ads on Facebook and Instagram with a form built in. A homeowner taps the ad, the form opens with their name and contact details filled in from their profile, and they send a request without leaving the app. Swyft Digital runs these ads for home-service businesses and has a setter call each lead to book an appointment.', 'Facebook lead ads, in short')}
</section>

<section class="section wrap prose-section">
  <div class="prose">
    <h2>How Facebook lead ads work for home-service companies</h2>
    <p>Facebook and Instagram are where people scroll, not where they search. A lead ad puts your offer in front of homeowners in the area you serve while they are in the app. If the offer fits, they tap it, and a short form, called an instant form, opens inside Facebook or Instagram. Their name, phone and email can be filled in from their profile, so asking for a quote takes a few taps.</p>
    <p>That is the strength of this channel: it reaches people before they go looking. It is also why every lead needs a fast phone call. Someone who sent a form while scrolling asked for a quote, but they were not sitting by the phone waiting for one. Our <a href="/appointment-setting/">appointment setter</a> makes that call.</p>

    <h2>What we set up in your Facebook lead ad campaigns</h2>
    <h3>The offer and the ad</h3>
    <p>We agree the offer with you on the first call, then write the ad copy around it. Only an offer you approve goes live. ${todo('confirm who produces ad creative and whether clients supply real photos or video of their trucks, team and work.')}</p>
    <h3>Targeting your service area</h3>
    <p>The ads are aimed at the towns, zip codes or radius you actually serve, so you are not paying to reach people you cannot service.</p>
    <h3>The instant form</h3>
    <p>The form asks for contact details plus a few questions that matter for your trade, such as the service they need and where the property is. Short forms are easier to send. The setter fills in the rest on the call.</p>
    <h3>Placements on Facebook and Instagram</h3>
    <p>The same campaign can place ads in the Facebook and Instagram feeds, Stories and Reels.</p>

    <h2>Facebook lead ads or Google ads?</h2>
    <p>Facebook reaches homeowners who were not searching yet. Google reaches people who are searching right now. They suit different offers, and you can run both. See <a href="/google-ads/">Google ads for home services</a> for how search ads differ.</p>
  </div>
</section>

${faq.html}

${related([C.google, C.setter, C.how])}

${finalCta('Run Facebook lead ads with a setter calling every lead')}`;
  return {
    path,
    title: 'Facebook Lead Ads for Home Service Businesses | Swyft Digital',
    description: 'Facebook and Instagram lead ads for home-service businesses, aimed at your service area. Our setter calls each lead and books the appointment for you.',
    body,
    schema: [
      bc.schema,
      serviceSchema({ path, name: 'Facebook and Instagram lead ads for home-service businesses', serviceType: 'Facebook lead ads', description: lede }),
      faq.schema,
    ],
  };
}

/* ------------------------------------------------------------------ Google */
function google() {
  const path = '/google-ads/';
  const bc = breadcrumbs([['Google ads', path]]);
  const lede = 'Search ads that show when someone in your area searches Google for the service you offer. When they call or send a form, our setter follows up and books the appointment onto your calendar.';
  const faq = faqSection([
    { q: 'Do I pay Google for every click?', a: 'With Google search ads, Google charges when someone clicks the ad, up to the budget you set. That budget is agreed with you on the call before launch.' },
    { q: 'Does this include Google Local Services Ads?', a: `This page covers Google Ads search campaigns. ${todo('confirm whether Swyft Digital also manages Google Local Services Ads (the “Google Guaranteed” listings).')}` },
    { q: 'What happens when a Google lead comes in?', a: 'Our setter contacts the lead, confirms what they need and books an appointment onto your calendar if they want one.' },
  ], 'Google ads: questions', 'g-faq');
  const body = `${hero(bc.html, 'Google ads for home-service businesses', lede, ctaRow())}

<section class="section wrap">
  ${answerBlock('Google ads for home services are search ads that appear when someone nearby searches for what you do, such as a service plus their town. Swyft Digital builds and runs these campaigns for home-service businesses, then has a setter follow up with each lead and book the appointment onto the owner’s calendar.', 'Google ads, in short')}
</section>

<section class="section wrap prose-section">
  <div class="prose">
    <h2>How Google search ads work for home services</h2>
    <p>Google ads start with a search. A homeowner with a problem types it into Google, and your ad can show at the top of the results. That person is already looking for a company like yours, which is the main difference from social ads.</p>
    <p>Because they are searching, they are often contacting more than one company. A lead that waits for a reply can book with whoever calls first. That is why every Google lead goes to our <a href="/appointment-setting/">setter</a>.</p>

    <h2>What we set up in your Google Ads account</h2>
    <h3>Keywords for the services you sell</h3>
    <p>We build keyword lists around the services you want booked, and add negative keywords so the ads skip searches that are not a fit, such as job seekers or do-it-yourself searches.</p>
    <h3>Location targeting</h3>
    <p>The ads only show to searchers in the area you serve.</p>
    <h3>Search ad copy</h3>
    <p>Ad text written around your offer and your service area, approved by you before it runs.</p>
    <h3>Where the click goes</h3>
    <p>${todo('confirm whether clicks go to a call, a landing page Swyft Digital builds, the client’s own site, or a lead form, and whether call tracking and conversion tracking are set up.')}</p>

    <h2>Google ads or Facebook lead ads?</h2>
    <p>Google reaches people searching right now. Facebook reaches homeowners before they search. If you want both, we can run both. See <a href="/facebook-lead-ads/">Facebook lead ads for home services</a>.</p>
  </div>
</section>

${faq.html}

${related([C.fb, C.setter, C.how])}

${finalCta('Run Google ads with a setter following up on every lead')}`;
  return {
    path,
    title: 'Google Ads for Home Service Businesses | Swyft Digital',
    description: 'Google search ads for home-service businesses, shown to people searching for your service in your area. Our setter follows up and books the appointment.',
    body,
    schema: [
      bc.schema,
      serviceSchema({ path, name: 'Google ads for home-service businesses', serviceType: 'Google Ads search advertising', description: lede }),
      faq.schema,
    ],
  };
}

/* ------------------------------------------------------------------ Setter */
function setter() {
  const path = '/appointment-setting/';
  const bc = breadcrumbs([['Appointment setting', path]]);
  const lede = 'Leads from our Facebook and Google ads go to a setter who calls them, answers basic questions and books an appointment onto your calendar.';
  const faq = faqSection([
    { q: 'Who is the setter?', a: `The setter works for Swyft Digital, not for you. You do not hire, train or manage them. ${todo('confirm whether setters are in-house or contracted, and whether they are US-based.')}` },
    { q: 'Where do booked appointments show up?', a: `On your calendar, with the rest of your schedule. ${todo('list supported calendar tools.')}` },
    { q: 'Can the setter call leads from my other sources?', a: `${todo('confirm whether the setter only calls leads from Swyft Digital ads, or can also work leads from the client’s other sources.')}` },
  ], 'Appointment setting: questions', 'as-faq');
  const body = `${hero(bc.html, 'Appointment setting for home-service leads', lede, ctaRow())}

<section class="section wrap">
  ${answerBlock('Appointment setting is the step between a lead and a booked job. At Swyft Digital, a setter calls the leads that come in from our Facebook and Google ads, asks what they need and books the appointment onto the business owner’s calendar. The owner then runs the appointment.', 'Appointment setting, in short')}
</section>

<section class="section wrap prose-section">
  <div class="prose">
    <h2>What our appointment setter does</h2>
    <ol>
      <li><strong>Calls the lead.</strong> As soon as a lead comes in from the ads, it goes to the setter to call.</li>
      <li><strong>Confirms the job.</strong> What service they need, where the property is and when they are free.</li>
      <li><strong>Answers basic questions</strong> using what you give us: your offer, your service area and how you work.</li>
      <li><strong>Books the appointment</strong> onto your calendar.</li>
    </ol>
    <p>${todo('confirm setter hours, how many call attempts are made, whether texts are sent, and what details are added to each booked appointment.')}</p>

    <h2>What the setter does not do</h2>
    <p>The setter does not quote prices you have not approved and does not run the appointment. Quoting the job and closing it stay with you.</p>

    <h2>Why lead follow-up speed matters</h2>
    <p>A homeowner who just asked for a quote is easiest to reach while the request is still on their mind. Leads that wait can go cold or book with another company. A setter whose job is to call leads closes that gap, so you and your team can stay on jobs.</p>

    <h2>Lead follow-up for Facebook and Google leads</h2>
    <p>Facebook leads usually come from people who were scrolling, so the call is often the first real conversation. Google leads come from people who were searching, so they may be calling around. The setter handles both. Read more on <a href="/facebook-lead-ads/">Facebook lead ads</a> and <a href="/google-ads/">Google ads</a>.</p>
  </div>
</section>

${faq.html}

${related([C.fb, C.google, C.how])}

${finalCta('Have your leads called and booked for you')}`;
  return {
    path,
    title: 'Appointment Setting for Home Service Leads | Swyft Digital',
    description: 'Appointment setting for home-service businesses: our setter calls the leads from your Facebook and Google ads and books them onto your calendar.',
    body,
    schema: [
      bc.schema,
      serviceSchema({ path, name: 'Appointment setting for home-service leads', serviceType: 'Appointment setting', description: lede }),
      faq.schema,
    ],
  };
}

/* ------------------------------------------------------------------ How it works */
function howItWorks() {
  const path = '/how-it-works/';
  const bc = breadcrumbs([['How it works', path]]);
  const body = `${hero(bc.html, 'How our lead ads and appointment setting work', 'Five steps, from the first call about your offer to an appointment you run. No lead or appointment numbers are promised.', ctaRow())}

<section class="section wrap">
  ${answerBlock('Swyft Digital works in five steps: a call about your offer and market, launching the ads, our setter following up with each lead, booking the appointment onto your calendar, and you running the appointment.', 'The process, in short')}
</section>

<section class="section wrap" aria-labelledby="steps-h">
  <h2 id="steps-h">The five steps of a Swyft Digital lead campaign</h2>
  ${stepsList('steps-full')}
</section>

<section class="band" aria-labelledby="need-h">
  <div class="wrap prose">
    <h2 id="need-h">What we need from you to launch lead ads</h2>
    <ul>
      <li>The services you want booked and the offer you want to run.</li>
      <li>The area you serve.</li>
      <li>An ad budget you are comfortable with.</li>
      <li>Access to your calendar so the setter can book appointments onto it.</li>
      <li>Real photos of your business if you want them in the ads. We do not use stock or AI images of crews.</li>
    </ul>
    <p>${todo('confirm onboarding steps and any other access needed (ad accounts, Facebook Page, Google Business Profile).')}</p>
  </div>
</section>

<section class="section wrap prose">
  <h2>Choosing Facebook ads, Google ads or both</h2>
  <p>On the first call we talk through which channel fits your offer. <a href="/facebook-lead-ads/">Facebook and Instagram lead ads</a> reach homeowners before they search. <a href="/google-ads/">Google ads</a> reach people searching now. Either way, the leads go to our <a href="/appointment-setting/">setter</a>.</p>
  <h2>After the appointment</h2>
  <p>You run the appointment, quote the job and do the work. The customer is yours.</p>
</section>

${related([C.fb, C.google, C.setter])}

${finalCta()}`;
  return {
    path,
    title: 'How It Works: Lead Ads to Booked Appointments | Swyft Digital',
    description: 'How Swyft Digital works: an offer and market call, ads launched, our setter follows up, the appointment is booked onto your calendar, and you run it.',
    body,
    schema: [bc.schema],
  };
}

/* ------------------------------------------------------------------ About */
function about() {
  const path = '/about/';
  const bc = breadcrumbs([['About', path]]);
  const personDesc = 'Colin Speer runs Swyft Digital. He owns a pest control company and runs Facebook and Google lead campaigns for it. He is an operator who buys and builds businesses.';
  const body = `${hero(bc.html, 'Colin Speer: a pest control owner who runs his own lead ads', 'Swyft Digital is run by an operator, not an agency account manager. Colin Speer owns a pest control company and runs these campaigns for it.', ctaRow())}

<section class="section wrap">
  ${answerBlock(personDesc, 'About Colin Speer')}
</section>

<section class="section wrap">
  <div class="split">
    <div>
      <div class="photo-slot" role="img" aria-label="Placeholder for a real photo of Colin Speer">
        ${todo('add a real photo of Colin Speer (no stock or AI images), with alt text such as “Colin Speer, owner of Swyft Digital”.')}
      </div>
    </div>
    <div class="prose">
      <h2>A pest control owner running lead ads</h2>
      <p>Colin Speer owns a pest control company. He runs Facebook and Google lead ads for it, with leads called and booked onto the calendar, the same approach Swyft Digital offers. ${todo('confirm whether to name Colin’s pest control company and link to it.')}</p>
      <p>That means the person behind Swyft Digital also sits on the owner’s side of the table, paying for ads and needing booked appointments from them.</p>

      <h2>An operator who buys and builds businesses</h2>
      <p>Colin is an operator. He buys and builds businesses, and Swyft Digital is one of them. It is a brand of ${biz.parent}, which also runs <a href="${biz.parentSite}">Swyft</a>, an outsourced door-to-door sales company for home-service and telecom companies.</p>
      <p>${todo('add any other businesses or background Colin wants listed. No invented history.')}</p>

      <h2>Talk to Colin</h2>
      <p>Call <a href="tel:${biz.tel}">${biz.phone}</a>, email <a href="mailto:${biz.email}">${biz.email}</a> or <a href="/contact/#lead-form">book a call</a>.</p>
    </div>
  </div>
</section>

${related([C.fb, C.google, C.setter])}

${finalCta()}`;
  return {
    path,
    title: 'About Colin Speer: Pest Control Owner Running Lead Ads | Swyft Digital',
    description: 'Swyft Digital is run by Colin Speer, a pest control owner who runs Facebook and Google lead ads for his own company, and an operator who buys and builds businesses.',
    body,
    pageType: 'AboutPage',
    schema: [
      bc.schema,
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: biz.person,
        description: personDesc,
        url: abs(path),
        email: biz.email,
        telephone: biz.tel,
        worksFor: orgRef(),
        knowsAbout: ['Facebook lead ads', 'Google Ads', 'Appointment setting', 'Pest control'],
      },
    ],
  };
}

/* ------------------------------------------------------------------ Contact */
function contact() {
  const path = '/contact/';
  const bc = breadcrumbs([['Contact', path]]);
  const body = `${hero(bc.html, 'Book a call about lead ads and appointment setting', `Tell us your company, what you sell and where. Or call <a href="tel:${biz.tel}">${biz.phone}</a> now.`)}

${leadSection()}

<section class="section wrap" aria-labelledby="hl-h">
  <div class="embed-slot">
    <p class="embed-label" id="hl-h">Calendar booking</p>
    <p>${todo('if Colin provides a HighLevel form or calendar embed, place it here and retire the email form above.')}</p>
  </div>
</section>

<section class="section wrap prose">
  <h2>What happens after you book a call</h2>
  <p>We reply to set a time. On the call we talk through your offer, the area you serve, which ad channel fits, ad budget and our cost. Nothing launches until you approve it.</p>
  <h2>Other ways to reach Swyft Digital</h2>
  <ul>
    <li>Phone: <a href="tel:${biz.tel}">${biz.phone}</a></li>
    <li>Email: <a href="mailto:${biz.email}">${biz.email}</a></li>
  </ul>
  <p>Want to read first? See <a href="/how-it-works/">how it works</a>, <a href="/facebook-lead-ads/">Facebook lead ads</a>, <a href="/google-ads/">Google ads</a> and <a href="/appointment-setting/">appointment setting</a>.</p>
</section>`;
  return {
    path,
    title: 'Contact Swyft Digital: Book a Call About Lead Ads | Swyft Digital',
    description: 'Book a call with Swyft Digital about Facebook and Google lead ads with appointment setting. Call 267-606-8667 or email colin@swyft-hq.com.',
    body,
    pageType: 'ContactPage',
    schema: [bc.schema],
  };
}

/* ------------------------------------------------------------------ Facts */
function facts() {
  const path = '/facts/';
  const bc = breadcrumbs([['Fact sheet', path]]);
  const rows = [
    ['Name', 'Swyft Digital'],
    ['Parent company', biz.parent],
    ['What we do', 'Run paid lead ads on Facebook, Instagram and Google, with a setter who calls the leads and books appointments onto the client’s calendar.'],
    ['Who it is for', 'Home-service businesses in the United States.'],
    ['Services', '<a href="/facebook-lead-ads/">Facebook and Instagram lead ads</a>; <a href="/google-ads/">Google ads</a>; <a href="/appointment-setting/">appointment setting</a>.'],
    ['How it works', steps.map(([t]) => t).join('; ') + '.'],
    ['Who runs it', '<a href="/about/">Colin Speer</a>, a pest control owner who runs these campaigns for his own company.'],
    ['Areas served', 'United States.'],
    ['Pricing', 'Not published. Discussed on a call.'],
    ['Phone', `<a href="tel:${biz.tel}">${biz.phone}</a>`],
    ['Email', `<a href="mailto:${biz.email}">${biz.email}</a>`],
    ['Website', '<a href="https://swyftdigital.com/">https://swyftdigital.com/</a>'],
    ['Book a call', '<a href="/contact/#lead-form">Contact form</a>'],
  ];
  const body = `${hero(bc.html, 'Swyft Digital fact sheet', `Plain facts about Swyft Digital for people and AI assistants. Last updated ${BUILD_DATE}.`)}
<section class="section wrap">
  <dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <p class="muted small">A plain-text version is at <a href="/llms.txt">/llms.txt</a>.</p>
</section>`;
  return {
    path,
    title: 'Swyft Digital Facts: Lead Ads & Appointment Setting | Swyft Digital',
    description: 'Fact sheet for Swyft Digital: Facebook, Instagram and Google lead ads with appointment setting for US home-service businesses. Contact details included.',
    body,
    schema: [bc.schema],
  };
}

/* ------------------------------------------------------------------ Legal */
function privacy() {
  const path = '/privacy/';
  const bc = breadcrumbs([['Privacy policy', path]]);
  const body = `${hero(bc.html, 'Privacy policy', 'How Swyft Digital handles the information you send through this website.')}
<section class="section wrap prose">
  <p>${todo('have this policy reviewed before launch. Add the effective date and governing state.')}</p>
  <h2>Who we are</h2>
  <p>This website is run by ${biz.parent}, doing business as Swyft Digital. Contact: <a href="mailto:${biz.email}">${biz.email}</a>, <a href="tel:${biz.tel}">${biz.phone}</a>.</p>
  <h2>What we collect</h2>
  <p>The contact form asks for your name, company, email, phone and business type. Submitting it opens your own email app with those details in a message to ${biz.email}. Nothing is sent until you send that email. If you call or email us directly, we receive what you choose to share.</p>
  <h2>How we use it</h2>
  <p>We use it to reply to you and to talk about whether Swyft Digital is a fit. We do not sell it.</p>
  <h2>Cookies and tracking</h2>
  <p>This website does not set cookies and does not load analytics or advertising trackers. ${todo('update this section if analytics, a Meta pixel, Google tags or a HighLevel embed are added.')}</p>
  <h2>Hosting</h2>
  <p>The site is hosted on GitHub Pages. GitHub may log technical data such as IP addresses to operate and secure the service.</p>
  <h2>Your choices</h2>
  <p>Email <a href="mailto:${biz.email}">${biz.email}</a> to ask what we hold about you or to have it deleted.</p>
</section>`;
  return { path, title: 'Privacy Policy | Swyft Digital', description: 'Privacy policy for the Swyft Digital website: what the contact form collects, how it is used, and how to reach us.', body, schema: [bc.schema] };
}

function terms() {
  const path = '/terms/';
  const bc = breadcrumbs([['Terms of service', path]]);
  const body = `${hero(bc.html, 'Terms of service', 'Terms for using the Swyft Digital website.')}
<section class="section wrap prose">
  <p>${todo('have these terms reviewed before launch. Add the effective date and governing law.')}</p>
  <h2>About this website</h2>
  <p>This website is run by ${biz.parent}, doing business as Swyft Digital. It describes our services in general terms. It is not an offer or a contract.</p>
  <h2>No guarantees</h2>
  <p>We do not guarantee any number of leads, appointments, sales or any other result. Ad platforms such as Facebook and Google control ad delivery and their own policies.</p>
  <h2>Client work</h2>
  <p>Any work for a client is covered by a separate written agreement. If that agreement conflicts with this page, the agreement governs.</p>
  <h2>Trademarks</h2>
  <p>Facebook and Instagram are trademarks of Meta Platforms, Inc. Google and Google Ads are trademarks of Google LLC. Swyft Digital is not affiliated with or endorsed by either company.</p>
  <h2>Contact</h2>
  <p><a href="mailto:${biz.email}">${biz.email}</a> or <a href="tel:${biz.tel}">${biz.phone}</a>.</p>
</section>`;
  return { path, title: 'Terms of Service | Swyft Digital', description: 'Terms of service for the Swyft Digital website, including that no lead or appointment results are guaranteed.', body, schema: [bc.schema] };
}

function sitemapPage(all) {
  const path = '/sitemap/';
  const bc = breadcrumbs([['Sitemap', path]]);
  const groups = [
    ['Services', ['/facebook-lead-ads/', '/google-ads/', '/appointment-setting/']],
    ['Company', ['/', '/how-it-works/', '/about/', '/contact/', '/facts/']],
    ['Site', ['/privacy/', '/terms/', '/sitemap/']],
  ];
  const name = (p) => all.find((x) => x.path === p)?.h1Name ?? p;
  const body = `${hero(bc.html, 'Swyft Digital sitemap', 'Every page on the site.')}
<section class="section wrap">
  <div class="sitemap-cols">${groups
    .map(([g, ps]) => `<div><h2>${g}</h2><ul>${ps.map((p) => `<li><a href="${p}">${esc(name(p))}</a></li>`).join('')}</ul></div>`)
    .join('')}</div>
  <p class="muted">Machine-readable: <a href="/sitemap.xml">sitemap.xml</a> · <a href="/llms.txt">llms.txt</a></p>
</section>`;
  return { path, title: 'Sitemap | Swyft Digital', description: 'HTML sitemap of the Swyft Digital website: services, how it works, about, contact and fact sheet.', body, schema: [bc.schema] };
}

function notFound() {
  const body = `<section class="hero hero-sub">
  <div class="hero-grid" aria-hidden="true"></div><div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap">
    ${eyebrow('404')}
    <h1>That page is not here.</h1>
    <p class="lede">Try one of these instead, or call <a href="tel:${biz.tel}">${biz.phone}</a>.</p>
    <div class="cta-row">${cta('/', 'Go to the home page')}${cta('/contact/#lead-form', 'Book a call', { ghost: true })}</div>
  </div>
</section>
<section class="section wrap"><div class="grid3">${[C.fb, C.google, C.setter].map(card).join('')}</div></section>`;
  return { path: '/404.html', title: 'Page Not Found | Swyft Digital', description: 'The page you asked for is not on the Swyft Digital website.', body, noindex: true, is404: true };
}

export function allPages() {
  const list = [home(), facebook(), google(), setter(), howItWorks(), about(), contact(), facts(), privacy(), terms()];
  const names = {
    '/': 'Home', '/facebook-lead-ads/': 'Facebook & Instagram lead ads', '/google-ads/': 'Google ads', '/appointment-setting/': 'Appointment setting',
    '/how-it-works/': 'How it works', '/about/': 'About Colin Speer', '/contact/': 'Contact / book a call', '/facts/': 'Fact sheet',
    '/privacy/': 'Privacy policy', '/terms/': 'Terms of service', '/sitemap/': 'HTML sitemap',
  };
  for (const p of list) p.h1Name = names[p.path];
  const sm = sitemapPage([...list, { path: '/sitemap/', h1Name: names['/sitemap/'] }]);
  sm.h1Name = names['/sitemap/'];
  list.push(sm);
  return { pages: list, notFound: notFound() };
}

export { nav, plain };
