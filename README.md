# sciencebyhugs.com

The main Science By Hugs website. A static site on GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.

**Live:** https://sciencebyhugs.com · **Store:** https://nexus.sciencebyhugs.com

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: what we do, nexus. + pulse., why Hugs, how ordering works, text line |
| `/about/` | Story, values, Stone-Bruckner Group |
| `/contact/` | Text 725-310-7502, support@sciencebyhugs.com, 24/7, mailing address |
| `/research-use/` `/terms/` `/privacy/` `/shipping-refunds/` | Legal pages (one shared layout) |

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

Next steps:
1. **Legal pages are placeholders.** Lawyer-reviewed text for Research Use Policy, Terms, Privacy and Shipping & Refunds must go in before or right after merge.
2. Decide "24/7" vs "Text us anytime" on the Contact page.
3. If the TestFlight link changes or the public beta closes, update the pulse. buttons in `/index.html`.
4. Update the Science By Hugs design system artifact (still shows the Oct 24 brand).
5. Optional: real logo SVGs from the brand package to replace the CSS-drawn ring.
