const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
const bad = [];
let checked = 0;
for (const f of files) {
  // Ignore inline scripts so JS strings are not mistaken for HTML attributes
  const s = fs.readFileSync(f, 'utf8').replace(/<script\b[\s\S]*?<\/script>/gi, '');
  for (const m of s.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|data:|#|mailto:|tel:)/.test(u)) continue;
    const p = u.split('#')[0];
    checked++;
    if (p && !fs.existsSync(p)) bad.push(f + ' -> ' + u);
  }
}
console.log('HTML files:', files.length, '| local refs checked:', checked, '| broken refs:', bad.length);
bad.slice(0, 30).forEach(b => console.log(' ', b));
