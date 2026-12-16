# sciencebyhugs.com

The main Science By Hugs website. A static site on GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.

**Live:** https://sciencebyhugs.com · **Store:** https://nexus.sciencebyhugs.com

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: what we do, nexus. + pulse., why Hugs, how ordering works, text line |
| `/about/` | Story, values, Stone-Bruckner Group |
| `/contact/` | Text 725-310-7502 (anytime), calls 8–5 Mon–Fri PT, support@sciencebyhugs.com, mailing address |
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

**Dec 15 2026 — policies + contact hours**

Done:
- Contact hours: "Text us anytime · Calls 8 AM–5 PM, Mon–Fri (PT)".
- Policy pages filled from the NEXUS v1.0 counsel-review drafts in Drive (Office of Legal Affairs): Research Use Only Policy, Terms of Use, Privacy Policy, Returns & Refunds v1.0, Shipping v0.1 "Matched". Internal counsel notes removed; wording kept close to the drafts. Pages say "Version 1.0 · Effective January 1, 2027". Renamed "Terms of Service" → "Terms of Use" and "Research Use Policy" → "Research Use Only Policy" site-wide to match.
- **Shipping section changed from the counsel draft to match current operations** (needs counsel sign-off): ships to 50 states + DC (draft: local Las Vegas area standard, 50 states for eligible items only); flat $20 per order (draft: varies by provider); 24–48h processing + 5–7 business days stated (draft: "communicated separately"); local-delivery wording removed.
- Refunds: added "Unpaid orders are canceled automatically after 24 hours" (current practice).
- Privacy §10: deletion timing (14-day recovery, 30-day target) stated as fact; the draft says counsel must confirm it.

Next steps:
1. **Do not merge until counsel signs off.** All four drafts are marked "counsel review, not issued", and the Privacy and RUO drafts say not to publish until confirmed.
2. Add the vendor no-free-reship rule to Shipping §5 once its exact wording is decided.
3. Confirm legal@sciencebyhugs.com is a working mailbox (the policies route appeals, deletion and complaints there).
4. Confirm the NEXUS features the Privacy Policy promises (Privacy & Security Center, cookie preferences, optional MFA, inactivity notices) are live by Jan 1, or soften the wording.
5. If the TestFlight link changes or the public beta closes, update the pulse. buttons in `/index.html`.
6. Update the Science By Hugs design system artifact (still shows the Oct 24 brand).
7. Optional: real logo SVGs from the brand package to replace the CSS-drawn ring.
