// The path finder on the home page: three answers, each pointing at a path. The path most answers point at wins;
// with no majority (one answer each), Launch, the middle path. Runs in the browser; nothing is stored or sent.
/** @param {('strategy'|'launch'|'custom')[]} answers @returns {'strategy'|'launch'|'custom'} */
export function recommend(answers) {
  const votes = {};
  for (const a of answers) votes[a] = (votes[a] ?? 0) + 1;
  const top = Object.entries(votes).find(([, n]) => n >= 2);
  return /** @type {any} */ (top ? top[0] : 'launch');
}
