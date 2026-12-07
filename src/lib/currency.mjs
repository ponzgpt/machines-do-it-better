// "From" prices for the three paths in the visitor's currency, US dollars when unknown (Javier, 2026-10-21).
// USD is the source (the ladder copies launch.tonysimons.dev, Javier 2026-12-07); EUR and GBP are rounded down.
// ponytail: fixed table, not live FX; revisit when a rate moves >5% or Javier sets final prices.
export const FROM = {
  strategy: { USD: 99, EUR: 95, GBP: 79 },
  launch: { USD: 299, EUR: 279, GBP: 239 },
  custom: { USD: 600, EUR: 560, GBP: 480 },
};
export const CURRENCIES = /** @type {const} */ (['USD', 'EUR', 'GBP']);

const GBP_ZONES = ['Europe/London', 'Europe/Belfast', 'Europe/Guernsey', 'Europe/Jersey', 'Europe/Isle_of_Man', 'Europe/Gibraltar'];
const EUR_ZONES = ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta', 'Europe/Lisbon', 'Atlantic/Madeira', 'Atlantic/Azores',
  'Europe/Paris', 'Europe/Monaco', 'Europe/Andorra', 'Europe/Berlin', 'Europe/Busingen', 'Europe/Rome', 'Europe/Vatican',
  'Europe/San_Marino', 'Europe/Malta', 'Europe/Amsterdam', 'Europe/Brussels', 'Europe/Luxembourg', 'Europe/Vienna',
  'Europe/Dublin', 'Europe/Helsinki', 'Europe/Mariehamn', 'Europe/Athens', 'Asia/Nicosia', 'Asia/Famagusta',
  'Europe/Bratislava', 'Europe/Ljubljana', 'Europe/Zagreb', 'Europe/Tallinn', 'Europe/Riga', 'Europe/Vilnius', 'Europe/Podgorica'];
const GBP_REGIONS = ['GB', 'GG', 'JE', 'IM', 'GI'];
const EUR_REGIONS = ['ES', 'PT', 'FR', 'MC', 'AD', 'DE', 'IT', 'VA', 'SM', 'MT', 'NL', 'BE', 'LU', 'AT', 'IE', 'FI', 'AX',
  'GR', 'CY', 'SK', 'SI', 'HR', 'EE', 'LV', 'LT', 'ME'];

/** Where the visitor is (time zone) beats the language they speak; unknown means USD. */
export function detectCurrency(timeZone = '', languages = []) {
  if (GBP_ZONES.includes(timeZone)) return 'GBP';
  if (EUR_ZONES.includes(timeZone)) return 'EUR';
  if (timeZone) return 'USD';
  const regions = languages.map((l) => l.split('-')[1]?.toUpperCase()).filter(Boolean);
  if (regions.some((r) => GBP_REGIONS.includes(r))) return 'GBP';
  if (regions.some((r) => EUR_REGIONS.includes(r))) return 'EUR';
  return 'USD';
}

// Each currency is written the way its own market writes it; only euros follow the page language.
const LOCALE = { USD: 'en-US', GBP: 'en-GB', EUR: { es: 'es-ES', en: 'en-IE' } };

/** "$299", "£239", "279 €" (es) or "€279" (en). Unknown currencies fall back to USD; ids with no price give null. */
export function formatFrom(id, currency, lang = 'es') {
  const cur = CURRENCIES.includes(currency) ? currency : 'USD';
  const amount = FROM[id]?.[cur];
  if (amount == null) return null;
  const locale = typeof LOCALE[cur] === 'string' ? LOCALE[cur] : LOCALE[cur][lang] ?? 'en-IE';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(amount);
}
