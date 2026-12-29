// Generates lightweight local SVG flags for all Visalade destinations.
// Run with: node tools/generate-flags.js
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'assets', 'flags');
fs.mkdirSync(outDir, { recursive: true });

const W = 120, H = 80;

const wrap = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">` +
  `<defs><clipPath id="c"><rect width="${W}" height="${H}" rx="6"/></clipPath></defs>` +
  `<g clip-path="url(#c)">${inner}</g>` +
  `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="6" fill="none" stroke="rgba(0,0,0,.12)"/>` +
  `</svg>`;

const hStripes = (colors, weights) => {
  const total = weights ? weights.reduce((a, b) => a + b, 0) : colors.length;
  let y = 0;
  return colors.map((c, i) => {
    const h = (weights ? weights[i] : 1) * H / total;
    const rect = `<rect y="${y}" width="${W}" height="${h + .3}" fill="${c}"/>`;
    y += h;
    return rect;
  }).join('');
};

const vStripes = (colors, weights) => {
  const total = weights ? weights.reduce((a, b) => a + b, 0) : colors.length;
  let x = 0;
  return colors.map((c, i) => {
    const w = (weights ? weights[i] : 1) * W / total;
    const rect = `<rect x="${x}" y="0" width="${w + .3}" height="${H}" fill="${c}"/>`;
    x += w;
    return rect;
  }).join('');
};

const nordic = (bg, cross) =>
  `<rect width="${W}" height="${H}" fill="${bg}"/>` +
  `<rect x="0" y="${H * .375}" width="${W}" height="${H * .25}" fill="${cross}"/>` +
  `<rect x="${W * .3}" y="0" width="${W * .2}" height="${H}" fill="${cross}"/>`;

const star = (cx, cy, r, fill = '#fff', points = 5) => {
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const a = (Math.PI * i / points) - Math.PI / 2;
    d += (i === 0 ? 'M' : 'L') + (cx + Math.cos(a) * rad).toFixed(2) + ',' + (cy + Math.sin(a) * rad).toFixed(2);
  }
  return `<path d="${d}Z" fill="${fill}"/>`;
};

const starsCircle = (cx, cy, R, r, fill, count = 12) =>
  Array.from({ length: count }, (_, i) => {
    const a = (2 * Math.PI * i / count) - Math.PI / 2;
    return star(cx + Math.cos(a) * R, cy + Math.sin(a) * R, r, fill);
  }).join('');

const unionJack = (x, y, w, h) => {
  const id = 'uj';
  return `<g transform="translate(${x},${y}) scale(${w / 60},${h / 40})">` +
    `<rect width="60" height="40" fill="#012169"/>` +
    `<path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" stroke-width="8"/>` +
    `<path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4"/>` +
    `<path d="M30,0 V40 M0,20 H60" stroke="#fff" stroke-width="12"/>` +
    `<path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6"/>` +
    `</g>`;
};

const shield = (x, y, fill, inner = '') =>
  `<path d="M${x},${y} h22 v14 c0,8 -11,14 -11,14 s-11,-6 -11,-14 z" fill="${fill}" stroke="#fff" stroke-width="1"/>` + inner;

const flags = {
  // Featured destinations
  US: wrap(
    hStripes(Array(13).fill('#B22234').map((c, i) => (i % 2 ? '#fff' : c))) +
    `<rect width="48" height="${H * 7 / 13}" fill="#3C3B6E"/>` +
    Array.from({ length: 9 }, (_, row) =>
      Array.from({ length: 6 }, (_, col) => star(4 + col * 8, 4 + row * 4.8, 1.5))
    ).join('')
  ),
  CA: wrap(
    vStripes(['#D80621', '#fff', '#D80621'], [1, 2, 1]) +
    `<path d="M60,12 l3,8 7,-3 -2,7 6,4 -6,4 2,7 -7,-3 -3,8 -3,-8 -7,3 2,-7 -6,-4 6,-4 -2,-7 7,3 z" fill="#D80621"/>`
  ),
  AU: wrap(
    `<rect width="${W}" height="${H}" fill="#012169"/>` +
    unionJack(0, 0, 60, 40) +
    star(90, 18, 6, '#fff', 7) +
    star(90, 62, 2.8) + star(103, 46, 2.8) + star(104, 66, 2.8) +
    star(79, 54, 2.8) + star(94, 72, 2.2)
  ),
  EU: wrap(
    `<rect width="${W}" height="${H}" fill="#003399"/>` +
    starsCircle(60, 40, 22, 4.6, '#FFCC00')
  ),

  // 29 Schengen states
  AT: wrap(hStripes(['#ED2939', '#fff', '#ED2939'])),
  BE: wrap(vStripes(['#1A1A1A', '#FDDA24', '#EF3340'])),
  BG: wrap(hStripes(['#fff', '#00966E', '#D62612'])),
  HR: wrap(
    hStripes(['#FF0000', '#fff', '#171796']) +
    shield(49, 21, '#fff',
      Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) =>
        (r + c) % 2 === 0 ? `<rect x="${51 + c * 6}" y="${23 + r * 6}" width="6" height="6" fill="#DB2132"/>` : ''
      ).join('')).join(''))
  ),
  CZ: wrap(
    hStripes(['#fff', '#D7141A']) +
    `<path d="M0,0 L60,40 L0,80 Z" fill="#11457E"/>`
  ),
  DK: wrap(nordic('#C60C30', '#fff')),
  EE: wrap(hStripes(['#4891D9', '#1A1A1A', '#fff'])),
  FI: wrap(nordic('#fff', '#003580')),
  FR: wrap(vStripes(['#002395', '#fff', '#ED2939'])),
  DE: wrap(hStripes(['#1A1A1A', '#DD0000', '#FFCE00'])),
  GR: wrap(
    hStripes(Array(9).fill(0).map((_, i) => (i % 2 ? '#fff' : '#0D5EAF'))) +
    `<rect width="45" height="${H * 5 / 9}" fill="#0D5EAF"/>` +
    `<path d="M22.5,6 V28 M12,17 H33 M22.5,6 V28 M12,17 H33" stroke="#fff" stroke-width="5"/>`
  ),
  HU: wrap(hStripes(['#CE2939', '#fff', '#477050'])),
  IS: wrap(nordic('#02529C', '#fff') + `<rect x="${W * .3}" y="${H * .375}" width="${W * .2}" height="${H * .25}" fill="#DC1E35"/>`),
  IT: wrap(vStripes(['#009246', '#fff', '#CE2B37'])),
  LV: wrap(hStripes(['#9E3039', '#fff', '#9E3039'], [2, 1, 2])),
  LI: wrap(
    hStripes(['#002B7F', '#CE1126']) +
    `<path d="M48,46 h24 v4 h-24 z M50,38 h20 l3,8 h-26 z M52,34 h16 v4 h-16 z" fill="#FFD214"/>`
  ),
  LT: wrap(hStripes(['#FDB913', '#006A44', '#C1272D'])),
  LU: wrap(hStripes(['#ED2939', '#fff', '#00A3E0'])),
  MT: wrap(
    vStripes(['#fff', '#CF142B']) +
    `<rect x="0" y="0" width="34" height="34" fill="#00247D"/>` +
    `<path d="M0,0 L34,34 M34,0 L0,34" stroke="#fff" stroke-width="4"/>` +
    `<path d="M17,0 V34 M0,17 H34" stroke="#CF142B" stroke-width="6"/>`
  ),
  NL: wrap(hStripes(['#AE1C28', '#fff', '#21468B'])),
  NO: wrap(nordic('#BA0C2F', '#fff') + `<rect x="${W * .3}" y="${H * .375}" width="${W * .2}" height="${H * .25}" fill="#00205B"/>`),
  PL: wrap(hStripes(['#fff', '#DC143C'])),
  PT: wrap(
    vStripes(['#006600', '#FF0000'], [2, 3]) +
    `<circle cx="48" cy="40" r="13" fill="#FFE000" stroke="#DA291C" stroke-width="2"/>` +
    `<circle cx="48" cy="40" r="8" fill="#DA291C"/>` +
    `<path d="M43,40 h10 M48,35 v10" stroke="#fff" stroke-width="2"/>`
  ),
  RO: wrap(vStripes(['#002B7F', '#FCD116', '#CE1126'])),
  SK: wrap(
    hStripes(['#fff', '#0B4EA2', '#EE1C25']) +
    shield(44, 20, '#EE1C25', `<path d="M50,28 h14 v8 h-14 z" fill="#fff" stroke="#0B4EA2" stroke-width="2"/>`)
  ),
  SI: wrap(
    hStripes(['#fff', '#005DA4', '#DE2910']) +
    shield(44, 21, '#005DA4', `<path d="M48,32 l4,-8 4,8 z" fill="#fff"/>`)
  ),
  ES: wrap(
    hStripes(['#AA151B', '#F1BF00', '#AA151B'], [1, 2, 1]) +
    `<rect x="26" y="28" width="18" height="24" rx="2" fill="#AA151B" stroke="#F1BF00" stroke-width="1.5"/>` +
    `<path d="M32,34 h6 v10 h-6 z" fill="#F1BF00"/>`
  ),
  SE: wrap(nordic('#006AA7', '#FECC00')),
  CH: wrap(
    `<rect width="${W}" height="${H}" fill="#D52B1E"/>` +
    `<path d="M52,22 h16 v12 h12 v12 h-12 v12 h-16 v-12 h-12 v-12 h12 z" fill="#fff"/>`
  ),
};

for (const [code, svg] of Object.entries(flags)) {
  fs.writeFileSync(path.join(outDir, `${code.toLowerCase()}.svg`), svg, 'utf8');
}
console.log(`Generated ${Object.keys(flags).length} flag SVGs in assets/flags/`);
