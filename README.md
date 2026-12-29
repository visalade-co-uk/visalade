# Visalade Website — Go-Live Guide

A self-contained, fast, lead-focused website for **Visalade Limited** (`visalade.co.uk`), covering **Schengen (29 countries), USA, Canada and Australia**. No frameworks, no build step, no external CDN dependencies.

## Design

**"The Visa Desk"**: editorial Swiss grid, cream / ink black / vermilion, Space Grotesk, hard borders & offset shadows, stamp/boarding-pass aesthetic.

## What's included

| Item | Description |
| --- | --- |
| `index.html` | Main landing page: hero with 20-second enquiry ticket, 4 featured destination cards, 29 Schengen flag tiles with search & region filters, service panels, France spotlight, 5-step process, £99/£165/£250 packages, comparison table, document checklist tabs, FAQ, contact block, modal form |
| `*-schengen-visa.html` (29) | Dedicated SEO landing page per Schengen country with flag, country-specific copy and pre-filled enquiry form |
| `usa-visa.html`, `canada-visa.html`, `australia-visa.html` | Dedicated SEO landing pages for USA, Canada & Australia |
| `terms-and-conditions.html`, `privacy-policy.html`, `refund-policy.html` | UK-consultancy legal pages matching the real brand |
| `style.css` / `script.js` | Design system, animations, form validation & lead capture |
| `assets/flags/*.svg` | 33 local vector country flags |
| `assets/fonts/` | Local Space Grotesk variable font |
| `assets/icons.svg` | Local SVG icon sprite |
| `assets/logo.png`, `favicon.ico`, `favicon.png`, `apple-touch-icon.png`, `og-image.png` | Your logo, square favicon set and social share image |
| `robots.txt`, `sitemap.xml` | Search-engine crawling & 36 indexed URLs |
| `.htaccess`, `_headers` | Server security headers (Apache/cPanel and Netlify/Cloudflare Pages) |
| `404.html` | Branded error page (`noindex`) |
| `tools/` | Generators & checks |

## How leads are captured

1. **Every flag card** (4 featured + 29 Schengen + service CTAs + package buttons) opens the quick form with the destination pre-selected.
2. The form asks only for **purpose, name, WhatsApp/mobile, email, consent** — roughly 20 seconds.
3. On submit: generates a reference (`VSL-xxxx`), posts JSON to `LEAD_ENDPOINT`, saves a local backup in `localStorage` (`visalade_leads`), and shows a confirmation with enquiry summary and a pre-filled WhatsApp fast-track link. If remote delivery fails, the visitor's typed details are kept and they are prompted to retry or use WhatsApp.

### Email delivery to info@visalade.co.uk (configured)

Open `script.js` — `LEAD_ENDPOINT` is set to FormSubmit's AJAX endpoint for `info@visalade.co.uk`:

```js
const LEAD_ENDPOINT = 'https://formsubmit.co/ajax/info@visalade.co.uk';
```

Submissions are sent with `_replyto` set to the client's email and `_template: 'table'`. On first use, FormSubmit sends a one-time activation email to `info@visalade.co.uk` — click **Activate** once (submissions made before activation are held and delivered once confirmed). To use Formspree, Web3Forms, Make, Zapier, or your own server instead, replace `LEAD_ENDPOINT`. Core lead fields:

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

> `localStorage` leads are per-visitor/device. Setting `LEAD_ENDPOINT` is essential so every enquiry reaches you from any device.

## Brand & legal details already configured

- **Company:** Visalade Limited, registered in England & Wales
- **Office:** 71–75 Shelton Street, Covent Garden, London, WC2H 9JQ
- **Phone / WhatsApp:** +44 7853 641567 (`wa.me/447853641567`)
- **Email:** info@visalade.co.uk
- **Hours:** Mon–Sat 9:00–18:00 UK Time
- **Fixed fees:** £99 / £165 / £250 + official fee disclosure
- **Disclaimer:** Private consultancy, not affiliated with any government, embassy, consulate, VFS Global or TLScontact

## Deploying

Upload the root folder's contents to your web host's public root (FTP / cPanel / Netlify / Cloudflare Pages). All paths are relative. `robots.txt` and `sitemap.xml` are already generated; submit `https://www.visalade.co.uk/sitemap.xml` in Google Search Console.

### Security hardening already applied

- Content Security Policy (`<meta>` plus `.htaccess` / `_headers`), HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`.
- Every external link uses `rel="noopener noreferrer"`; zero external scripts, stylesheets or fonts.
- Anti-spam form protection: honeypot field, minimum fill time, email/phone/name validation, length caps and duplicate-submit lock.
- Enquiries are emailed via FormSubmit (`LEAD_ENDPOINT` in `script.js`); the former public `leads.html` page has been removed.

### SEO already applied

- Unique `<title>` and `<meta description>` (≤65 / ≤160 chars), canonical URLs, Open Graph + Twitter cards, breadcrumb navigation and valid `LegalService` / `Service` / `FAQPage` / `BreadcrumbList` JSON-LD structured data.
- Unique route notes per destination plus internal links, `robots.txt`, `sitemap.xml` and a branded `404.html`.

## Regenerating & auditing (optional)

```bash
node tools/generate-flags.js       # regenerate 33 SVG flags (if needed)
node tools/generate-pages.js       # regenerate 32 landing pages, 3 legal pages, robots.txt & sitemap.xml
node tools/check-links.js          # verify all internal links & assets
node tools/audit-icons.js          # verify icon sprite references
node tools/audit.js                # SEO, security & form hygiene audit
```

## Support

Plain HTML/CSS/JS — edit content directly in the HTML files. To change the WhatsApp number, replace `447853641567` across files and `WHATSAPP_NUMBER` in `script.js`.
