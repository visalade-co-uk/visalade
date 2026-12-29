// Replaces external font/icon CDN links with local bundled assets.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const files = fs.readdirSync(root).filter(f => f.endsWith('.html'));
let changed = 0;

for (const f of files) {
  const p = path.join(root, f);
  let s = fs.readFileSync(p, 'utf8');
  const before = s;

  // Replace Google Fonts + Font Awesome CDN links with local fonts.css
  s = s.replace(/\s*<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*\n?/g, '\n');
  s = s.replace(/\s*<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*\n?/g, '\n');
  s = s.replace(/\s*<link href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]+" rel="stylesheet">\s*\n?/g, '\n');
  s = s.replace(/\s*<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\/[^"]+"[^>]*>\s*\n?/g, '\n');
  if (!s.includes('assets/fonts/fonts.css')) {
    s = s.replace('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="assets/fonts/fonts.css">\n<link rel="stylesheet" href="style.css">');
  }

  // Replace Font Awesome <i> tags with local SVG sprite references
  s = s.replace(/<i class="fa-(?:solid|regular|brands) fa-([a-z0-9-]+)"(?: aria-hidden="true")?><\/i>/g, (_, name) => {
    const extra = ['arrow-right', 'arrow-up-right-from-square'].includes(name) ? ' ico-arrow' :
      name === 'plus' ? ' ico-plus' : '';
    return `<svg class="ico${extra}" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
  });

  if (s !== before) {
    fs.writeFileSync(p, s, 'utf8');
    changed++;
  }
}

// Spinner in script.js
const sp = path.join(root, 'script.js');
let js = fs.readFileSync(sp, 'utf8');
js = js.replace('<i class="fa-solid fa-spinner fa-spin"></i>', '<svg class="ico spin" aria-hidden="true"><use href="assets/icons.svg#spinner"/></svg>');
fs.writeFileSync(sp, js, 'utf8');

console.log(`Localized assets in ${changed} HTML files.`);
