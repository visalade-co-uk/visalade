# Visalade Website — Go-Live Guide

A self-contained, fast, lead-focused website for **Visalade Limited** (`visalade.co.uk`), built to match the real brand from the live site and expanded to cover **Schengen (29 countries), USA, Canada and Australia**.

No frameworks, no build step, no external CDN dependencies — fonts, icons and all 33 country flags are bundled locally.

## What's included

| Item | Description |
| --- | --- |
| `index.html` | Main landing page: hero with 20-second enquiry form, 4 featured destination cards, 29 Schengen flag cards with search & region filters, service panels, popular route, 5-step process, £99/£165/£250 packages, comparison table, document checklist tabs, FAQ, contact info, modal form |
| `*-schengen-visa.html` (29) | Dedicated SEO landing page per Schengen country with flag, country-specific copy and pre-filled enquiry form |
| `usa-visa.html`, `canada-visa.html`, `australia-visa.html` | Dedicated SEO landing pages for USA, Canada & Australia |
| `terms-and-conditions.html`, `privacy-policy.html`, `refund-policy.html` | UK-consultancy legal pages matching the live brand |
| `leads.html` | Private lead inbox (localStorage) with search & CSV export — `noindex` |
| `style.css` / `script.js` | Design system, animations, form validation & lead capture |
| `assets/flags/*.svg` | 33 local vector country flags |
| `assets/fonts/` | Local Inter & Playfair Display variable fonts |
| `assets/icons.svg` | Local SVG icon sprite |
| `tools/` | Regeneration scripts (flags, landing pages, font bundling, asset localisation, link checker) |

## How leads are captured

1. **Every flag card** (4 featured + 29 Schengen + service CTAs + package CTAs) opens the quick form modal with the destination pre-selected.
2. The form asks only for **purpose, name, WhatsApp/mobile, email, consent** — roughly 20 seconds to complete.
3. On submit:
   - Generates a reference (`VSL-1234`)
   - Sends JSON to `LEAD_ENDPOINT` if configured
   - Saves a backup in browser `localStorage` (`visalade_leads`)
   - Shows a confirmation with enquiry summary and a pre-filled "Fast-Track via WhatsApp" button
4. View/export saved leads at **`leads.html`**.

### Connect leads to your inbox or CRM (recommended before launch)

Open `script.js` and set the endpoint on line 9:

```js
const LEAD_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
```

Any service that accepts JSON POST works, e.g. **Formspree**, **Web3Forms**, **Make.com**, **Zapier**, **n8n**, or your own server. The JSON payload is:

```json
{
  "ref": "VSL-5385",
  "timestamp": "2026-12-29T11:46:44.753Z",
  "destination": "France",
  "purpose": "Business / Conference",
  "package": "",
  "name": "Full Name",
  "email": "client@example.com",
  "phone": "+44 7...",
  "source": "Schengen Flag Grid",
  "consent": "Yes"
}
```

> **Note:** `localStorage` leads are browser-local (per visitor/device). Setting `LEAD_ENDPOINT` is essential so every enquiry reaches you on any device.

## Deploying to visalade.co.uk

Upload the entire folder contents (excluding `tools/` and `README.md` if you prefer) to your web host's public root via FTP / cPanel / Netlify / Cloudflare Pages. `index.html` must be at the root. All paths are relative, so it works on any host and any domain.

Add a `sitemap.xml` listing `index.html` and the 32 destination pages for best Google indexing.

## Brand & legal details already configured

- **Company:** Visalade Limited, registered in England & Wales
- **Office:** 71–75 Shelton Street, Covent Garden, London, WC2H 9JQ
- **Phone / WhatsApp:** +44 7853 641567 (`wa.me/447853641567`)
- **Email:** info@visalade.co.uk
- **Hours:** Mon–Sat 9:00–18:00 UK Time
- **Fixed fees:** £99 / £165 / £250 + official fee disclosure
- **Disclaimer:** Private consultancy, not affiliated with any government, embassy, consulate, VFS Global or TLScontact

## Regenerating assets (optional)

```bash
node tools/generate-flags.js          # regenerate 33 SVG flags
node tools/generate-landing-pages.js  # regenerate 32 destination pages
node tools/check-links.js             # verify all internal links & assets
```

## Support

Everything is plain HTML/CSS/JS — edit content directly in the HTML files. To change the WhatsApp number, replace `447853641567` across the files and `WHATSAPP_NUMBER` in `script.js`.
