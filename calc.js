/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.caRrspTfsaCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('ca-rrsp-tfsa: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "ca-rrsp-tfsa-2026",
    region: "CA",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Canada Revenue Agency (CRA) — Income Tax Act 2026 RRSP, TFSA & FHSA Contribution Limits",
    officialUrl: "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html",
    currency: "CAD",
    timeZone: "America/Toronto"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'ca-rrsp-tfsa-state-v2',
    mirrorV2: 'ca-rrsp-tfsa-mirror-v2',
    optIn: 'ca-rrsp-tfsa-optin-v2',
    optInGen: 'ca-rrsp-tfsa-optingen-v2',
    lang: 'ca-rrsp-tfsa-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "priorYearEarnedIncomeCad": "100000.00",
  "pensionAdjustmentCad": "0.00",
  "unusedRrspRoomCad": "0.00",
  "plannedRrspContribCad": "10000.00",
  "tfsaUnusedRoomCad": "0.00",
  "plannedTfsaContribCad": "7000.00",
  "fhsaEligibility": "eligible_new",
  "plannedFhsaContribCad": "8000.00",
  "marginalTaxRatePct": "30.00"
});

  const PRESETS = Object.freeze({
  "defaultMid": {
    "priorYearEarnedIncomeCad": "100000.00",
    "pensionAdjustmentCad": "0.00",
    "unusedRrspRoomCad": "0.00",
    "plannedRrspContribCad": "10000.00",
    "tfsaUnusedRoomCad": "0.00",
    "plannedTfsaContribCad": "7000.00",
    "fhsaEligibility": "eligible_new",
    "plannedFhsaContribCad": "8000.00",
    "marginalTaxRatePct": "30.00"
  },
  "maxCap200k": {
    "priorYearEarnedIncomeCad": "200000.00",
    "pensionAdjustmentCad": "0.00",
    "unusedRrspRoomCad": "0.00",
    "plannedRrspContribCad": "33810.00",
    "tfsaUnusedRoomCad": "0.00",
    "plannedTfsaContribCad": "7000.00",
    "fhsaEligibility": "not_eligible",
    "plannedFhsaContribCad": "0.00",
    "marginalTaxRatePct": "48.00"
  },
  "pensionWorker": {
    "priorYearEarnedIncomeCad": "100000.00",
    "pensionAdjustmentCad": "5000.00",
    "unusedRrspRoomCad": "2000.00",
    "plannedRrspContribCad": "15000.00",
    "tfsaUnusedRoomCad": "14000.00",
    "plannedTfsaContribCad": "10000.00",
    "fhsaEligibility": "not_eligible",
    "plannedFhsaContribCad": "0.00",
    "marginalTaxRatePct": "31.48"
  },
  "firstHomeBuyer": {
    "priorYearEarnedIncomeCad": "95000.00",
    "pensionAdjustmentCad": "0.00",
    "unusedRrspRoomCad": "5000.00",
    "plannedRrspContribCad": "12000.00",
    "tfsaUnusedRoomCad": "7000.00",
    "plannedTfsaContribCad": "7000.00",
    "fhsaEligibility": "eligible_carry",
    "plannedFhsaContribCad": "16000.00",
    "marginalTaxRatePct": "29.65"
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
    computeCaRrspTfsa: evaluate,
    evaluateRuntimeWithDrafts
  });
});
