// Static site audit: SEO, security, accessibility & form hygiene.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const files = fs.readdirSync(root).filter(f => f.endsWith('.html'));
const issues = [];
const titles = new Map(), descs = new Map();
const SITE = 'https://www.visalade.co.uk';
const ALLOWED_EXTERNAL = /^https:\/\/(wa\.me|ico\.org\.uk)\//;

for (const f of files) {
  const s = fs.readFileSync(path.join(root, f), 'utf8');
  const html = s.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  const get = re => (s.match(re) || [])[1] || '';
  const title = get(/<title>([^<]+)<\/title>/);
  const desc = get(/<meta name="description" content="([^"]+)"/);
  const noindex = /<meta name="robots" content="noindex/.test(s);
  const canonical = get(/<link rel="canonical" href="([^"]+)"/);
  const expected = f === 'index.html' ? SITE + '/' : SITE + '/' + f;

  if (titles.has(title)) issues.push(`${f}: duplicate title with ${titles.get(title)}`); else titles.set(title, f);
  if (descs.has(desc)) issues.push(`${f}: duplicate description with ${descs.get(desc)}`); else descs.set(desc, f);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) issues.push(`${f}: ${h1} H1 tags`);
  if (title.length > 65) issues.push(`${f}: long title (${title.length})`);
  if (desc.length > 160) issues.push(`${f}: long description (${desc.length})`);
  if (canonical !== expected) issues.push(`${f}: canonical mismatch (${canonical})`);
  if (!noindex && !/<meta property="og:title"/.test(s)) issues.push(`${f}: missing og:title`);
  if (!/<meta http-equiv="Content-Security-Policy"/.test(s)) issues.push(`${f}: missing CSP`);
  if (!/<link rel="icon"/.test(s)) issues.push(`${f}: missing favicon`);
  if (/7576\s*016131|447576016131/.test(s)) issues.push(`${f}: old phone number`);
  if (/fonts\.googleapis|cdnjs|font-awesome/.test(s)) issues.push(`${f}: external CDN dependency`);
  if (/target="_blank"(?![^>]*rel="[^"]*noopener)/.test(html)) issues.push(`${f}: target=_blank without noopener`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/alt="/.test(m[0])) issues.push(`${f}: img missing alt`);
  }
  for (const m of html.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)) {
    if (!ALLOWED_EXTERNAL.test(m[1])) issues.push(`${f}: unexpected external link ${m[1]}`);
  }
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { issues.push(`${f}: invalid JSON-LD (${e.message})`); }
  }
  for (const m of html.matchAll(/<form\b[^>]*class="lead-form"[^>]*>/g)) {
    if (!/method="post"/.test(m[0])) issues.push(`${f}: lead form missing method=post`);
  }
  if (/class="lead-form"/.test(html) && !/name="website"/.test(html)) issues.push(`${f}: lead form missing honeypot`);
}
console.log(`Audited ${files.length} HTML pages | ${issues.length} findings`);
issues.forEach(i => console.log(' -', i));
process.exit(issues.length ? 1 : 0);
