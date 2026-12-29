# sciencebyhugs.com

The main Science By Hugs website. A static site on GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.

**Live:** https://sciencebyhugs.com · **Store:** https://nexus.sciencebyhugs.com

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: what we do, nexus. + pulse., why Hugs, how ordering works, text line |
| `/about/` | Story, values, Stone-Bruckner Group |
| `/contact/` | Text 725-310-7502 (anytime), calls 8–5 Mon–Fri PT, support@sciencebyhugs.com, mailing address |

Policies: none on this site since Dec 29, 2026. Each product keeps its own (Nexus, Gear, Pulse), and the hub will get its own set later.

Every page shows the 21+ / research-use-only gate on first visit (`site.js`, stored in `localStorage` as `sbh-ruo-ack-v1`). Bump the key's version to show it again to everyone.

## Files

- `404.html`: page shown for a wrong address (GitHub Pages picks it up by name).
- `assets/hugs-share.png`: picture shown when a link to the site is texted or posted (1200 x 630).
- `*/index.html`: one file per page, styles in `hugs.css` (gate styles inline).
- `hugs.css`: all styles for Home, About, Contact and 404.
- `assets/home/`: product pictures on the home page.
- `site.js`: RUO gate + service worker registration.
- `sw.js`: network-first cache, each page under its own URL. **Bump `CACHE_NAME` on every release.**
- `assets/`: `hugs-icon.svg` (favicon), `hugs-apple-touch-icon.png`, `hugs-icon-192/512.png`, `hugs-icon-maskable-512.png` (h. in reactor ring, Dec 15 2026), plus legacy product SVGs. `/favicon.ico` for older browsers.

## Brand (hugs. package, approved Nov 15 2026)

- Ground `#0D1116`, surfaces `#121821` / `#161C23`, text `#E8EDF2`, muted `#9AA6B2`
- Reactor blue `#3FB8FF` (hugs. + nexus.), nexus. slate `#2B323C`
- pulse. midnight `#0B1426` + cyan `#22D3EE`
- Inter (800 headings), lowercase product names, no taglines, no health claims.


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
- Contact hours: "Text us anytime · Calls 8 AM–5 PM, Mon–Fri (PT)". Added a Call button (tel:725-310-7502). Floating "Text now" pill (`.text-fab`, sms:) on every page, hidden while the RUO gate is open; text buttons on Home and Contact renamed "Text now" (number not shown under the buttons, Dec 15). legal@sciencebyhugs.com confirmed working.

Next steps:
4. **Launched Dec 15 2026** (website-redesign fast-forwarded to main; live on sciencebyhugs.com).
5. If the TestFlight link changes or the public beta closes, update the pulse. buttons in `/index.html`.
6. Update the Science By Hugs design system artifact (still shows the Oct 24 brand).
7. Optional: real logo SVGs from the brand package to replace the CSS-drawn ring.
