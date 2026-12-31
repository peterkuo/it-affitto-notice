import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { addMonthsClampedDate, parseStrictIsoDate, dayIndexToIso } from './calculator-kit/runtime/calendar.mjs';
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
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="it"[^>]*\bdata-region="IT"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msRliTaxVal"/);
  assert.match(html, /id="msRentLiabVal"/);
  assert.match(html, /id="msExitDateVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual it + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const itKeys = Object.keys(messages.it).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, itKeys);
  assert.deepStrictEqual(zhKeys, itKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.it[field], `Missing it.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.it[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: Cases 1-5 (RLI €67 vs €0, notice rent liability, 6m date math & 30d RLI deadline)', () => {
  // Case 1: 4+4 ordinary regime, €1,000/mo, 6m -> €67 RLI, €6,000 rent, €6,067 total
  const c1 = calc.computeItAffittoNotice({ ...BASE_DEFAULTS, isCedolareSecca: 'false', monthlyRentEur: '1000.00', contractualNoticeMonths: '6' }, { evaluationDate: '2026-06-01' });
  assert.equal(c1.ok, true);
  assert.equal(c1.rliTerminationTaxEur, 6700);
  assert.equal(c1.noticePeriodRentLiabilityEur, 600000);
  assert.equal(c1.totalEarlyTerminationCostEur, 606700);
  assert.equal(c1.rliDeadlineDays, 30);

  // Case 2: 4+4 cedolare secca, €1,000/mo -> €0 RLI
  const c2 = calc.computeItAffittoNotice({ ...BASE_DEFAULTS, isCedolareSecca: 'true', monthlyRentEur: '1000.00', contractualNoticeMonths: '6' }, { evaluationDate: '2026-06-01' });
  assert.equal(c2.ok, true);
  assert.equal(c2.rliTerminationTaxEur, 0);
  assert.equal(c2.totalEarlyTerminationCostEur, 600000);

  // Case 3: 3+2 concordato, 3m contractual notice, €800/mo -> €2,400 notice rent
  const c3 = calc.computeItAffittoNotice({ ...BASE_DEFAULTS, contractType: '3_plus_2', monthlyRentEur: '800.00', contractualNoticeMonths: '3' }, { evaluationDate: '2026-06-01' });
  assert.equal(c3.ok, true);
  assert.equal(c3.noticePeriodRentLiabilityEur, 240000);
  assert.equal(c3.isShorterThanStatutory, true);

  // Case 4: 2026-01-15 + 6m = 2026-07-15
  const term4 = addMonthsClampedDate(parseStrictIsoDate('2026-01-15').value, 6);
  assert.equal(term4.iso, '2026-07-15');

  // Case 5: 2026-07-31 + 30d = 2026-08-30
  const term5 = addMonthsClampedDate(parseStrictIsoDate('2026-01-31').value, 6);
  assert.equal(term5.iso, '2026-07-31');
  assert.equal(dayIndexToIso(term5.dayIndex + c1.rliDeadlineDays), '2026-08-30');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeItAffittoNotice AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeItAffittoNotice(c.input, opt);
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

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal EUR, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, monthlyRentEur: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentEur: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentEur: '500000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentEur: '1,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, monthlyRentEur: '1000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, contractualNoticeMonths: '0' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, contractualNoticeMonths: '7' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, contractualNoticeMonths: '3.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, contractType: 'commerciale' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, isCedolareSecca: 'yes' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, receiptDate: '2026-02-30' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, receiptDate: '15/01/2026' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeItAffittoNotice(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('it-affitto-notice', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/it-affitto-notice/');
  assert.equal(shell.getCleanShareUrl('it-affitto-notice', { protocol: 'https:', origin: 'https://example.test', pathname: '/it-affitto-notice/' }), 'https://example.test/it-affitto-notice/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, contractType: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeItAffittoNotice(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
