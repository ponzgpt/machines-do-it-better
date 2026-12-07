// Runs after the build: fails if a built page or the guide's .md shows a [PLACEHOLDER], a personal email,
// a broken mailto, a promise operations/support-boundaries.md (ponzgpt/mdib-ops) forbids, a guarantee, or a
// testimonial (there are no clients yet), in either language. Since 2026-12-07 MDIB sells 1:1 sessions, so
// "sesión", "llamada" and "diagnóstico" are allowed again.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { products, layers, steps, sellingGuard } from '../src/catalog.mjs';
import { EMAIL, ADDRESS } from '../src/site.ts';

const PLACEHOLDER = /\[[A-ZÁÉÍÓÚÑ0-9][^\]\n]{0,60}\]/;
const FORBIDDEN = [
  // support-boundaries.md
  /soporte para siempre/i, /sin mantenimiento/i, /100\s*%\s*aut[oó]nomo/i, /nunca falla/i, /sustituye por completo/i,
  /support forever/i, /maintenance[- ]free/i, /100\s*%\s*autonomous/i, /never fails/i, /fully replaces/i,
  /\bSLA\b/, /soporte prioritario/i, /priority support/i, /\/\s*(mes|month)\b/i, /\bERP\b/,
  // ("a medida" / "bespoke" were banned with the retired offer; since 2026-11-14 the bespoke private agent IS the offer.)
  // Positioning grill, 2026-11-14: layer one is Plano, not Atlas; no newsletter cadence is promised; no pilot is running.
  /\batlas\b/i, /lunes a viernes/i, /monday to friday/i, /piloto(s)?( privado(s)?)? en curso/i,
  /pilots? (is |are )?(in progress|under ?way)/i,
  // No guarantees; the Founder Pilot name stays retired (2026-11-13). No testimonials until a real client agrees
  // to one in writing: rule 2 of AGENTS.md (no clients, counts or results) still holds.
  /garantiz/i, /garant[ií]a/i, /\bguarantee/i, /piloto fundador/i, /founder pilot/i,
  /testimoni/i, /rese[ñn]as? de clientes/i, /\bclient reviews?\b/i, /★/,
  // Copied from Tony Simons' page: never claim client receipts, recent sessions or outcomes we don't have.
  /recibos? de clientes/i, /client receipts?/i, /sesiones? reciente/i, /recent sessions?/i,
  /@gmail\.com/i,
];
// Checked against the raw file, not just the visible text.
// No pop-up (removed 2026-11-14): no <dialog> in any page.
const RAW = [/mailto:(null|undefined)\b/i, /mailto:["'?]/i, /@gmail\.com/i, /<dialog\b/i];
// Prices only where they belong: the paths' "from" prices on the home and products pages (2026-12-07), and the
// third-party prices the guide cites with a source (its page and .md).
const PRICE = /\d[\d.,]*\s?(€|EUR\b|USD\b|GBP\b|£)|(€|£|US\$|\$)\s?\d/;
const GUIDE_PAGES = /(^|\/)(guia|en\/guide)\/index\.html$/;
const PRICED_PAGES = /(^|\/)(dist|en)\/(productos\/|products\/)?index\.html$/;

/** Visible text of an HTML page: no scripts, styles or tags. */
export const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');

export function problems(file, path = '') {
  // In Markdown, a link's [text](url) is not a placeholder: keep only the text.
  const text = /<html/i.test(file) ? visibleText(file) : file.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  const out = [];
  const ph = text.match(PLACEHOLDER);
  if (ph) out.push(`placeholder ${ph[0]}`);
  for (const re of FORBIDDEN) if (re.test(text)) out.push(`forbidden ${re}`);
  for (const re of RAW) if (re.test(file)) out.push(`forbidden in source ${re}`);
  if (/<html/i.test(file) && !GUIDE_PAGES.test(path) && !PRICED_PAGES.test(path) && PRICE.test(text)) out.push(`price ${text.match(PRICE)[0]}`);
  return out;
}

// Every status badge in the built HTML must say what src/catalog.mjs says for its item.
const STATUS_OF = Object.fromEntries([...layers, ...products, ...steps].map((i) => [i.id, i.status]));
export const badgeProblems = (html) => [...html.matchAll(/data-item="([^"]+)" data-status="([^"]+)"/g)]
  .filter(([, id, st]) => STATUS_OF[id] !== st).map(([, id, st]) => `badge for ${id} says ${st}, catalog says ${STATUS_OF[id]}`);

const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(join(dir, e.name)) : /\.(html|md|txt)$/.test(e.name) ? [join(dir, e.name)] : []);

if (import.meta.url === `file://${process.argv[1]}`) {
  // Self-test: the check must catch what it exists to catch, and nothing it shouldn't.
  const must = ['<html><p>[EMAIL]</p></html>', '<html><p>Never fails</p></html>', '<html><a href="mailto:x@gmail.com">x</a></html>',
    '<html><a href="mailto:null?subject=x">Book</a></html>', '<html><p>Client receipts</p></html>', '<html><p>Te lo garantizo</p></html>', '<html><p>Testimonios</p></html>',
    '<html><p>Capa Atlas</p></html>', '<html><p>De lunes a viernes</p></html>', '<html><p>Piloto privado en curso</p></html>',
    '<html><p>Desde 99 €</p></html>', '<html><dialog open>x</dialog></html>'];
  const mustNot = ['<html><p>ok</p><script>a[0]</script></html>', '# Guía\n\n- [Fuente](https://example.com)\n', '# Guía\n\n5,99 € al mes sin IVA\n',
    '<html><p>Reserva una sesión de estrategia por videollamada</p></html>'];
  if (must.some((h) => !problems(h).length) || mustNot.some((h) => problems(h).length)
    || problems('<html><p>5,99 €</p></html>', 'dist/guia/index.html').length
    || problems('<html><p>Desde $299</p></html>', 'dist/index.html').length || problems('<html><p>Desde $299</p></html>', 'dist/en/products/index.html').length
    || !problems('<html><p>Desde $299</p></html>', 'dist/manifiesto/index.html').length) {
    console.error('check-content self-test failed'); process.exit(1);
  }
  // Nothing may be sold while the site has no business email and postal address (decision of 2026-11-14).
  const guard = sellingGuard(products, { email: EMAIL, address: ADDRESS });
  if (sellingGuard([{ id: 't', status: 'available', stripeLink: 'https://buy.stripe.com/x', price: '1' }], { email: null, address: 'a' }).length === 0) {
    console.error('check-content self-test failed (selling guard)'); process.exit(1);
  }
  if (guard.length) { console.error(guard.join('\n')); process.exit(1); }
  const all = files('dist');
  const bad = all.flatMap((f) => {
    const src = readFileSync(f, 'utf8');
    return [...problems(src, f), ...badgeProblems(src)].map((p) => `${f}: ${p}`);
  });
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  console.log(`check-content: ${all.length} built files clean (${all.filter((f) => f.endsWith('.md')).length} .md)`);
}
