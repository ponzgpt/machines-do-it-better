# MDIB — web (handoff)

> Archived on 21 October 2026 from `machines-do-it-better/web/`. The resolutions in the table are already applied in `src/`; this is history, not current instructions.

Landing page for **Machines Do It Better (MDIB)**, Javier's business: a productized personal AI agent service for **individuals and companies**. It comes from a design session in Claude (claude.ai, 1 October 2026) and is handed over here for further development.

## ⚠️ Conflicts with the business repo strategy — and how they are resolved

The landing page was designed **without access to `ponzgpt/machines-do-it-better`** and contradicts documents already decided there. **The business repo takes precedence over this site's copy.** Resolutions for v1 (apply them without asking; Javier iterates afterwards):

| # | Conflict | v1 resolution |
|---|---|---|
| 1 | Monthly plans in €/month vs. a one-off paid pilot of £100–250 with the price set after a diagnosis (`strategy/offer-v0.md`) | Remove the 4 plans. A single offer: **Founder Pilot** (*Piloto Fundador*) — free 20–30 min diagnosis → fixed-price proposal. No figure on the page (the £/€ currency is undecided). Logged as an open decision. |
| 2 | "We monitor it… every month", "Priority support", "SLA" vs. `operations/support-boundaries.md` | Remove. Use the permitted public promise, verbatim: "Includes guided delivery, documentation and a 14-day guarantee on the agreed scope." (Spanish original: «Incluye entrega guiada, documentación y 14 días de garantía sobre el alcance acordado.») None of the forbidden promises from that document. |
| 3 | Multiple agents / ERP / CRM vs. **one use case and up to two workflows** | Rewrite outcomes and steps to that scope. The hero examples, as examples, can stay if they are a single case per persona. |
| 4 | "Companies → Custom" vs. the thesis ("professionals and small non-technical teams"; no custom consulting) | Keep the selector, but the segment becomes **"For me" / "For my business or team"** (freelancers and small teams). Drop "Custom", ERP, own infrastructure and SLA. |
| 5 | "Open models on own infrastructure" vs. `strategy/product-architecture.md` | Describe what is real: one Hermes Cloud (Nous Research) instance per client, with an account in the client's name, isolated, and a Telegram channel at the start. Hermes may be named in "Under the hood", not above it. |
| 6 | Brand: the newsletter is renamed The Signal (`STATUS.md`) | The service website stays **MDIB**. Do not link to The Signal unless you find its real public URL. |
| 7 | `[...]` placeholders | **None visible in production.** Whatever is unknown is rephrased or removed, and listed in the README as pending. Contact: look for the email in Javier's repos; if there is none, the CTA goes to a `mailto:` with the email Javier confirms (that is the only thing to ask him). |
| 8 | Legal (Spain) | Minimal legal notice and privacy page based on `legal/sole-trader-launch-checklist.md`, marked as provisional. No analytics or cookies, so no banner is needed. |

What does fit and stays: "we sell outcomes, not Hermes" (verbatim in `offer-v0.md`), the initial diagnosis, human approval on sensitive actions, Spain Spanish and the aesthetic.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | **The starting point.** Dependency-free HTML/CSS/JS, faithfully converted from the design. Open it directly in the browser. |
| `reference/Main.dc.html` | The original design in Design Component format (claude.ai design canvas). **It does not work outside that editor**, so it is reference only. Do not edit it. |
| `reference/canvas.json` | The index of the original canvas. Reference only. |

Original design (private, inside Javier's account): https://claude.ai/artifact/JET57xZHe9CK1hP7EhL6Wj

## Original briefing (Javier's words)

> Website for Machines Do It Better with a hero suited to selling a productized personal AI agent service. We sell the outcomes, not the technology behind them (Hermes Agent, LLMs, etc.), but a section further down explains how we use the most current and suitable technologies for each case. The hero must disambiguate between individual and business inquiries.

## Decisions made

- **Positioning:** outcomes are sold. Technology only appears in the `#tecnologia` section ("Under the hood"), near the end.
- **Individual/company disambiguation:** a selector in the hero ("For me" / "For my company") changes the headline, the CTAs, the example panel, "Outcomes", "Plans" and the pricing note. It is implemented with `body[data-mode="personal|business"]` and the `.only-personal` / `.only-business` classes. Both variants are in the HTML (better for SEO than generating them with JS).
- **Direct links per segment:** `?para=empresa` or `#empresa` opens the page in business mode, for B2B campaigns.
- **Aesthetic:** warm grey paper `#F3F2EE`, ink `#121211` and signal-orange accent `#FF5A1F`. Archivo (wide, heavy) for headlines, IBM Plex Sans for body text and IBM Plex Mono for labels and data. Square borders, no gradients or shadows. The tokens are in `:root`.
- **Honest content:** the hero panel carries the label "Illustrative example". There are no invented metrics, client logos or testimonials. Every unknown datum goes in square brackets.
- **Language:** Spain Spanish. Prices in €, VAT included for individuals and excluded for companies.

## Pending: placeholders Javier must fill in

Find them with `grep -n "\[" index.html`:
- `[PRECIO]` (price): price of the four plans and of sign-ups.
- `[N]`: onboarding days, team size and number of users.
- `[EMAIL]`: contact email (`mailto:` CTAs and footer).
- `[UE / infraestructura propia — CONFIRMAR]` (EU / own infrastructure — CONFIRM) and the data-processing details: **this is a legal commitment, not marketing text**. Do not fill it in without confirming with Javier.
- `[CONDICIONES]` (terms), `[CONDICIONES DE CANCELACIÓN]` (cancellation terms), `[AVISO LEGAL]` (legal notice), `[PRIVACIDAD]` (privacy).

## Risks and objections raised in the design session

1. The selector requires a click before the visitor sees "their" message. If B2B and B2C traffic arrive through different channels, it is better to have separate URLs (`/empresas`) than to depend on the toggle.
2. Selling to individuals and companies from the same homepage can reduce credibility with business clients. If one of the two segments gains traction first, the homepage should be for that segment.
3. A "productized" service without a public price is perceived as consulting. Either publish the prices or remove the plans section.
4. The technology section mentions Hermes Agent. Adjust the description to what `strategy/product-architecture.md` says (Hermes Cloud from Nous Research, one instance per client).

## Suggested next steps (confirm with Javier before doing them)

- Mobile navigation: at 390 px the menu breaks onto two lines; a collapsible menu is needed.
- Decide the stack and hosting (pure static, Astro, etc.) and the domain.
- Contact form or booking link (Cal.com or similar) instead of `mailto:`.
- Legal pages (legal notice, privacy, and cookies if there is analytics), mandatory in Spain.
- OG/Twitter meta, favicon and privacy-respecting analytics (Javier values digital sovereignty and open source; no Google Analytics by default).
- Optional: split `/empresas` into its own page (see risk 1).

## Rules for working here

- Javier is not a developer by training: explain technical decisions in plain language and ask before choosing stack, hosting or paid services.
- Keep the defined aesthetic and tone unless he asks to change them.
- Do not invent data, testimonials or figures.
