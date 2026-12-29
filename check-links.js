const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
const bad = [];
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|data:|#|mailto:|tel:)/.test(u)) continue;
    const p = u.split('#')[0];
    if (p && !fs.existsSync(p)) bad.push(f + ' -> ' + u);
  }
}
console.log('HTML files:', files.length, '| broken refs:', bad.length);
bad.slice(0, 30).forEach(b => console.log(' ', b));
