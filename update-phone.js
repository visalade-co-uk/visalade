// Replaces the old Visalade phone/WhatsApp number across both designs and docs.
// Run with: node tools/update-phone.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const OLD_DIGITS = '447853641567';
const NEW_DIGITS = '447853641567';
const OLD_DISPLAY = '+44 7853 641567';
const NEW_DISPLAY = '+44 7853 641567';

let changed = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(p); continue; }
    if (!/\.(html|js|css|md)$/.test(entry.name)) continue;
    const before = fs.readFileSync(p, 'utf8');
    const after = before.split(OLD_DISPLAY).join(NEW_DISPLAY).split(OLD_DIGITS).join(NEW_DIGITS);
    if (after !== before) { fs.writeFileSync(p, after, 'utf8'); changed++; }
  }
}
walk(root);
console.log(`Updated phone/WhatsApp number in ${changed} files.`);
