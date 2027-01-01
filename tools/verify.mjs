import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="CA"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msRrspVal"/);
  assert.match(html, /id="msRefundVal"/);
  assert.match(html, /id="msTotalRoomVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual en + fr + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const frKeys = Object.keys(messages.fr).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(frKeys, enKeys);
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages.fr[field], `Missing fr.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages.fr[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T2 statutory regression guards: 2026 18%-PA RRSP cap (C$33,810), TFSA C$7k/C$109k, FHSA C$8k/C$40k, flat MTR refund & 1%/mo penalty', () => {
  const mid = calc.computeCaRrspTfsa({ ...BASE_DEFAULTS }, { evaluationDate: '2026-06-01' });
  assert.equal(mid.ok, true);
  assert.equal(mid.rrspNewRoom2026Cad, 1800000);
  assert.equal(mid.tfsaAnnualLimitCad, 700000);
  assert.equal(mid.tfsaCumulativeLimitCad, 10900000);
  assert.equal(mid.fhsaAvailableRoomCad, 800000);
  assert.equal(mid.fhsaLifetimeLimitCad, 4000000);
  assert.equal(mid.rrspTaxRefundCad, 300000);

  const capped = calc.computeCaRrspTfsa({ ...BASE_DEFAULTS, priorYearEarnedIncomeCad: '200000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(capped.ok, true);
  assert.equal(capped.rrspNewRoom2026Cad, 3381000);
  assert.equal(capped.rrspHitCap, true);

  const withPa = calc.computeCaRrspTfsa({ ...BASE_DEFAULTS, pensionAdjustmentCad: '5000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(withPa.ok, true);
  assert.equal(withPa.rrspNewRoom2026Cad, 1300000);

  const over = calc.computeCaRrspTfsa({ ...BASE_DEFAULTS, plannedRrspContribCad: '23000.00', plannedTfsaContribCad: '10000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(over.ok, true);
  assert.equal(over.rrspMonthlyPenaltyCad, 3000);
  assert.equal(over.tfsaMonthlyPenaltyCad, 3000);
  assert.equal(over.totalMonthlyPenaltyCad, 6000);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeCaRrspTfsa AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeCaRrspTfsa(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal CAD, negative values, out-of-range MTR, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, priorYearEarnedIncomeCad: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, priorYearEarnedIncomeCad: '5000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, priorYearEarnedIncomeCad: '100,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, priorYearEarnedIncomeCad: '100000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, pensionAdjustmentCad: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, unusedRrspRoomCad: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, plannedRrspContribCad: '10,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, tfsaUnusedRoomCad: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, plannedTfsaContribCad: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, fhsaEligibility: 'invalid' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, plannedFhsaContribCad: '40000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, marginalTaxRatePct: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, marginalTaxRatePct: '60.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, marginalTaxRatePct: '30.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeCaRrspTfsa(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('ca-rrsp-tfsa', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/ca-rrsp-tfsa/');
  assert.equal(shell.getCleanShareUrl('ca-rrsp-tfsa', { protocol: 'https:', origin: 'https://example.test', pathname: '/ca-rrsp-tfsa/' }), 'https://example.test/ca-rrsp-tfsa/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, fhsaEligibility: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeCaRrspTfsa(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
