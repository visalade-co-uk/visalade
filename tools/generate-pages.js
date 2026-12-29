// Generates all supporting pages (31 destination landing pages, the 6-page Spain
// flagship cluster, 3 legal pages, the private lead inbox, robots.txt and sitemap.xml)
// for "The Visa Desk". Run with: node tools/generate-pages.js
const fs = require('fs');
const path = require('path');
const { spainCluster, HUB } = require('./spain-pages');
const root = path.join(__dirname, '..');
const SITE = 'https://www.visalade.co.uk';

const schengen = [
  ['Austria','at','VFS Global','Austrian consulate','central','Vienna is the main Austrian consulate route for UK applicants; TLScontact/VFS slots are released weekly and vanish quickly in summer.'],
  ['Belgium','be','TLScontact','Belgian consulate','western','Belgium applications from London are handled through TLScontact with a strict main-destination check when combining Benelux trips.'],
  ['Bulgaria','bg','VFS Global','Bulgarian consulate','central','Bulgarian Schengen applications are submitted via VFS Global; evidence of sufficient funds and UK status is checked closely.'],
  ['Croatia','hr','VFS Global','Croatian consulate','southern','Croatia joined Schengen fully in 2023; short-stay applications now follow standard €90 consular fees and VFS biometric booking.'],
  ['Czechia','cz','VFS Global','Czech consulate','central','Prague consulate applications run through VFS Global; UK eVisa share codes and 3-month statements are required.'],
  ['Denmark','dk','VFS Global','Danish consulate','nordic','Denmark uses VFS Global in the UK, with Nordic multi-entry requests assessed under the Schengen cascade rules.'],
  ['Estonia','ee','VFS Global','Estonian consulate','nordic','Estonian short-stay applications are lodged through VFS Global with a tailored itinerary for Baltic routes.'],
  ['Finland','fi','VFS Global','Finnish consulate','nordic','Finnish consulate applications are processed via VFS Global; winter and summer peak slots should be booked early.'],
  ['France','fr','TLScontact','France-Visas & TLScontact','western','France is the UK’s busiest Schengen route: France-Visas online form plus TLScontact biometric centres in London, Manchester and Edinburgh.'],
  ['Germany','de','VFS Global','German consulate','western','German applications from the UK go through VFS Global, with close scrutiny of invitation letters, sponsor documents and travel purpose.'],
  ['Greece','gr','VFS Global','Greek consulate','southern','Greek Schengen slots are monitored across VFS UK centres and are in highest demand ahead of island-season departures.'],
  ['Hungary','hu','VFS Global','Hungarian consulate','central','Hungarian visa applications are submitted through VFS Global with full bank statement and UK eVisa verification.'],
  ['Iceland','is','VFS Global','Icelandic consulate','nordic','Iceland short-stay applications are lodged via VFS Global, with €30,000 Schengen insurance mandatory for the whole trip.'],
  ['Italy','it','VFS Global','Italian consulate','southern','Italy routes run through VFS Global London and Manchester; multi-city Italian itineraries need a precise night-by-night breakdown.'],
  ['Latvia','lv','VFS Global','Latvian consulate','nordic','Latvian Schengen applications are handled by VFS Global in the UK, including family-visit and business routes.'],
  ['Liechtenstein','li','VFS Global','Swiss representation','central','Liechtenstein has no UK consulate; applications are represented through the Swiss mission and submitted via TLScontact/VFS.'],
  ['Lithuania','lt','VFS Global','Lithuanian consulate','nordic','Lithuanian short-stay applications are submitted through VFS Global with proof of UK residency and travel funds.'],
  ['Luxembourg','lu','VFS Global','Luxembourg consulate','western','Luxembourg applications from the UK go via VFS Global, with main-destination checks for Benelux itineraries.'],
  ['Malta','mt','VFS Global','Maltese consulate','southern','Malta Schengen applications use VFS Global UK centres; UK eVisa share codes are required for non-British passport holders.'],
  ['Netherlands','nl','VFS Global','Dutch consulate','western','Dutch Schengen applications are submitted via VFS Global, where exact travel dates and accommodation proof are strictly checked.'],
  ['Norway','no','VFS Global','Norwegian consulate','nordic','Norway is in Schengen but not the EU; UK applicants book VFS biometrics for short-stay and family visits.'],
  ['Poland','pl','VFS Global','Polish consulate','central','Polish Schengen routes run through VFS Global with strong document checks on UK residence and sponsor ties.'],
  ['Portugal','pt','VFS Global','Portuguese consulate','southern','Portugal applications are submitted via VFS Global; peak summer slots fill weeks ahead of travel.'],
  ['Romania','ro','VFS Global','Romanian consulate','central','Romania now issues Schengen short-stay visas through VFS Global in the UK under standard EU rules.'],
  ['Slovakia','sk','VFS Global','Slovak consulate','central','Slovak Schengen applications go via VFS Global, with invitation or hotel confirmation required at lodgement.'],
  ['Slovenia','si','VFS Global','Slovenian consulate','central','Slovenian short-stay applications are handled by VFS Global and pair well with Alpine multi-country itineraries.'],
  ['Spain','es','BLS International','Spanish consulate','southern','Spain uses BLS International in the UK; applications require exact main-destination mapping for multi-country trips.'],
  ['Sweden','se','VFS Global','Swedish consulate','nordic','Swedish applications are lodged via VFS Global, with proof of funds and UK status reviewed closely.'],
  ['Switzerland','ch','TLScontact','Swiss consulate','western','Switzerland uses TLScontact in the UK and requires €30,000 medical insurance covering all Schengen states.'],
];

const main = [
  {
    name: 'United States (USA)', slug: 'usa-visa', flag: 'us', centre: 'US Embassy / Consulate',
    title: 'USA Visa from the UK | B1/B2 & F1 Prep | Visalade',
    intro: 'Prepare your US visa application from the UK with a named specialist. DS-160 review, appointment guidance, financial and home-ties assessment, and interview briefing.',
    note: 'DS-160 accuracy and a clear home-ties narrative are the two factors that matter most at a London or Belfast US Embassy interview.',
    subtypes: ['B1/B2 Visitor & Business Visas','F1 Student Visa','H1B / Work Visa','J1 Exchange Visitor'],
    checks: ['DS-160 form completion & cross-check','Interview scheduling & fee guidance','Home-ties, sponsor & financial review','Tailored interview briefing']
  },
  {
    name: 'Canada', slug: 'canada-visa', flag: 'ca', centre: 'IRCC / VFS Global',
    title: 'Canada Visa from the UK | Visitor & Study | Visalade',
    intro: 'Prepare your Canadian TRV, study permit or work permit from the UK with a named specialist. IRCC form accuracy, proof of funds review and biometrics guidance.',
    note: 'IRCC asks for a coherent letter of explanation tying together funds, UK residency and your reason for travel.',
    subtypes: ['Visitor Visa (TRV)','Study Permit','Work Permit','Super Visa'],
    checks: ['IRCC portal & application form completion','Proof of funds & ties assessment','Biometrics appointment guidance','Letter of explanation drafting']
  },
  {
    name: 'Australia', slug: 'australia-visa', flag: 'au', centre: 'ImmiAccount / Home Affairs',
    title: 'Australia Visa from the UK | 600 & 500 | Visalade',
    intro: 'Prepare your Australian visa application from the UK with a named specialist. ImmiAccount forms, GTE / financial evidence checks and document organisation.',
    note: 'ImmiAccount submissions are evidence-led: every claim in your form must be backed by a matching document.',
    subtypes: ['Visitor Visa Subclass 600','Student Visa Subclass 500','Skilled & Work Pathways','Parent & Family Visas'],
    checks: ['ImmiAccount form & document upload prep','Genuine Entry / GTE evidence review','Financial & health insurance check','Biometrics & submission support']
  }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (name, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
const brandMark = `<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#E6402B"/><path d="M14 14h10l8 24 8-24h10L37 52H27z" fill="#FFFFFF"/></svg>`;
const CSP = "default-src 'self'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self' https:; form-action 'self'; base-uri 'self'; object-src 'none'; frame-src 'none'";
const FAVICONS = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23E6402B'/%3E%3Cpath d='M14 14h10l8 24 8-24h10L37 52H27z' fill='%23fff'/%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">`;

function head({ title, desc, file = '', jsonLd = '', noindex = false, extra = '', ogImage = 'assets/og-image.png' }) {
  const canonical = file === 'index.html' || !file ? SITE + '/' : SITE + '/' + file;
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#E6402B">
${noindex ? '<meta name="robots" content="noindex,nofollow">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
${noindex ? '' : `<meta property="og:type" content="website">
<meta property="og:site_name" content="Visalade">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/${ogImage}">`}
<meta http-equiv="Content-Security-Policy" content="${CSP}">
${FAVICONS}
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="style.css">${extra}
${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body id="top">`;
}

function header() {
  return `<div class="utility-bar"><div class="container utility-inner">
<span>${ico('clock')} Mon–Sat 9:00–18:00 UK Time</span><span class="utility-sep">/</span>
<span>${ico('shield-halved')} Named UK Specialist</span><span class="utility-sep">/</span>
<span>${ico('phone')} <a href="tel:+447853641567">+44 7853 641567</a></span></div></div>
<nav class="navbar" id="navbar"><div class="container nav-inner">
<a href="index.html" class="brand">${brandMark}<span>VISALADE<span class="brand-dot">.</span></span></a>
<ul class="nav-links" id="navLinks">
<li><a class="nav-spain" href="${HUB}"><img src="assets/flags/es.svg" alt="" width="18" height="12"> Spain Visa</a></li>
<li><a href="index.html#destinations">Destinations</a></li>
<li><a href="index.html#packages">Pricing</a></li>
<li><a href="index.html#process">How It Works</a></li>
<li><a href="index.html#faq">FAQ</a></li>
<li><a href="terms-and-conditions.html">Legal</a></li></ul>
<div class="nav-actions"><a class="wa-link" href="https://wa.me/447853641567" target="_blank" rel="noopener noreferrer">${ico('whatsapp')} <span>WhatsApp</span></a>
<a class="btn btn-red btn-sm" href="index.html#apply">Free Route Check</a>
<button type="button" class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
</div></div></nav>`;
}

function breadcrumbs(label, extraTrail = '') {
  return `<nav class="breadcrumbs container" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span>${extraTrail}<span>${esc(label)}</span></nav>`;
}

function footer() {
  return `<footer class="footer"><div class="container"><div class="footer-grid">
<div class="footer-brand"><a href="index.html" class="brand">${brandMark}<span>VISALADE<span class="brand-dot">.</span></span></a>
<p>Visalade Limited is a private travel and visa assistance consultancy registered in England &amp; Wales. <strong>Not affiliated with any government, embassy or consulate.</strong></p></div>
<div><h4>Popular Destinations</h4><ul><li><a href="spain-schengen-visa.html"><strong>Spain Schengen Visa</strong></a></li><li><a href="spain-visa-requirements.html">Spain Visa Requirements</a></li><li><a href="spain-visa-appointment.html">Spain BLS Appointment</a></li><li><a href="france-schengen-visa.html">France Schengen Visa</a></li><li><a href="italy-schengen-visa.html">Italy Schengen Visa</a></li><li><a href="usa-visa.html">USA Visa</a></li></ul></div>
<div><h4>Company &amp; Legal</h4><ul><li><a href="index.html#packages">Packages &amp; Fixed Pricing</a></li><li><a href="index.html#requirements">Document Checklist</a></li><li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li><li><a href="refund-policy.html">Refund &amp; Cancellation Policy</a></li><li><a href="privacy-policy.html">Privacy Policy (UK GDPR)</a></li></ul></div>
<div><h4>Contact</h4><ul><li><a href="tel:+447853641567">${ico('phone')} +44 7853 641567</a></li><li><a href="mailto:info@visalade.co.uk">${ico('envelope')} info@visalade.co.uk</a></li><li>Mon–Sat 9:00–18:00 UK Time</li></ul></div></div>
<div class="footer-bottom"><span>© 2026 Visalade Limited (visalade.co.uk). All rights reserved.</span><div class="footer-links"><a href="terms-and-conditions.html">Terms</a><a href="refund-policy.html">Refund Policy</a><a href="privacy-policy.html">Privacy</a></div></div></div></footer>
<a class="wa-float" href="https://wa.me/447853641567" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${ico('whatsapp')}<span>Ask a Specialist</span></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="script.js"></script>
</body></html>`;
}

function landingJsonLd(p, file, title, desc) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: title,
        description: desc,
        serviceType: p.subtypes ? `${p.name} Visa Preparation` : `${p.name} Schengen Visa Preparation`,
        provider: {
          '@type': 'LegalService',
          name: 'Visalade Limited',
          url: SITE + '/',
          telephone: '+44 7853 641567',
          email: 'info@visalade.co.uk',
          address: { '@type': 'PostalAddress', streetAddress: '71–75 Shelton Street, Covent Garden', addressLocality: 'London', postalCode: 'WC2H 9JQ', addressCountry: 'GB' },
          areaServed: { '@type': 'Country', name: 'United Kingdom' }
        },
        offers: { '@type': 'Offer', priceCurrency: 'GBP', price: '99', description: 'Consultancy and preparation services from £99. Official government fees charged separately.' },
        url: SITE + '/' + file
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: p.name, item: SITE + '/' + file }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: `Do I pay anything to start my ${p.name} visa enquiry?`, acceptedAnswer: { '@type': 'Answer', text: 'No. Your route check is free and nothing is charged until a named Visalade specialist confirms your route, dates and chosen package. Official embassy fees and appointment centre charges are paid separately at official cost.' } },
          { '@type': 'Question', name: `Does using Visalade guarantee a ${p.name} visa?`, acceptedAnswer: { '@type': 'Answer', text: 'No. Visa decisions rest solely with the issuing authority. Visalade Limited is a private consultancy and prepares, verifies and organises your application with reasonable care and skill.' } }
        ]
      }
    ]
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function landingPage(p, file) {
  const isMain = Boolean(p.subtypes);
  const h1 = isMain ? `${p.name} Visa from the UK` : `${p.name} Schengen Visa from the UK`;
  const title = isMain ? p.title : `${p.name} Schengen Visa from the UK | Visalade`;
  const desc = isMain
    ? `${p.name} visa preparation for UK residents: forms, document audit and appointment support from £99. Free route check.`
    : `${p.name} Schengen visa preparation for UK residents. ${p.centre} slot support, document audit & cover letter from £99. Free route check.`;
  const intro = isMain ? p.intro :
    `Apply for your ${p.name} Schengen visa from the UK with a named Visalade specialist. We verify your main-destination consulate, monitor ${p.centre} biometric slots, audit your documents line by line and prepare your tailored cover letter.`;
  const centre = isMain ? p.centre : `${p.centre} · ${p.name} route`;
  const bullets = isMain ? p.checks : [
    `${p.centre} biometric slot monitoring & booking`,
    'UK eVisa share code & 3-month bank statement audit',
    'Official consular application form completion',
    'Tailored cover letter, itinerary & €30k insurance check'
  ];
  const chips = isMain
    ? p.subtypes.map(s => `<li>${esc(s)}</li>`).join('')
    : '<li>Tourist / Holiday</li><li>Business / Conference</li><li>Visiting Family or Friends</li><li>Cultural / Sports Event</li><li>Airport Transit</li>';

  return `${head({ title, desc, file, jsonLd: landingJsonLd(p, file, title, desc) })}
${header()}
${breadcrumbs(h1)}
<div class="page-hero"><div class="container"><span class="kicker">UK Residents · ${esc(centre)}</span><h1>${esc(h1)}</h1><p>${esc(intro)}</p></div></div>
<div class="container landing-layout">
  <div class="landing-copy reveal">
    <img class="landing-flag" src="assets/flags/${p.flag}.svg" alt="${esc(p.name)} flag" width="96" height="64">
    <span class="pill pill-red">Free Route Check · Nothing Charged Today</span>
    <h2>Visa categories we prepare</h2>
    <ul>${chips}</ul>
    <h2>Included concierge verification</h2>
    <ul>${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
    <h2>${esc(p.name)} route notes</h2>
    <p>${esc(p.note)}</p>
    <h2>Fixed, transparent pricing</h2>
    <p>Visa Slot Booking <strong>£99</strong> · Full Visa Preparation <strong>£165</strong> (most popular) · Urgent / Priority Concierge <strong>£250</strong> per applicant. Official embassy fees and VFS / TLScontact / BLS centre charges are paid separately at official cost. <a href="index.html#packages">Compare packages</a>.</p>
    <p style="font-size:.78rem">Visalade Limited is a private consultancy registered in England &amp; Wales and is not affiliated with any government, embassy, consulate or visa application centre. Visa decisions rest solely with the issuing authority.</p>
  </div>
  <div class="landing-form-card reveal delay-1">
    <span class="pill pill-green"><span class="pulse"></span> 20-Second Form</span>
    <h2 style="font-size:1.8rem;margin:.9rem 0 .4rem">Start Your ${esc(p.name)} Application</h2>
    <p style="font-size:.85rem;opacity:.92;margin-bottom:1.3rem">A named Visalade specialist will confirm your route, current slots and document checklist.</p>
    <form class="lead-form" id="landingLeadForm" novalidate method="post" action="">
      <input type="hidden" name="source" value="Landing Page: ${esc(p.name)}">
      <input type="hidden" name="destination" value="${esc(p.name)}">
      <div class="hp-field" aria-hidden="true"><label for="lpWebsite">Leave this field empty</label><input id="lpWebsite" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="field"><label>Destination</label><input type="text" value="${esc(p.name)}" readonly style="background:var(--white);font-weight:700"></div>
      <div class="field"><label>Visa purpose <span>*</span></label>
        <div class="chip-group" data-chip-group>
          <button type="button" class="chip is-selected" aria-pressed="true" data-value="Tourism / Holiday">Tourism</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Business / Conference">Business</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Visiting Family or Friends">Family</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Study">Study</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Work">Work</button>
        </div>
        <input type="hidden" name="purpose" value="Tourism / Holiday">
      </div>
      <div class="field"><label for="lpName">Full name (as on passport) <span>*</span></label><input id="lpName" name="name" type="text" autocomplete="name" maxlength="100" placeholder="Your full name" required></div>
      <div class="field"><label for="lpPhone">WhatsApp / Mobile <span>*</span></label><input id="lpPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="+44 7…" required></div>
      <div class="field"><label for="lpEmail">Email address <span>*</span></label><input id="lpEmail" name="email" type="email" autocomplete="email" maxlength="150" placeholder="you@example.com" required></div>
      <label class="consent"><input type="checkbox" name="consent" required><span>I agree to Visalade Limited contacting me about my visa enquiry under the <a href="privacy-policy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="terms-and-conditions.html" target="_blank" rel="noopener noreferrer">Terms</a>. I understand Visalade is a private consultancy and not affiliated with any embassy or government body.</span></label>
      <button type="submit" class="btn btn-ink btn-block btn-lg">Submit Enquiry — Free Route Check ${ico('arrow-right', 'ico-arrow')}</button>
      <p class="form-foot">${ico('lock')} No payment taken today · Replies Mon–Sat 9:00–18:00 UK</p>
      <a class="wa-inline" style="justify-content:center" href="https://wa.me/447853641567?text=${encodeURIComponent('Hello Visalade, I would like to check ' + p.name + ' visa availability.')}" target="_blank" rel="noopener noreferrer">${ico('whatsapp')} Or message an adviser on WhatsApp</a>
    </form>
  </div>
</div>
${footer()}`;
}

/* ---------- Spain flagship cluster ---------- */
function spainJsonLd(p) {
  const trail = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
    ...(p.hub ? [] : [{ '@type': 'ListItem', position: 2, name: 'Spain Schengen Visa', item: SITE + '/' + HUB }]),
    { '@type': 'ListItem', position: p.hub ? 2 : 3, name: p.h1, item: SITE + '/' + p.file }
  ];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: p.h1,
        description: p.desc,
        serviceType: 'Spain Schengen Visa Preparation',
        provider: {
          '@type': 'LegalService',
          name: 'Visalade Limited',
          url: SITE + '/',
          telephone: '+44 7853 641567',
          email: 'info@visalade.co.uk',
          address: { '@type': 'PostalAddress', streetAddress: '71–75 Shelton Street, Covent Garden', addressLocality: 'London', postalCode: 'WC2H 9JQ', addressCountry: 'GB' },
          areaServed: { '@type': 'Country', name: 'United Kingdom' }
        },
        offers: { '@type': 'Offer', priceCurrency: 'GBP', price: '99', description: 'Consultancy and preparation services from £99. Official Spanish consular fees and BLS International charges are paid separately at official cost.' },
        url: SITE + '/' + p.file
      },
      { '@type': 'BreadcrumbList', itemListElement: trail },
      {
        '@type': 'FAQPage',
        mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
      }
    ]
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function spainSection(sec) {
  const paras = (sec.paras || []).map(t => `<p>${t}</p>`).join('\n    ');
  const bullets = sec.bullets
    ? `<ul class="check-list">${sec.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`
    : '';
  const table = sec.table
    ? `<div class="table-wrap"><table><thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : '';
  return `<section class="spain-block"><h2>${esc(sec.h2)}</h2>\n    ${paras}\n    ${bullets}\n    ${table}</section>`;
}

function spainPage(p) {
  const clusterNav = `<nav class="cluster-nav" aria-label="Spain visa guides">${spainCluster.map(c =>
    `<a href="${c.file}"${c.file === p.file ? ' class="is-active" aria-current="page"' : ''}>${esc(c.nav)}</a>`).join('')}</nav>`;
  const metrics = p.metrics
    ? `<div class="spain-metrics">${p.metrics.map(([label, value]) => `<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join('')}</div>`
    : '';
  const related = spainCluster.filter(c => c.file !== p.file)
    .map(c => `<li><a href="${c.file}"><strong>${esc(c.nav)}</strong> →</a></li>`).join('');
  const faqHtml = p.faqs.map(([q, a]) =>
    `<details><summary>${esc(q)}<svg class="ico ico-plus" aria-hidden="true"><use href="assets/icons.svg#plus"/></svg></summary><p>${esc(a)}</p></details>`).join('\n        ');
  const source = p.hub ? 'Spain Flagship Page' : `Spain Guide: ${p.nav}`;

  return `${head({ title: p.title, desc: p.desc, file: p.file, jsonLd: spainJsonLd(p), ogImage: 'assets/og-spain.png' })}
${header()}
${breadcrumbs(p.hub ? 'Spain Schengen Visa' : p.nav, p.hub ? '' : '<a href="' + HUB + '">Spain Schengen Visa</a><span class="sep">/</span>')}
<div class="page-hero spain-hero"><div class="container spain-hero-inner">
  <img class="spain-hero-flag" src="assets/flags/es.svg" alt="Spain flag" width="108" height="72">
  <div><span class="kicker">${esc(p.kicker)}</span><h1>${esc(p.h1)}</h1><p>${esc(p.intro)}</p></div>
</div>${metrics ? `<div class="container">${metrics}</div>` : ''}</div>
${clusterNav}
<div class="container landing-layout">
  <div class="landing-copy spain-copy reveal">
    <div class="spain-topline"><img class="landing-flag" src="assets/flags/es.svg" alt="Spain flag" width="96" height="64"><span class="pill pill-red">${p.hub ? 'Most Requested Route' : 'Spain Visa Guide'}</span></div>
    ${p.sections.map(spainSection).join('\n    ')}
    <h2>Explore the rest of our Spain guides</h2>
    <ul class="spain-related">${related}</ul>
    <p style="font-size:.78rem">Visalade Limited is a private consultancy registered in England &amp; Wales and is not affiliated with the Spanish government, embassy, consulates, BLS International or any visa application centre. Visa decisions rest solely with the issuing authority. Official fees are charged separately at official cost.</p>
  </div>
  <div class="landing-form-card reveal delay-1">
    <span class="pill pill-green"><span class="pulse"></span> 20-Second Form</span>
    <h2 style="font-size:1.8rem;margin:.9rem 0 .4rem">Start Your Spain Application</h2>
    <p style="font-size:.85rem;opacity:.92;margin-bottom:1.3rem">A named Visalade specialist will confirm your Spanish consulate route, current BLS slots and exact document checklist — free of charge.</p>
    <form class="lead-form" id="landingLeadForm" novalidate method="post" action="">
      <input type="hidden" name="source" value="${esc(source)}">
      <input type="hidden" name="destination" value="Spain">
      <div class="hp-field" aria-hidden="true"><label for="lpWebsite">Leave this field empty</label><input id="lpWebsite" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <div class="field"><label>Destination</label><input type="text" value="Spain" readonly style="background:var(--white);font-weight:700"></div>
      <div class="field"><label>Visa purpose <span>*</span></label>
        <div class="chip-group" data-chip-group>
          <button type="button" class="chip is-selected" aria-pressed="true" data-value="Tourism / Holiday">Tourism</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Business / Conference">Business</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Visiting Family or Friends">Family</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Study">Study</button>
          <button type="button" class="chip" aria-pressed="false" data-value="Work">Work</button>
        </div>
        <input type="hidden" name="purpose" value="Tourism / Holiday">
      </div>
      <div class="field"><label for="lpName">Full name (as on passport) <span>*</span></label><input id="lpName" name="name" type="text" autocomplete="name" maxlength="100" placeholder="Your full name" required></div>
      <div class="field"><label for="lpPhone">WhatsApp / Mobile <span>*</span></label><input id="lpPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="+44 7…" required></div>
      <div class="field"><label for="lpEmail">Email address <span>*</span></label><input id="lpEmail" name="email" type="email" autocomplete="email" maxlength="150" placeholder="you@example.com" required></div>
      <label class="consent"><input type="checkbox" name="consent" required><span>I agree to Visalade Limited contacting me about my visa enquiry under the <a href="privacy-policy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="terms-and-conditions.html" target="_blank" rel="noopener noreferrer">Terms</a>. I understand Visalade is a private consultancy and not affiliated with any embassy or government body.</span></label>
      <button type="submit" class="btn btn-ink btn-block btn-lg">Submit Enquiry — Free Route Check ${ico('arrow-right', 'ico-arrow')}</button>
      <p class="form-foot">${ico('lock')} No payment taken today · Replies Mon–Sat 9:00–18:00 UK</p>
      <a class="wa-inline" style="justify-content:center" href="https://wa.me/447853641567?text=${encodeURIComponent('Hello Visalade, I would like to check Spain Schengen visa availability.')}" target="_blank" rel="noopener noreferrer">${ico('whatsapp')} Or message a Spain specialist on WhatsApp</a>
    </form>
  </div>
</div>
<div class="container spain-faq-wrap">
  <div class="faq-layout">
    <div class="faq-intro reveal">
      <span class="kicker">Spain Visa FAQ</span>
      <h2>Answers before<br><em>you apply.</em></h2>
      <p>Everything UK applicants ask us about Spain Schengen visas. Still unsure? Send the 20-second form and we will confirm your exact route free of charge.</p>
      <a class="btn btn-red" href="#landingLeadForm">Free Spain Route Check ${ico('arrow-right', 'ico-arrow')}</a>
    </div>
    <div class="accordion reveal delay-1">
        ${faqHtml}
    </div>
  </div>
</div>
${footer()}`;
}

const legalMeta = {
  'terms-and-conditions.html': ['Terms & Conditions | Visalade Limited', 'Terms and Conditions of Visalade Limited, private UK travel and visa assistance consultancy.', 'Legal'],
  'privacy-policy.html': ['Privacy Policy | Visalade Limited', 'UK GDPR Privacy Policy of Visalade Limited, private UK visa assistance consultancy.', 'UK GDPR'],
  'refund-policy.html': ['Refund & Cancellation Policy | Visalade Limited', 'Refund and cancellation policy of Visalade Limited, private UK visa assistance consultancy.', 'Consumer Rights']
};

function legalPage(file) {
  const [title, desc, kicker] = legalMeta[file];
  const src = fs.readFileSync(path.join(root, file), 'utf8');
  let body = (src.match(/<div class="legal-body">([\s\S]*?)<\/div>\s*<footer/) || [])[1];
  if (!body) throw new Error('Could not extract legal body from ' + file);
  body = body.replace(/(<a\b[^>]*target="_blank")(?!\s+rel=)/g, '$1 rel="noopener noreferrer"');
  const h1 = title.split(' | ')[0];
  return `${head({ title, desc, file })}
${header()}
${breadcrumbs(h1)}
<div class="page-hero"><div class="container"><span class="kicker">${esc(kicker)}</span><h1>${esc(h1)}</h1><p>Last updated: 2026 · Visalade Limited, registered in England &amp; Wales.</p></div></div>
<div class="legal-body">${body}</div>
${footer()}`;
}

function leadsPage() {
  return `${head({ title: 'Lead Inbox | Visalade', desc: 'Private admin lead inbox.', file: 'leads.html', noindex: true, extra: '\n<style>\n.inbox-bar{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:1.5rem}\n.inbox-search{padding:.65rem .85rem;border:2px solid var(--ink);background:var(--white);min-width:260px;font-size:.88rem;outline:none}\n.inbox-actions{display:flex;gap:.6rem;flex-wrap:wrap}\n.inbox-table{width:100%;min-width:860px}\n.inbox-empty{text-align:center;padding:4rem 1rem;color:var(--muted);font-weight:600}\n.badge{display:inline-block;background:var(--ink);color:var(--white);padding:.22rem .5rem;font-family:var(--mono);font-size:.7rem;font-weight:700}\n.setup-note{background:var(--white);border:2px solid var(--ink);border-left:6px solid var(--red);padding:1.1rem 1.3rem;margin-bottom:2rem;font-size:.85rem;color:var(--muted);box-shadow:4px 4px 0 var(--ink)}\n.setup-note code{background:var(--ink);color:var(--red);padding:.12rem .4rem;font-family:var(--mono);font-size:.82rem}\n.setup-note strong{color:var(--ink)}\n</style>' })}
<nav class="navbar"><div class="container nav-inner">
<a href="index.html" class="brand">${brandMark}<span>VISALADE<span class="brand-dot">.</span></span></a>
<ul class="nav-links"><li><a href="index.html">Website</a></li><li><a href="index.html#destinations">Destinations</a></li></ul>
<div class="nav-actions"><a class="btn btn-red btn-sm" href="index.html#apply">Free Route Check</a></div></div></nav>
<div class="page-hero"><div class="container"><span class="kicker">Private / Admin</span><h1>Lead Inbox</h1><p>Enquiries captured on this browser. Connect a live endpoint in <code>script.js</code> (LEAD_ENDPOINT) to deliver every lead directly to your email or CRM.</p></div></div>
<div class="container" style="padding:3rem 0 5rem">
  <div class="setup-note"><strong>Going live:</strong> Open <code>script.js</code>, set <code>LEAD_ENDPOINT</code> to your Formspree / Web3Forms / Make / Zapier webhook URL. Leads are posted as JSON and also saved here as a backup. See <code>README.md</code> for a 2-minute setup guide.</div>
  <div class="inbox-bar">
    <div><span class="kicker kicker-dark">Captured Enquiries</span><h2 style="color:var(--ink);font-size:2rem;margin-top:.3rem"><span id="leadCount">0</span> leads</h2></div>
    <div class="inbox-actions">
      <input class="inbox-search" id="leadSearch" type="search" placeholder="Filter by name, destination, email…" aria-label="Filter leads">
      <button type="button" class="btn btn-ink btn-sm" id="exportCsv">${ico('file-circle-check')} Export CSV</button>
      <button type="button" class="btn btn-white btn-sm" id="clearLeads">${ico('xmark')} Clear</button>
    </div>
  </div>
  <div class="table-wrap" id="leadTableWrap">
    <table class="inbox-table">
      <thead><tr><th>Ref</th><th>Date</th><th>Name</th><th>Email</th><th>Phone</th><th>Destination</th><th>Purpose</th><th>Package</th><th>Source</th></tr></thead>
      <tbody id="leadRows"></tbody>
    </table>
    <div class="inbox-empty" id="leadEmpty" hidden>No leads captured in this browser yet. <a href="index.html#apply" style="color:var(--red);font-weight:700;text-decoration:underline">Submit a test enquiry</a> to see it here.</div>
  </div>
</div>
<footer class="footer"><div class="container"><div class="footer-bottom"><span>© 2026 Visalade Limited · Private admin page (not indexed)</span><a href="index.html">← Back to website</a></div></div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
(function(){
  const rows = document.getElementById('leadRows');
  const empty = document.getElementById('leadEmpty');
  const count = document.getElementById('leadCount');
  const search = document.getElementById('leadSearch');
  let all = [];
  const esc = s => String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeHref = (s, prefix) => prefix + encodeURIComponent(String(s||'').replace(/[\\r\\n]/g,''));
  function render(){
    const q = (search.value||'').toLowerCase();
    const list = all.filter(l => Object.values(l).join(' ').toLowerCase().includes(q));
    count.textContent = all.length;
    rows.innerHTML = list.map(l => {
      const d = new Date(l.timestamp);
      const date = isNaN(d.getTime()) ? '—' : d.toLocaleString('en-GB');
      return '<tr>' +
        '<td><span class="badge">'+esc(l.ref)+'</span></td>' +
        '<td>'+esc(date)+'</td>' +
        '<td><strong>'+esc(l.name)+'</strong></td>' +
        '<td><a href="'+safeHref(l.email,'mailto:')+'">'+esc(l.email)+'</a></td>' +
        '<td><a href="'+safeHref(l.phone,'tel:')+'">'+esc(l.phone)+'</a></td>' +
        '<td>'+esc(l.destination)+'</td><td>'+esc(l.purpose)+'</td>' +
        '<td>'+esc(l.package||'—')+'</td><td>'+esc(l.source)+'</td></tr>';
    }).join('');
    empty.hidden = list.length > 0;
    document.getElementById('leadTableWrap').style.display = all.length ? '' : 'none';
  }
  function load(){ try { const v = JSON.parse(localStorage.getItem('visalade_leads')||'[]'); all = Array.isArray(v) ? v : []; } catch(e){ all=[]; } render(); }
  search.addEventListener('input', render);
  document.getElementById('exportCsv').addEventListener('click', () => {
    const cols = ['ref','timestamp','name','email','phone','destination','purpose','package','source','consent'];
    const cell = v => '"'+String(v||'').replace(/^([=+\\-@])/,"'$1").replace(/"/g,'""')+'"';
    const csv = [cols.join(','), ...all.map(l => cols.map(c => cell(l[c])).join(','))].join('\\r\\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    a.download = 'visalade-leads-'+new Date().toISOString().slice(0,10)+'.csv';
    a.click();
  });
  document.getElementById('clearLeads').addEventListener('click', () => {
    if (confirm('Delete all leads saved in this browser?')) { localStorage.removeItem('visalade_leads'); load(); }
  });
  load();
})();
</script>
</body></html>`;
}

const allPages = [
  ...main.map(p => ({ ...p, file: `${p.slug}.html` })),
  ...schengen.filter(([name]) => name !== 'Spain').map(([name, code, centre, label, region, note]) => ({
    name, flag: code, centre, region, note, file: `${name.toLowerCase().replace(/\s+/g, '-')}-schengen-visa.html`
  }))
];

const indexJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LegalService',
      name: 'Visalade Limited',
      url: SITE + '/',
      telephone: '+44 7853 641567',
      email: 'info@visalade.co.uk',
      description: 'Private UK travel and visa assistance consultancy preparing Schengen (29 countries), USA, Canada and Australia visa applications.',
      priceRange: '££',
      address: { '@type': 'PostalAddress', streetAddress: '71–75 Shelton Street, Covent Garden', addressLocality: 'London', postalCode: 'WC2H 9JQ', addressCountry: 'GB' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '09:00', closes: '18:00' }]
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'How long does Schengen visa processing take in the UK?', acceptedAnswer: { '@type': 'Answer', text: 'After your biometric appointment at VFS Global, TLScontact or BLS, standard Schengen consular processing takes 15 calendar days. Peak seasons can extend to 30–45 days depending on nationality. We recommend starting 6–10 weeks before travel.' } },
        { '@type': 'Question', name: 'Which Schengen country must I apply through for multiple countries?', acceptedAnswer: { '@type': 'Answer', text: 'Apply at the consulate of your main destination — the country where you spend the most nights. If nights are equal across two or more states, apply through your first point of entry.' } },
        { '@type': 'Question', name: 'Do you also handle USA, Canada and Australia visas?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We prepare B1/B2, F1 and H1B USA applications, Canadian visitor, study and work permits, and Australian Visitor 600, Student 500 and skilled pathways.' } },
        { '@type': 'Question', name: 'Do I pay anything today?', acceptedAnswer: { '@type': 'Answer', text: 'No. Your route check is completely free and nothing is charged until a named specialist confirms your route, dates and chosen package. Official embassy fees and appointment centre charges are always paid separately at official cost.' } }
      ]
    }
  ]
}).replace(/</g, '\\u003c');

allPages.forEach(p => fs.writeFileSync(path.join(root, p.file), landingPage(p, p.file), 'utf8'));
spainCluster.forEach(p => fs.writeFileSync(path.join(root, p.file), spainPage(p), 'utf8'));
Object.keys(legalMeta).forEach(f => fs.writeFileSync(path.join(root, f), legalPage(f), 'utf8'));
fs.writeFileSync(path.join(root, 'leads.html'), leadsPage(), 'utf8');

const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = [
  { file: 'index.html', priority: '1.0', changefreq: 'weekly' },
  { file: HUB, priority: '1.0', changefreq: 'weekly' },
  ...spainCluster.filter(p => p.file !== HUB).map(p => ({ file: p.file, priority: '0.9', changefreq: 'monthly' })),
  ...allPages.map(p => ({ file: p.file, priority: '0.8', changefreq: 'monthly' })),
  ...Object.keys(legalMeta).map(f => ({ file: f, priority: '0.5', changefreq: 'yearly' }))
];
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /leads.html\nDisallow: /tools/\n\nSitemap: ${SITE}/sitemap.xml\n`, 'utf8');
const urls = sitemapEntries.map(e =>
  `  <url>\n    <loc>${SITE}/${e.file === 'index.html' ? '' : e.file}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`).join('\n');
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
console.log(`Generated ${allPages.length} landing pages, ${spainCluster.length} Spain flagship pages, 3 legal pages, leads.html, robots.txt and sitemap.xml (${sitemapEntries.length} indexed URLs).`);
