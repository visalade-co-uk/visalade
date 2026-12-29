// Generates all supporting pages (32 destination landing pages, 3 legal pages,
// and the private lead inbox) in Design B ("The Visa Desk").
// Run with: node tools/generate-pages.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const archive = path.join(root, 'design-a-concierge');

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

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (name, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
const brandMark = `<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><rect x="2" y="2" width="44" height="44" fill="#E6402B" stroke="#121212" stroke-width="3"/><path d="M11 12h8l5 17 5-17h8L30 37H18z" fill="#FFFFFF"/></svg>`;

function head(title, desc, extra = '') {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#E6402B">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23E6402B'/%3E%3Cpath d='M14 14h10l8 24 8-24h10L37 52H27z' fill='%23fff'/%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="style.css">${extra}
</head>
<body id="top">`;
}

function header(active = '') {
  return `<div class="utility-bar"><div class="container utility-inner">
<span>${ico('clock')} Mon–Sat 9:00–18:00 UK Time</span><span class="utility-sep">/</span>
<span>${ico('shield-halved')} Named UK Specialist</span><span class="utility-sep">/</span>
<span>${ico('phone')} <a href="tel:+447853641567">+44 7853 641567</a></span></div></div>
<nav class="navbar" id="navbar"><div class="container nav-inner">
<a href="index.html" class="brand">${brandMark}<span>VISALADE<span class="brand-dot">.</span></span></a>
<ul class="nav-links" id="navLinks">
<li><a href="index.html#destinations">Destinations</a></li>
<li><a href="index.html#packages">Pricing</a></li>
<li><a href="index.html#process">How It Works</a></li>
<li><a href="index.html#faq">FAQ</a></li>
<li><a href="terms-and-conditions.html">Legal</a></li></ul>
<div class="nav-actions"><a class="wa-link" href="https://wa.me/447853641567" target="_blank" rel="noopener">${ico('whatsapp')} <span>WhatsApp</span></a>
<a class="btn btn-red btn-sm" href="index.html#apply">Free Route Check</a>
<button type="button" class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
</div></div></nav>`;
}

function footer() {
  return `<footer class="footer"><div class="container"><div class="footer-grid">
<div class="footer-brand"><a href="index.html" class="brand">${brandMark}<span>VISALADE<span class="brand-dot">.</span></span></a>
<p>Visalade Limited is a private travel and visa assistance consultancy registered in England &amp; Wales. <strong>Not affiliated with any government, embassy or consulate.</strong></p></div>
<div><h4>Explore</h4><ul><li><a href="index.html#destinations">All 33 Destinations</a></li><li><a href="index.html#packages">Packages &amp; Fixed Pricing</a></li><li><a href="index.html#requirements">Document Checklist</a></li><li><a href="index.html#faq">FAQ</a></li></ul></div>
<div><h4>Company &amp; Legal</h4><ul><li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li><li><a href="refund-policy.html">Refund &amp; Cancellation Policy</a></li><li><a href="privacy-policy.html">Privacy Policy (UK GDPR)</a></li></ul></div>
<div><h4>Contact</h4><ul><li><a href="tel:+447853641567">${ico('phone')} +44 7853 641567</a></li><li><a href="mailto:info@visalade.co.uk">${ico('envelope')} info@visalade.co.uk</a></li><li>Mon–Sat 9:00–18:00 UK Time</li></ul></div></div>
<div class="footer-bottom"><span>© 2026 Visalade Limited (visalade.co.uk). All rights reserved.</span><div class="footer-links"><a href="terms-and-conditions.html">Terms</a><a href="refund-policy.html">Refund Policy</a><a href="privacy-policy.html">Privacy</a></div></div></div></footer>
<a class="wa-float" href="https://wa.me/447853641567" target="_blank" rel="noopener" aria-label="WhatsApp">${ico('whatsapp')}<span>Ask a Specialist</span></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="script.js"></script>
</body></html>`;
}

function landingPage(p) {
  const isMain = Boolean(p.subtypes);
  const h1 = isMain ? `${p.name} Visa from the UK` : `${p.name} Schengen Visa from the UK`;
  const file = isMain ? `${p.slug}.html` : `${p.name.toLowerCase().replace(/\s+/g, '-')}-schengen-visa.html`;
  const title = isMain ? p.title : `${p.name} Schengen Visa from the UK | Appointment & Document Prep | Visalade`;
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

  return `${head(title, intro + ' Free route check. Fixed fees from £99. Nothing charged today.')}
${header()}
<div class="page-hero"><div class="container"><span class="kicker">UK Residents · ${esc(centre)}</span><h1>${esc(h1)}</h1><p>${esc(intro)}</p></div></div>
<div class="container landing-layout">
  <div class="landing-copy reveal">
    <img class="landing-flag" src="assets/flags/${p.flag}.svg" alt="${esc(p.name)} flag">
    <span class="pill pill-red">Free Route Check · Nothing Charged Today</span>
    <h2>Visa categories we prepare</h2>
    <ul>${chips}</ul>
    <h2>Included concierge verification</h2>
    <ul>${bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
    <h2>Fixed, transparent pricing</h2>
    <p>Visa Slot Booking <strong>£99</strong> · Full Visa Preparation <strong>£165</strong> (most popular) · Urgent / Priority Concierge <strong>£250</strong> per applicant. Official embassy fees and VFS / TLScontact / BLS centre charges are paid separately at official cost. <a href="index.html#packages">Compare packages</a>.</p>
    <p style="font-size:.78rem">Visalade Limited is a private consultancy registered in England &amp; Wales and is not affiliated with any government, embassy, consulate or visa application centre. Visa decisions rest solely with the issuing authority.</p>
  </div>
  <div class="landing-form-card reveal delay-1">
    <span class="pill pill-green"><span class="pulse"></span> 20-Second Form</span>
    <h2 style="font-size:1.8rem;margin:.9rem 0 .4rem">Start Your ${esc(p.name)} Application</h2>
    <p style="font-size:.85rem;opacity:.92;margin-bottom:1.3rem">A named Visalade specialist will confirm your route, current slots and document checklist.</p>
    <form class="lead-form" id="landingLeadForm" novalidate>
      <input type="hidden" name="source" value="Landing Page: ${esc(p.name)}">
      <input type="hidden" name="destination" value="${esc(p.name)}">
      <div class="field"><label>Destination</label><input type="text" value="${esc(p.name)}" readonly style="background:var(--white);font-weight:700"></div>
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
      <button type="submit" class="btn btn-ink btn-block btn-lg">Submit Enquiry — Free Route Check ${ico('arrow-right', 'ico-arrow')}</button>
      <p class="form-foot">${ico('lock')} No payment taken today · Replies Mon–Sat 9:00–18:00 UK</p>
      <a class="wa-inline" style="justify-content:center" href="https://wa.me/447853641567?text=${encodeURIComponent('Hello Visalade, I would like to check ' + p.name + ' visa availability.')}" target="_blank" rel="noopener">${ico('whatsapp')} Or message an adviser on WhatsApp</a>
    </form>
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
  const src = fs.readFileSync(path.join(archive, file), 'utf8');
  const body = (src.match(/<div class="legal-body">([\s\S]*?)<\/div>\s*<footer/) || [])[1];
  if (!body) throw new Error('Could not extract legal body from ' + file);
  const h1 = title.split(' | ')[0];
  return `${head(title, desc)}
${header()}
<div class="page-hero"><div class="container"><span class="kicker">${esc(kicker)}</span><h1>${esc(h1)}</h1><p>Last updated: 2026 · Visalade Limited, registered in England &amp; Wales.</p></div></div>
<div class="legal-body">${body}</div>
${footer()}`;
}

function leadsPage() {
  return `${head('Lead Inbox | Visalade', 'Private admin lead inbox.', '<meta name="robots" content="noindex,nofollow">\n<style>\n.inbox-bar{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:1.5rem}\n.inbox-search{padding:.65rem .85rem;border:2px solid var(--ink);background:var(--white);min-width:260px;font-size:.88rem;outline:none}\n.inbox-actions{display:flex;gap:.6rem;flex-wrap:wrap}\n.inbox-table{width:100%;min-width:860px}\n.inbox-empty{text-align:center;padding:4rem 1rem;color:var(--muted);font-weight:600}\n.badge{display:inline-block;background:var(--ink);color:var(--white);padding:.22rem .5rem;font-family:var(--mono);font-size:.7rem;font-weight:700}\n.setup-note{background:var(--white);border:2px solid var(--ink);border-left:6px solid var(--red);padding:1.1rem 1.3rem;margin-bottom:2rem;font-size:.85rem;color:var(--muted);box-shadow:4px 4px 0 var(--ink)}\n.setup-note code{background:var(--ink);color:var(--red);padding:.12rem .4rem;font-family:var(--mono);font-size:.82rem}\n.setup-note strong{color:var(--ink)}\n</style>')}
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
      <input class="inbox-search" id="leadSearch" type="search" placeholder="Filter by name, destination, email…">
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
  function render(){
    const q = (search.value||'').toLowerCase();
    const list = all.filter(l => Object.values(l).join(' ').toLowerCase().includes(q));
    count.textContent = all.length;
    rows.innerHTML = list.map(l => '<tr>' +
      '<td><span class="badge">'+esc(l.ref)+'</span></td>' +
      '<td>'+new Date(l.timestamp).toLocaleString('en-GB')+'</td>' +
      '<td><strong>'+esc(l.name)+'</strong></td>' +
      '<td><a href="mailto:'+esc(l.email)+'">'+esc(l.email)+'</a></td>' +
      '<td><a href="tel:'+esc(l.phone)+'">'+esc(l.phone)+'</a></td>' +
      '<td>'+esc(l.destination)+'</td><td>'+esc(l.purpose)+'</td>' +
      '<td>'+esc(l.package||'—')+'</td><td>'+esc(l.source)+'</td></tr>').join('');
    empty.hidden = list.length > 0;
    document.getElementById('leadTableWrap').style.display = all.length ? '' : 'none';
  }
  function load(){ try { all = JSON.parse(localStorage.getItem('visalade_leads')||'[]'); } catch(e){ all=[]; } render(); }
  search.addEventListener('input', render);
  document.getElementById('exportCsv').addEventListener('click', () => {
    const cols = ['ref','timestamp','name','email','phone','destination','purpose','package','source','consent'];
    const csv = [cols.join(','), ...all.map(l => cols.map(c => '"'+String(l[c]||'').replace(/"/g,'""')+'"').join(','))].join('\\r\\n');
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
  ...schengen.map(([name, code, centre, label, region]) => ({
    name, flag: code, centre, region, file: `${name.toLowerCase().replace(/\s+/g, '-')}-schengen-visa.html`
  }))
];

allPages.forEach(p => fs.writeFileSync(path.join(root, p.file), landingPage(p), 'utf8'));
Object.keys(legalMeta).forEach(f => fs.writeFileSync(path.join(root, f), legalPage(f), 'utf8'));
fs.writeFileSync(path.join(root, 'leads.html'), leadsPage(), 'utf8');
console.log(`Generated ${allPages.length} landing pages, 3 legal pages and leads.html.`);
