// The status table: the single source for every status badge on the site (layers and products).
// Statuses are decided from evidence in the private repo ponzgpt/mdib-ops and in this repo; when the evidence
// is unclear the more modest one wins. Javier corrects them here, nowhere else. The words shown for each
// status, and every name and description, live in src/i18n.ts (both languages).
//
// available = exists and can be used or downloaded today · building = being built · planned = only intent.

/** @typedef {'available' | 'building' | 'planned'} Status */
export const STATUSES = /** @type {const} */ (['available', 'building', 'planned']);

/** The four layers. Names are Spanish in both languages (Javier, 2026-11-14; layer one renamed from Atlas to Plano the same day). */
export const layers = [
  { id: 'plano', name: 'Plano', status: /** @type {Status} */ ('planned'),
    evidence: 'mdib-ops distribution/skills/mdib-core/SKILL.md (8-item setup list only); strategy/product-architecture.md ("esquema de configuración por cliente" is still a gate)' },
  { id: 'forja', name: 'Forja', status: /** @type {Status} */ ('building'),
    evidence: 'mdib-ops distribution/distribution.yaml (v0.1.0, maturity alpha), distribution/SOUL.md, distribution/skills/ (4 skills); STATUS.md (installed and verified on a test instance, then removed)' },
  { id: 'guardia', name: 'Guardia', status: /** @type {Status} */ ('planned'),
    evidence: 'mdib-ops distribution/SOUL.md (written rules only); operations/support-boundaries.md; this repo src/guide/es.mjs step 7 (backups "sin verificar")' },
  { id: 'puente', name: 'Puente', status: /** @type {Status} */ ('planned'),
    evidence: 'this repo src/guide/es.mjs step 3 (cloud vs local model); no MDIB software in mdib-ops' },
];

/**
 * What a visitor can take away: the free guide and the three paid paths (Strategy, Launch, Custom), a 1:1 model
 * copied from launch.tonysimons.dev by Javier's decision of 2026-12-07 (it replaces the agent-run private pilot).
 * `stripeLink` is a Stripe Payment Link (hosted checkout, new tab): null means bookings are not open, and the
 * button says so while the "from" price (src/lib/currency.mjs) is still shown. Before the first non-null link,
 * EMAIL and ADDRESS in src/site.ts must be set and /legal reviewed for distance selling: the build fails otherwise.
 * `depth` is the 1–5 meter on each path card. A path is "building" until bookings open, never "available" before.
 * @type {{ id: 'guide' | 'strategy' | 'launch' | 'custom', status: Status, free: boolean, depth: number, stripeLink: string | null, evidence: string }[]}
 */
export const products = [
  { id: 'guide', status: 'available', free: true, depth: 1, stripeLink: null,
    evidence: 'this repo src/guide/{es,en}.mjs, public/*.pdf, built .md endpoints' },
  { id: 'strategy', status: 'building', free: false, depth: 2, stripeLink: null,
    evidence: 'Javier 2026-12-07: adopt the session model; no booking, payment or business contact exists yet' },
  { id: 'launch', status: 'building', free: false, depth: 4, stripeLink: null,
    evidence: 'Javier 2026-12-07; the guide (src/guide/) is the tested install path a Launch session follows; bookings not open' },
  { id: 'custom', status: 'building', free: false, depth: 5, stripeLink: null,
    evidence: 'Javier 2026-12-07; scoped and quoted on application; bookings not open' },
];

/**
 * How a session goes (home, "Cómo funciona"), with who does each step. Bookings are not open, so the steps that
 * need them are "building"; first-line support by an agent is true today (Javier, 2026-11-14).
 * who: 'you' | 'person' | 'agent' | 'agent+person'.
 * @type {{ id: string, who: 'you' | 'person' | 'agent' | 'agent+person', status: Status, evidence: string }[]}
 */
export const steps = [
  { id: 'step-path', who: 'you', status: 'available',
    evidence: 'the three paths and the path finder are on the home page today' },
  { id: 'step-book', who: 'you', status: 'building',
    evidence: 'Javier 2026-12-07: booking and payment (Stripe Payment Links) not set up; EMAIL and ADDRESS null in src/site.ts' },
  { id: 'step-session', who: 'person', status: 'building',
    evidence: 'Javier 2026-12-07: 1:1 sessions with Javier; none booked yet' },
  { id: 'step-followup', who: 'agent+person', status: 'building',
    evidence: 'Javier 2026-12-07: 7 days of written follow-up after Launch; needs the business email' },
  { id: 'step-support', who: 'agent', status: 'available',
    evidence: 'Javier, positioning grill 2026-11-14: "support is handled by an agent first" selected as true today' },
];

/** Problems that must stop the build: selling anything while the site has no business email or postal address. */
export function sellingGuard(items, { email, address }) {
  const selling = items.filter((p) => p.stripeLink !== null);
  const out = [];
  if (selling.length && (!email || !address))
    out.push(`stripeLink set for ${selling.map((p) => p.id).join(', ')} while ${[!email && 'EMAIL', !address && 'ADDRESS'].filter(Boolean).join(' and ')} is null in src/site.ts: set a business email and postal address and review the legal pages for distance selling first`);
  for (const p of items) {
    if (p.stripeLink !== null && !/^https:\/\/(buy\.stripe\.com|checkout\.stripe\.com)\//.test(p.stripeLink)) out.push(`${p.id}: stripeLink is not a Stripe Payment Link`);
    if (p.stripeLink !== null && p.status !== 'available') out.push(`${p.id}: on sale but status is ${p.status}`);
  }
  return out;
}
