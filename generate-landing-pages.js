// Generates dedicated SEO landing pages for all Visalade destinations.
// Run with: node tools/generate-landing-pages.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const schengen = [
  ['Austria','at','VFS Global','Austrian consulate','central'],
  ['Belgium','be','TLScontact','Belgian consulate','western'],
  ['Bulgaria','bg','VFS Global','Bulgarian consulate','central'],
  ['Croatia','hr','VFS Global','Croatian consulate','southern'],
  ['Czechia','cz','VFS Global','Czech consulate','central'],
  ['Denmark','dk','VFS Global','Danish consulate','nordic'],
  ['Estonia','ee','VFS Global','Estonian consulate','nordic'],
  ['Finland','fi','VFS Global','Finnish consulate','nordic'],
  ['France','fr','TLScontact','France-Visas & TLScontact','western'],
  ['Germany','de','VFS Global','German consulate','western'],
  ['Greece','gr','VFS Global','Greek consulate','southern'],
  ['Hungary','hu','VFS Global','Hungarian consulate','central'],
  ['Iceland','is','VFS Global','Icelandic consulate','nordic'],
  ['Italy','it','VFS Global','Italian consulate','southern'],
  ['Latvia','lv','VFS Global','Latvian consulate','nordic'],
  ['Liechtenstein','li','VFS Global','Swiss representation','central'],
  ['Lithuania','lt','VFS Global','Lithuanian consulate','nordic'],
  ['Luxembourg','lu','VFS Global','Luxembourg consulate','western'],
  ['Malta','mt','VFS Global','Maltese consulate','southern'],
  ['Netherlands','nl','VFS Global','Dutch consulate','western'],
  ['Norway','no','VFS Global','Norwegian consulate','nordic'],
  ['Poland','pl','VFS Global','Polish consulate','central'],
  ['Portugal','pt','VFS Global','Portuguese consulate','southern'],
  ['Romania','ro','VFS Global','Romanian consulate','central'],
  ['Slovakia','sk','VFS Global','Slovak consulate','central'],
  ['Slovenia','si','VFS Global','Slovenian consulate','central'],
  ['Spain','es','BLS International','Spanish consulate','southern'],
  ['Sweden','se','VFS Global','Swedish consulate','nordic'],
  ['Switzerland','ch','TLScontact','Swiss consulate','western'],
];

const main = [
  {
    name: 'United States (USA)', slug: 'usa-visa', flag: 'us', centre: 'US Embassy / Consulate',
    title: 'USA Visa from the UK | B1/B2, F1 & H1B Preparation | Visalade',
    intro: 'Prepare your US visa application from the UK with a named specialist. DS-160 review, appointment guidance, financial and home-ties assessment, and interview briefing.',
    subtypes: ['B1/B2 Visitor & Business Visas','F1 Student Visa','H1B / Work Visa','J1 Exchange Visitor'],
    checks: ['DS-160 form completion & cross-check','Interview scheduling & fee guidance','Home-ties, sponsor & financial review','Tailored interview briefing']
  },
  {
    name: 'Canada', slug: 'canada-visa', flag: 'ca', centre: 'IRCC / VFS Global',
    title: 'Canada Visa from the UK | Visitor, Study & Work Permits | Visalade',
    intro: 'Prepare your Canadian TRV, study permit or work permit from the UK with a named specialist. IRCC form accuracy, proof of funds review and biometrics guidance.',
    subtypes: ['Visitor Visa (TRV)','Study Permit','Work Permit','Super Visa'],
    checks: ['IRCC portal & application form completion','Proof of funds & ties assessment','Biometrics appointment guidance','Letter of explanation drafting']
  },
  {
    name: 'Australia', slug: 'australia-visa', flag: 'au', centre: 'ImmiAccount / Home Affairs',
    title: 'Australia Visa from the UK | Visitor 600, Student 500 & Skilled | Visalade',
    intro: 'Prepare your Australian visa application from the UK with a named specialist. ImmiAccount forms, GTE / financial evidence checks and document organisation.',
    subtypes: ['Visitor Visa Subclass 600','Student Visa Subclass 500','Skilled & Work Pathways','Parent & Family Visas'],
    checks: ['ImmiAccount form & document upload prep','Genuine Entry / GTE evidence review','Financial & health insurance check','Biometrics & submission support']
  }
];

function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function render(p) {
  const isMain = Boolean(p.subtypes);
  const h1 = isMain ? `${p.name} Visa from the UK` : `${p.name} Schengen Visa from the UK`;
  const slug = isMain ? `${p.slug}.html` : `${p.name.toLowerCase().replace(/\s+/g,'-')}-schengen-visa.html`;
  const centre = isMain ? p.centre : `${p.centre} · ${p.name} route`;
  const destinationValue = isMain ? p.name : p.name;
  const title = isMain ? p.title : `${p.name} Schengen Visa from the UK | Appointment & Document Prep | Visalade`;
  const intro = isMain ? p.intro :
    `Apply for your ${p.name} Schengen visa from the UK with a named Visalade specialist. We verify your main-destination consulate, monitor ${p.centre} biometric slots, audit your documents line by line and prepare your tailored cover letter.`;
  const bullets = isMain ? p.checks : [
    `${p.centre} biometric slot monitoring & booking`,
    'UK eVisa share code & 3-month bank statement audit',
    'Official France-Visas / consular form completion',
    'Tailored cover letter, itinerary & €30k insurance check'
  ];
  const chips = isMain
    ? p.subtypes.map(s => `<li>${esc(s)}</li>`).join('')
    : '<li>Tourist / Holiday</li><li>Business / Conference</li><li>Visiting Family or Friends</li><li>Cultural / Sports Event</li><li>Airport Transit</li>';

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(intro)} Free route check. Fixed fees from £99. Nothing charged today.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230A1526'/%3E%3Ccircle cx='32' cy='32' r='20' fill='none' stroke='%23C9A24B' stroke-width='3'/%3E%3Cpath d='M32 14v36M14 32h36' stroke='%23C9A24B' stroke-width='2.5'/%3E%3C/svg%3E">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossorigin="anonymous">
<link rel="stylesheet" href="style.css">
</head>
<body id="top">
<div class="utility-bar"><div class="container utility-inner"><span><i class="fa-regular fa-clock"></i> Mon–Sat 9:00–18:00 UK Time</span><span class="utility-sep">·</span><span><i class="fa-solid fa-shield-halved"></i> Named UK Specialist</span><span class="utility-sep">·</span><span><i class="fa-solid fa-phone"></i> <a href="tel:+447853641567">+44 7853 641567</a></span></div></div>
<nav class="navbar" id="navbar"><div class="container nav-inner">
<a href="index.html" class="brand"><svg class="brand-mark" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="currentColor"/><circle cx="24" cy="24" r="15" fill="none" stroke="#C9A24B" stroke-width="2"/><path d="M24 9v30M9 24h30" stroke="#C9A24B" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="#C9A24B"/></svg><span>VISALADE<span class="brand-dot">.</span></span></a>
<ul class="nav-links" id="navLinks"><li><a href="index.html#destinations">All Destinations</a></li><li><a href="index.html#packages">Packages</a></li><li><a href="index.html#process">How It Works</a></li><li><a href="index.html#faq">FAQ</a></li></ul>
<div class="nav-actions"><a class="wa-link" href="https://wa.me/447853641567" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> <span>WhatsApp</span></a><button class="btn btn-gold btn-sm" data-open-form>Free Route Check</button><button class="hamburger" id="hamburger" aria-label="Menu"><span></span><span></span><span></span></button></div>
</div></nav>
<div class="page-hero"><div class="container"><span class="kicker kicker-light">UK Residents · ${esc(centre)}</span><h1>${esc(h1)}</h1><p>${esc(intro)}</p></div></div>
<div class="container landing-layout">
  <div class="landing-copy reveal">
    <img class="landing-flag" src="assets/flags/${p.flag}.svg" alt="${esc(p.name)} flag">
    <span class="pill pill-green"><span class="pulse"></span> Free Route Check · Nothing Charged Today</span>
    <h2>Visa categories we prepare</h2>
    <ul>${chips}</ul>
    <h2>Included concierge verification</h2>
    <ul>${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
    <h2>Fixed, transparent pricing</h2>
    <p>Visa Slot Booking <strong>£99</strong> · Full Visa Preparation <strong>£165</strong> (most popular) · Urgent / Priority Concierge <strong>£250</strong> per applicant. Official embassy fees and VFS / TLScontact / BLS centre charges are paid separately at official cost. <a href="index.html#packages" style="color:var(--gold);text-decoration:underline;font-weight:600">Compare packages</a>.</p>
    <p style="font-size:.82rem;color:var(--muted)">Visalade Limited is a private consultancy registered in England &amp; Wales and is not affiliated with any government, embassy, consulate or visa application centre. Visa decisions rest solely with the issuing authority.</p>
  </div>
  <div class="landing-form-card reveal delay-1">
    <span class="pill pill-green"><span class="pulse"></span> 20-Second Form</span>
    <h2 style="color:var(--navy);font-size:1.65rem;margin:.8rem 0 .35rem">Start Your ${esc(p.name)} Application</h2>
    <p style="font-size:.86rem;color:var(--muted);margin-bottom:1.3rem">A named Visalade specialist will confirm your route, current slots and document checklist.</p>
    <form class="lead-form" id="landingLeadForm" novalidate>
      <input type="hidden" name="source" value="Landing Page: ${esc(p.name)}">
      <input type="hidden" name="destination" value="${esc(destinationValue)}">
      <div class="field"><label>Destination</label><input type="text" value="${esc(p.name)}" readonly style="background:var(--ivory);font-weight:600"></div>
      <div class="field"><label>Visa purpose <span>*</span></label>
        <div class="chip-group" data-chip-group>
          <button type="button" class="chip is-selected" data-value="Tourism / Holiday">Tourism</button>
          <button type="button" class="chip" data-value="Business / Conference">Business</button>
          <button type="button" class="chip" data-value="Visiting Family or Friends">Family</button>
          <button type="button" class="chip" data-value="Study">Study</button>
          <button type="button" class="chip" data-value="Work">Work</button>
        </div>
        <input type="hidden" name="purpose" value="Tourism / Holiday">
      </div>
      <div class="field"><label for="lpName">Full name (as on passport) <span>*</span></label><input id="lpName" name="name" type="text" autocomplete="name" placeholder="Your full name" required></div>
      <div class="field"><label for="lpPhone">WhatsApp / Mobile <span>*</span></label><input id="lpPhone" name="phone" type="tel" autocomplete="tel" placeholder="+44 7…" required></div>
      <div class="field"><label for="lpEmail">Email address <span>*</span></label><input id="lpEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div>
      <label class="consent"><input type="checkbox" name="consent" required><span>I agree to Visalade Limited contacting me about my visa enquiry under the <a href="privacy-policy.html" target="_blank">Privacy Policy</a> and <a href="terms-and-conditions.html" target="_blank">Terms</a>. I understand Visalade is a private consultancy and not affiliated with any embassy or government body.</span></label>
      <button type="submit" class="btn btn-gold btn-block btn-lg">Submit Enquiry — Free Route Check <i class="fa-solid fa-arrow-right"></i></button>
      <p class="form-foot"><i class="fa-solid fa-lock"></i> No payment taken today · Replies Mon–Sat 9:00–18:00 UK</p>
      <a class="wa-inline" style="justify-content:center;margin-top:.6rem" href="https://wa.me/447853641567?text=${encodeURIComponent('Hello Visalade, I would like to check '+p.name+' visa availability.')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Or message an adviser on WhatsApp</a>
    </form>
  </div>
</div>
<footer class="footer"><div class="container"><div class="footer-grid"><div class="footer-brand"><a href="index.html" class="brand"><svg class="brand-mark" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="currentColor"/><circle cx="24" cy="24" r="15" fill="none" stroke="#C9A24B" stroke-width="2"/><path d="M24 9v30M9 24h30" stroke="#C9A24B" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="#C9A24B"/></svg><span>VISALADE<span class="brand-dot">.</span></span></a><p>Visalade Limited is a private travel and visa assistance consultancy registered in England &amp; Wales. Not affiliated with any government, embassy or consulate.</p></div><div><h4>Explore</h4><ul><li><a href="index.html#destinations">All 33 Destinations</a></li><li><a href="index.html#packages">Packages &amp; Fixed Pricing</a></li><li><a href="index.html#requirements">Document Checklist</a></li><li><a href="index.html#faq">FAQ</a></li></ul></div><div><h4>Company &amp; Legal</h4><ul><li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li><li><a href="refund-policy.html">Refund &amp; Cancellation Policy</a></li><li><a href="privacy-policy.html">Privacy Policy (UK GDPR)</a></li></ul></div><div><h4>Contact</h4><ul><li><a href="tel:+447853641567">+44 7853 641567</a></li><li><a href="mailto:info@visalade.co.uk">info@visalade.co.uk</a></li><li>Mon–Sat 9:00–18:00 UK Time</li></ul></div></div><div class="footer-bottom"><span>© 2026 Visalade Limited (visalade.co.uk). All rights reserved.</span><div class="footer-links"><a href="terms-and-conditions.html">Terms</a><a href="refund-policy.html">Refund Policy</a><a href="privacy-policy.html">Privacy</a></div></div></div></footer>
<a class="wa-float" href="https://wa.me/447853641567" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i><span>Ask a Specialist</span></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="script.js"></script>
</body></html>
`;
}

const allPages = [
  ...main.map(p => ({ ...p, file: `${p.slug}.html` })),
  ...schengen.map(([name, code, centre, label, region]) => ({
    name, flag: code, centre, region, file: `${name.toLowerCase().replace(/\s+/g, '-')}-schengen-visa.html`
  }))
];

allPages.forEach(p => {
  let html = render(p);
  html = html.replace(/\s*<link href="https:\/\/fonts\.googleapis\.com\/[^"]+" rel="stylesheet">\s*\n?/g, '\n');
  html = html.replace(/\s*<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare\.com\/[^"]+"[^>]*>\s*\n?/g, '\n');
  html = html.replace('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="assets/fonts/fonts.css">\n<link rel="stylesheet" href="style.css">');
  html = html.replace(/<i class="fa-(?:solid|regular|brands) fa-([a-z0-9-]+)"(?: aria-hidden="true")?><\/i>/g, (_, name) => {
    const extra = ['arrow-right', 'arrow-up-right-from-square'].includes(name) ? ' ico-arrow' : name === 'plus' ? ' ico-plus' : '';
    return `<svg class="ico${extra}" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
  });
  fs.writeFileSync(path.join(root, p.file), html, 'utf8');
});
console.log(`Generated ${allPages.length} dedicated destination landing pages.`);
