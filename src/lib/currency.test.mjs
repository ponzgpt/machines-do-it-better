import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectCurrency, formatFrom, FROM } from './currency.mjs';

test('time zone decides the currency; unknown is USD', () => {
  assert.equal(detectCurrency('Europe/London', ['es-ES']), 'GBP');
  assert.equal(detectCurrency('Europe/Madrid', ['en-GB']), 'EUR');
  assert.equal(detectCurrency('America/Mexico_City', ['es-MX']), 'USD');
  assert.equal(detectCurrency('', ['en-GB']), 'GBP');
  assert.equal(detectCurrency('', ['es']), 'USD');
  assert.equal(detectCurrency(), 'USD');
});

test('prices format per currency and fall back to USD', () => {
  assert.equal(formatFrom('launch', 'USD', 'es'), '$299');
  assert.equal(formatFrom('launch', 'GBP', 'en'), '£239');
  assert.equal(formatFrom('strategy', 'EUR', 'en'), '€95');
  assert.match(formatFrom('custom', 'EUR', 'es'), /^560\s€$/);
  assert.equal(formatFrom('strategy', 'XYZ'), '$99');
  assert.equal(formatFrom('guide', 'USD'), null);
});

test('the ladder climbs in every currency', () => {
  for (const cur of ['USD', 'EUR', 'GBP']) assert.ok(FROM.strategy[cur] < FROM.launch[cur] && FROM.launch[cur] < FROM.custom[cur]);
});
