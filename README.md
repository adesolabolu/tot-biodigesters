# TOT Biodigesters — creative concept site

A fresh, single-page concept for **TOT Green Energy Biodigesters** (Tek Organics & Technology), Port Harcourt. It is separate from the older Webflow-based `tot_biodigesters` site, which is left untouched.

## Run it

```bash
npm run dev
# http://localhost:4173
```

No build step and no dependencies. It is plain HTML, CSS and JavaScript, so it can be hosted on any static host (Netlify, Cloudflare Pages, Vercel, cPanel, Surge).

## What is inside

- `index.html` — all sections and copy
- `assets/css/styles.css` — full design system, responsive rules, reduced-motion support
- `assets/js/main.js` — hero bubbles, flush-to-flame diagram, savings calculator, mobile menu, project carousel, FAQ, WhatsApp lead form
- `assets/fonts/` — self-hosted Anton, Instrument Serif and Space Grotesk
- `assets/images/` — optimised WebP photos, favicon, adire strip, OG image
- `server.js` — tiny zero-dependency preview server

## Design direction

Nigerian editorial-poster energy: forest-green ink, acid lime, pepper orange and paper cream. Anton for loud headlines, Instrument Serif italic for the wink, Space Grotesk for reading. Motifs include a rotating "waste to wealth" seal, an adire-inspired trim strip, a rising-gas-bubble canvas and oversized Naira numbers.

## Interactive parts

1. **Hero bubbles** — canvas bubbles rising behind the hero. Paused off-screen and disabled for reduced motion.
2. **Flush → Cook diagram** — four auto-advancing stages (6 seconds each, paused on hover/focus). Keyboard arrows, Home and End work. Clicking a stage on tablet/mobile scrolls the cutaway into view.
3. **Savings calculator** — three sliders produce yearly savings, five-year net gain, payback and estimated installed cost, then deep-links the result into WhatsApp.
4. **Projects carousel** — snap-scrolling cards with previous/next controls.
5. **Lead form** — validates name and phone, then opens WhatsApp with the details pre-filled.
6. **Mobile menu, FAQ accordion, scroll reveals.**

## Placeholder content to replace before launch

The business name, phone, email, address and base city come from the old TOT site. Everything below is illustrative concept content and must be confirmed with the client:

- Project case studies (Okahia Estate, Okrika, Lekki, 50-room hotel, Lagos estate)
- Guide prices: ₦550,000 to ₦1.45M, "from ₦1.2M", ₦2.4M–₦3.8M old-way estimate
- Savings assumptions: biogas covers 35–80% of cooking gas (capped at 80%), and the installed-cost formula (₦550,000 + ₦90,000 per person)
- Claims: 48-hour install, 25-year life, 2–3 day install, first-year aftercare
- "Most popular" tag and project imagery (some photos are AI-generated stock)

The calculator is a discussion starter, not a quotation. It says so on the page.

## Checks run

- `npm run build` passes (syntax check of server and main script).
- A temporary Playwright pass (31 checks, removed afterwards) covered 1440px desktop, 768px tablet, 390px mobile and reduced-motion mode: fonts and images loaded, no console errors, no sideways page scroll, flush-to-flame steps (click, arrow keys, 6-second auto-advance), calculator defaults, high and low cases with the WhatsApp deep link, exclusive FAQ, carousel buttons, form validation and WhatsApp popup, mobile menu, mobile hero and calculator fit, and reduced-motion behaviour.
