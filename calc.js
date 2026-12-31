/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.itAffittoNoticeCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('it-affitto-notice: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "it-2026",
    region: "IT",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Agenzia delle Entrate · Legge 431/1998 & Legge 392/1978",
    officialUrl: "https://www.agenziaentrate.gov.it/portale/web/guest/schede/fabbricatiterreni/registrazione-contratti-locazione/risoluzione-del-contratto",
    currency: "EUR",
    timeZone: "Europe/Rome"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'it-affitto-notice-state-v2',
    mirrorV2: 'it-affitto-notice-mirror-v2',
    optIn: 'it-affitto-notice-optin-v2',
    optInGen: 'it-affitto-notice-optingen-v2',
    lang: 'it-affitto-notice-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "contractType": "4_plus_4",
  "isCedolareSecca": "true",
  "monthlyRentEur": "1000.00",
  "contractualNoticeMonths": "6",
  "receiptDate": "2026-01-15"
});

  const PRESETS = Object.freeze({
  "ordinary44": {
    "contractType": "4_plus_4",
    "isCedolareSecca": "false",
    "monthlyRentEur": "1000.00",
    "contractualNoticeMonths": "6",
    "receiptDate": "2026-01-15"
  },
  "cedolare44": {
    "contractType": "4_plus_4",
    "isCedolareSecca": "true",
    "monthlyRentEur": "1000.00",
    "contractualNoticeMonths": "6",
    "receiptDate": "2026-01-15"
  },
  "concordato32": {
    "contractType": "3_plus_2",
    "isCedolareSecca": "true",
    "monthlyRentEur": "800.00",
    "contractualNoticeMonths": "3",
    "receiptDate": "2026-01-15"
  },
  "rliMonthEnd": {
    "contractType": "4_plus_4",
    "isCedolareSecca": "false",
    "monthlyRentEur": "1200.00",
    "contractualNoticeMonths": "6",
    "receiptDate": "2026-01-31"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeItAffittoNotice: evaluate,
    evaluateRuntimeWithDrafts
  });
});
