# machines-do-it-better
MDIB's site: 1:1 sessions with Javier to set up a private AI agent the client owns (Strategy, Launch, Custom; bookings not open, access list = newsletter), plus the free own-agent guide. Spanish at `/`, English at `/en/`. Live: https://mdib.technoir.cloud

## Commands
- Check (before every commit and deploy): `npm run check && npm run build` (catalog, selling guard, guide facts, PDF stamp; the build scans built HTML, .md and .txt)
- Dev: `npm run dev`
- Deploy: `./scripts/deploy.sh`
- PDF (after any edit to `src/guide/`, needs local Chrome; the check fails until you do): `npm run pdf`
- OG cards and the dithered plate (after changing the home headline or palette): `python3 scripts/build-og.py`

## Non-negotiables
1. Statuses live only in `src/catalog.mjs` (layers, products, the home's how-it-works steps); badges read it and the build fails if one disagrees. Modest status wins; "Previsto" is intent, never working.
2. True today, and only this (Javier, 2026-11-14): the site is built by agents to his spec and tests; first-line support is agent-first. Never state or imply clients, reviews, counts or results; public repos stand in for proof.
3. Selling is Stripe Payment Links only (`stripeLink`, plain link, new tab); `null` disables the button. All null. "From" prices live only in `src/lib/currency.mjs` and show only on home and products (the check enforces it), plus the guide's cited third-party prices. Prices are provisional (Javier, 2026-12-07).
4. **Before the first `stripeLink`:** set a business `EMAIL` and `ADDRESS` in `src/site.ts` and have `/legal` reviewed for distance selling. The build fails otherwise; until then nothing builds a `mailto:`.
5. The offer is 1:1 sessions with Javier (decided 2026-12-07). Never ask for secrets in forms or email; remote access only by a one-time code the client creates. `scripts/check-content.mjs` blocks guarantees, testimonials, "Atlas", a newsletter cadence and a running pilot.
6. No analytics, cookies, local storage, pop-up or third-party request on load; subscribing is a plain link to Beehiiv. Adding any request means rewriting `/legal` first.
7. Hero speaks problem first, no jargon (soberanía, ontología, arnés, stack) above the fold; jargon is explained on first use. Javier speaks in the first person on the paths, sessions and `/sobre/`; facts about him only from his public CV, never engineering seniority or a Nous affiliation.
8. Design is a black-on-white technical dossier. Only diagram lines move (draw-on, skipped under reduced motion, visible without JS); one static dithered plate.
9. All copy lives in `src/i18n.ts`, both languages; URLs in `src/routes.mjs`. Layer names (Plano, Forja, Guardia, Puente) stay Spanish in both. "Plano" also names an unrelated open-source agent proxy (Katanemo); kept by decision.
10. The guide lives once per language in `src/guide/{es,en}.mjs`; page, .md and PDF come from it; every price cites a dated source.
11. Old `/es/...` URLs 301 to `/...` in `nginx.conf`; keep them and `expires -1` for HTML.
12. Publishing changes needs Javier's explicit yes. Never modify `mdib-ops` from here.
