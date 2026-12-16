# sciencebyhugs.com

The main Science By Hugs website. A static site on GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.

**Live:** https://sciencebyhugs.com · **Store:** https://nexus.sciencebyhugs.com

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: what we do, nexus. + pulse., why Hugs, how ordering works, text line |
| `/about/` | Story, values, Stone-Bruckner Group |
| `/contact/` | Text 725-310-7502 (anytime), calls 8–5 Mon–Fri PT, support@sciencebyhugs.com, mailing address |
| `/research-use/` `/terms/` `/privacy/` `/shipping/` `/returns-refunds/` `/communications/` `/quality-safety/` | Issued v1.0 policies (one shared layout), PDFs in `/policies/` |

Every page shows the 21+ / research-use-only gate on first visit (`site.js`, stored in `localStorage` as `sbh-ruo-ack-v1`). Bump the key's version to show it again to everyone.

## Files

- `*/index.html`: one file per page, styles inline (converted from the design canvas).
- `site.css`: page basics, gate overlay, focus outlines, phone heading sizes.
- `site.js`: RUO gate + service worker registration.
- `sw.js`: network-first cache, each page under its own URL. **Bump `CACHE_NAME` on every release.**
- `assets/`: icons and legacy product SVGs.

## Brand (hugs. package, approved Nov 15 2026)

- Ground `#0D1116`, surfaces `#121821` / `#161C23`, text `#E8EDF2`, muted `#9AA6B2`
- Reactor blue `#3FB8FF` (hugs. + nexus.), nexus. slate `#2B323C`
- pulse. midnight `#0B1426` + cyan `#22D3EE`
- Inter (800 headings), lowercase product names, no taglines, no health claims.

Design source: the "sciencebyhugs.com redesign" Design canvas in Claude.

## Handoff

**Dec 15 2026 — site redesign (branch `website-redesign`)**

Done:
- Replaced the single-page "ecosystem" landing with a 7-page site built from the approved mockup.
- New RUO gate (21+, Enter / Leave) on every page.
- nexus. links → `nexus.sciencebyhugs.com`; pulse. "Join the beta" → public TestFlight `https://testflight.apple.com/join/HjWmwH8F`.
- Fixed: zoom was disabled in the viewport; service worker cached every page as `index.html`.
- Removed `styles.css` and `script.js` (old landing).

**Dec 15 2026 — policies + contact hours**

Done:
- Contact hours: "Text us anytime · Calls 8 AM–5 PM, Mon–Fri (PT)". Added a Call button (tel:725-310-7502). Floating "Text now" pill (`.text-fab`, sms:) on every page, hidden while the RUO gate is open; text buttons on Home and Contact renamed "Text now" with the number underneath. legal@sciencebyhugs.com confirmed working.
- 7 policy pages built word-for-word from the **issued** v1.0 PDFs in `Science-By-Hugs/nexus-hugs` → `policies/final/` (Status: Issued, effective Jan 1 2027): Research Use Only, Terms of Use, Privacy, Shipping, Returns & Refunds, Communications, Quality & Safety. Text verified word-for-word against the PDFs; PDFs copied to `/policies/` with a "Download PDF" link on each page.
- An earlier commit used older counsel-review copies from Drive and edited the shipping text. That is fully replaced. No policy wording on this site differs from the issued PDFs.
- `/shipping-refunds/` replaced by `/shipping/` and `/returns-refunds/`; added `/communications/` and `/quality-safety/`. SW cache → v8.

Next steps:
1. **When a policy changes:** update the PDF in nexus-hugs `policies/final/`, then re-run the conversion so the site matches (text must stay word-for-word).
2. **Shipping Policy v1.1 (website only, needs legal review before merge):** changed from issued v1.0 to match operations: SH-01 → 50 states + DC, no local service area; SH-04 → flat $20 per order; SH-05 → 24–48h processing, 5–7 business days delivery; SH-07 → added "Replacement shipments are not provided free of charge, except where Science By Hugs is responsible for the loss or damage, or where a free replacement is legally required." All other clauses unchanged. The v1.0 PDF was removed from `/policies/`; add a v1.1 PDF when issued. **NEXUS (nexus-hugs `policies/final/`) still serves v1.0 and must be updated to v1.1 before Jan 1, since customers sign it there.**
4. Merge once legal signs off on Shipping v1.1; everything else is final.
5. If the TestFlight link changes or the public beta closes, update the pulse. buttons in `/index.html`.
6. Update the Science By Hugs design system artifact (still shows the Oct 24 brand).
7. Optional: real logo SVGs from the brand package to replace the CSS-drawn ring.
