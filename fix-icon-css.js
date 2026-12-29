const fs = require('fs');
const p = 'style.css';
let s = fs.readFileSync(p, 'utf8');
const reps = [
  ['.btn i{transition:transform .3s var(--ease)}', '.btn .ico-arrow{transition:transform .3s var(--ease)}'],
  ['.btn:hover i.fa-arrow-right,.btn:hover i.fa-arrow-up-right-from-square{transform:translate(3px,-2px)}', '.btn:hover .ico-arrow{transform:translate(3px,-2px)}'],
  ['.utility-inner i{', '.utility-inner .ico{'],
  ['.wa-link i{', '.wa-link .ico{'],
  ['.form-foot i{', '.form-foot .ico{'],
  ['.feature-cta i{', '.feature-cta .ico-arrow{'],
  ['.feature-card:hover .feature-cta i{', '.feature-card:hover .feature-cta .ico-arrow{'],
  ['.dest-note i{', '.dest-note .ico{'],
  ['.text-cta i{', '.text-cta .ico-arrow{'],
  ['.text-cta:hover i{', '.text-cta:hover .ico-arrow{'],
  ['.spotlight-points i{', '.spotlight-points .ico{'],
  ['.fee-disclosure i{', '.fee-disclosure .ico{'],
  ['td:last-child i{', 'td:last-child .ico{'],
  ['summary i{', 'summary .ico-plus{'],
  ['details[open] summary i{', 'details[open] summary .ico-plus{'],
  ['.contact-card p i{', '.contact-card p .ico{'],
  ['.footer ul i{', '.footer ul .ico{'],
  ['.wa-float i{', '.wa-float .ico{'],
  ["content:'\\f00c';font-family:'Font Awesome 6 Free';font-weight:900;", "content:'✓';font-weight:800;font-family:system-ui,sans-serif;"]
];
for (const [a,b] of reps) {
  if (!s.includes(a)) console.warn('NOT FOUND:', a);
  s = s.split(a).join(b);
}
fs.writeFileSync(p, s, 'utf8');
console.log('Updated icon selectors in style.css');
