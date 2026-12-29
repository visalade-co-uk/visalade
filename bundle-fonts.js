// Downloads latin woff2 subsets for Inter & Playfair Display and writes assets/fonts/fonts.css
const fs = require('fs');
const path = require('path');
const https = require('https');

const dir = path.join(__dirname, '..', 'assets', 'fonts');
fs.mkdirSync(dir, { recursive: true });
const css = fs.readFileSync(path.join(__dirname, 'fonts.css'), 'utf8');

// Parse each @font-face block, keep only latin (not latin-ext / cyrillic etc.)
const blocks = css.match(/\/\*\s*latin\s*\*\/\s*@font-face\s*\{[^}]+\}/g) || [];
const out = [];
let i = 0;

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve, reject);
      }
      if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode + ' for ' + url));
      const f = fs.createWriteStream(dest);
      res.pipe(f);
      f.on('finish', () => f.close(resolve));
    }).on('error', reject);
  });
}

(async () => {
  const seen = {};
  for (const block of blocks) {
    const fam = (block.match(/font-family:\s*'([^']+)'/) || [])[1];
    const url = (block.match(/url\(([^)]+)\)/) || [])[1];
    if (!fam || !url || seen[fam]) continue;
    seen[fam] = true;
    const file = `${fam.toLowerCase().replace(/\s+/g, '-')}-latin.woff2`;
    await download(url, path.join(dir, file));
    i++;
  }
  // Google Fonts serves variable woff2 files for these latin subsets.
  fs.writeFileSync(path.join(dir, 'fonts.css'),
    "@font-face{font-family:'Inter';font-style:normal;font-weight:400 700;font-display:swap;src:url('inter-latin.woff2') format('woff2')}\n" +
    "@font-face{font-family:'Playfair Display';font-style:normal;font-weight:500 700;font-display:swap;src:url('playfair-display-latin.woff2') format('woff2')}\n", 'utf8');
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.woff2') && !['inter-latin.woff2', 'playfair-display-latin.woff2'].includes(f)) fs.unlinkSync(path.join(dir, f));
  }
  console.log(`Bundled ${i} variable latin font files in assets/fonts/`);
})();
