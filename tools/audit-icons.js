// Checks that every <use href="assets/icons.svg#id"> target exists.
const fs = require('fs');
const ids = new Set([...fs.readFileSync('assets/icons.svg', 'utf8').matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const missing = new Set();
for (const f of fs.readdirSync('.').filter(x => x.endsWith('.html')).concat('script.js')) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/icons\.svg#([a-z0-9-]+)/gi)) {
    if (!ids.has(m[1])) missing.add(`${f} -> ${m[1]}`);
  }
}
console.log('Icon sprite IDs:', ids.size, '| missing refs:', missing.size);
[...missing].forEach(x => console.log(' -', x));
