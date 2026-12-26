'use strict';

// Canadian Federal & Provincial/Territorial Personal Income Tax Brackets (2025 & 2026)
// Sources: Canada Revenue Agency (CRA), provincial budget releases, and TaxTips.ca 2025/2026 schedules.
// Note: Does not model CPP/EI deductions, OAS/GIS clawbacks, or credits beyond the Basic Personal Amount (BPA).

const TAX_DATA = {
  2026: {
    limits: {
      fhsaAnnual: 8000,
      fhsaMaxWithCarry: 16000,
      fhsaLifetime: 40000,
      rrspDollarCap: 33810,
      tfsaAnnual: 7000
    },
    federal: {
      bpaMax: 16452,
      bpaMin: 14829,
      phaseOutStart: 181440,
      phaseOutEnd: 258482,
      creditRate: 0.14,
      brackets: [
        [0, 0.14],
        [58523, 0.205],
        [117045, 0.26],
        [181440, 0.29],
        [258482, 0.33]
      ]
    },
    provinces: {
      AB: {
        name: { en: 'Alberta', fr: 'Alberta' },
        bpa: 22769,
        brackets: [
          [0, 0.08],
          [61200, 0.10],
          [154259, 0.12],
          [185111, 0.13],
          [246813, 0.14],
          [370220, 0.15]
        ]
      },
      BC: {
        name: { en: 'British Columbia', fr: 'Colombie-Britannique' },
        bpa: 13216,
        brackets: [
          [0, 0.056],
          [50363, 0.077],
          [100728, 0.105],
          [115648, 0.1229],
          [140430, 0.147],
          [190405, 0.168],
          [265545, 0.205]
        ]
      },
      MB: {
        name: { en: 'Manitoba', fr: 'Manitoba' },
        bpa: 16000,
        brackets: [
          [0, 0.108],
          [47564, 0.1275],
          [101200, 0.174]
        ]
      },
      NB: {
        name: { en: 'New Brunswick', fr: 'Nouveau-Brunswick' },
        bpa: 13664,
        brackets: [
          [0, 0.094],
          [52333, 0.14],
          [104667, 0.16],
          [178071, 0.195]
        ]
      },
      NL: {
        name: { en: 'Newfoundland & Labrador', fr: 'Terre-Neuve-et-Labrador' },
        bpa: 11281,
        brackets: [
          [0, 0.087],
          [44062, 0.145],
          [88125, 0.158],
          [157330, 0.178],
          [220262, 0.198],
          [281387, 0.208],
          [562775, 0.218]
        ]
      },
      NS: {
        name: { en: 'Nova Scotia', fr: 'Nouvelle-Écosse' },
        bpa: 11932,
        brackets: [
          [0, 0.0879],
          [30182, 0.1495],
          [60364, 0.1667],
          [94860, 0.175],
          [153000, 0.21]
        ]
      },
      NT: {
        name: { en: 'Northwest Territories', fr: 'Territoires du Nord-Ouest' },
        bpa: 18198,
        brackets: [
          [0, 0.059],
          [53003, 0.086],
          [106009, 0.122],
          [172346, 0.1405]
        ]
      },
      NU: {
        name: { en: 'Nunavut', fr: 'Nunavut' },
        bpa: 19659,
        brackets: [
          [0, 0.04],
          [55674, 0.07],
          [111348, 0.09],
          [181027, 0.115]
        ]
      },
      ON: {
        name: { en: 'Ontario', fr: 'Ontario' },
        bpa: 12989,
        brackets: [
          [0, 0.0505],
          [53891, 0.0915],
          [107785, 0.1116],
          [150000, 0.1216],
          [220000, 0.1316]
        ],
        surtax: [
          [5818, 0.20],
          [7446, 0.36]
        ]
      },
      PE: {
        name: { en: 'Prince Edward Island', fr: 'Île-du-Prince-Édouard' },
        bpa: 15000,
        brackets: [
          [0, 0.095],
          [33928, 0.1347],
          [65820, 0.166],
          [106890, 0.1762],
          [142520, 0.19],
          [200000, 0.20]
        ]
      },
      QC: {
        name: { en: 'Quebec', fr: 'Québec' },
        bpa: 18952,
        fedAbatement: 0.165,
        brackets: [
          [0, 0.14],
          [54105, 0.19],
          [108200, 0.24],
          [131650, 0.2575]
        ]
      },
      SK: {
        name: { en: 'Saskatchewan', fr: 'Saskatchewan' },
        bpa: 20381,
        brackets: [
          [0, 0.105],
          [54532, 0.125],
          [155805, 0.145]
        ]
      },
      YT: {
        name: { en: 'Yukon', fr: 'Yukon' },
        bpa: 16452,
        brackets: [
          [0, 0.064],
          [58523, 0.09],
          [117045, 0.109],
          [181440, 0.1284],
          [500000, 0.15]
        ]
      }
    }
  },
  2025: {
    limits: {
      fhsaAnnual: 8000,
      fhsaMaxWithCarry: 16000,
      fhsaLifetime: 40000,
      rrspDollarCap: 32490,
      tfsaAnnual: 7000
    },
    federal: {
      bpaMax: 16129,
      bpaMin: 14538,
      phaseOutStart: 177882,
      phaseOutEnd: 253414,
      creditRate: 0.145,
      brackets: [
        [0, 0.145],
        [57375, 0.205],
        [114750, 0.26],
        [177882, 0.29],
        [253414, 0.33]
      ]
    },
    provinces: {
      AB: {
        name: { en: 'Alberta', fr: 'Alberta' },
        bpa: 22323,
        brackets: [
          [0, 0.08],
          [60000, 0.10],
          [151234, 0.12],
          [181481, 0.13],
          [241974, 0.14],
          [362961, 0.15]
        ]
      },
      BC: {
        name: { en: 'British Columbia', fr: 'Colombie-Britannique' },
        bpa: 12932,
        brackets: [
          [0, 0.0506],
          [49279, 0.077],
          [98560, 0.105],
          [113158, 0.1229],
          [137407, 0.147],
          [186306, 0.168],
          [259829, 0.205]
        ]
      },
      MB: {
        name: { en: 'Manitoba', fr: 'Manitoba' },
        bpa: 15780,
        brackets: [
          [0, 0.108],
          [47000, 0.1275],
          [100000, 0.174]
        ]
      },
      NB: {
        name: { en: 'New Brunswick', fr: 'Nouveau-Brunswick' },
        bpa: 13396,
        brackets: [
          [0, 0.094],
          [51345, 0.14],
          [102690, 0.16],
          [174706, 0.195]
        ]
      },
      NL: {
        name: { en: 'Newfoundland & Labrador', fr: 'Terre-Neuve-et-Labrador' },
        bpa: 11067,
        brackets: [
          [0, 0.087],
          [43198, 0.145],
          [86395, 0.158],
          [154244, 0.178],
          [215943, 0.198],
          [275870, 0.208],
          [551740, 0.218]
        ]
      },
      NS: {
        name: { en: 'Nova Scotia', fr: 'Nouvelle-Écosse' },
        bpa: 11744,
        brackets: [
          [0, 0.0879],
          [29590, 0.1495],
          [59180, 0.1667],
          [93000, 0.175],
          [150000, 0.21]
        ]
      },
      NT: {
        name: { en: 'Northwest Territories', fr: 'Territoires du Nord-Ouest' },
        bpa: 17842,
        brackets: [
          [0, 0.059],
          [50539, 0.086],
          [101081, 0.122],
          [164425, 0.1405]
        ]
      },
      NU: {
        name: { en: 'Nunavut', fr: 'Nunavut' },
        bpa: 19274,
        brackets: [
          [0, 0.04],
          [54582, 0.07],
          [109165, 0.09],
          [177477, 0.115]
        ]
      },
      ON: {
        name: { en: 'Ontario', fr: 'Ontario' },
        bpa: 12747,
        brackets: [
          [0, 0.0505],
          [52886, 0.0915],
          [105775, 0.1116],
          [150000, 0.1216],
          [220000, 0.1316]
        ],
        surtax: [
          [5710, 0.20],
          [7307, 0.36]
        ]
      },
      PE: {
        name: { en: 'Prince Edward Island', fr: 'Île-du-Prince-Édouard' },
        bpa: 14650,
        brackets: [
          [0, 0.095],
          [33328, 0.1347],
          [64656, 0.166],
          [105000, 0.1762],
          [140000, 0.19]
        ]
      },
      QC: {
        name: { en: 'Quebec', fr: 'Québec' },
        bpa: 18571,
        fedAbatement: 0.165,
        brackets: [
          [0, 0.14],
          [53255, 0.19],
          [106495, 0.24],
          [129590, 0.2575]
        ]
      },
      SK: {
        name: { en: 'Saskatchewan', fr: 'Saskatchewan' },
        bpa: 19491,
        brackets: [
          [0, 0.105],
          [53463, 0.125],
          [152750, 0.145]
        ]
      },
      YT: {
        name: { en: 'Yukon', fr: 'Yukon' },
        bpa: 16129,
        brackets: [
          [0, 0.064],
          [57375, 0.09],
          [114750, 0.109],
          [177882, 0.1284],
          [500000, 0.15]
        ]
      }
    }
  }
};

function clampNonNeg(n) {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function calcProgressiveTax(income, brackets) {
  const taxable = clampNonNeg(income);
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const [low, rate] = brackets[i];
    const high = i + 1 < brackets.length ? brackets[i + 1][0] : Infinity;
    if (taxable <= low) break;
    tax += (Math.min(taxable, high) - low) * rate;
  }
  return tax;
}

function calcFederalBpa(income, fed) {
  if (income <= fed.phaseOutStart) return fed.bpaMax;
  if (income >= fed.phaseOutEnd) return fed.bpaMin;
  const ratio = (income - fed.phaseOutStart) / (fed.phaseOutEnd - fed.phaseOutStart);
  return fed.bpaMax - ratio * (fed.bpaMax - fed.bpaMin);
}

function calcTaxBreakdown(income, provinceCode, year = 2026) {
  const yData = TAX_DATA[year] || TAX_DATA[2026];
  const prov = yData.provinces[provinceCode] || yData.provinces.ON;
  const fed = yData.federal;
  const taxable = clampNonNeg(income);

  const grossFed = calcProgressiveTax(taxable, fed.brackets);
  const fedBpa = calcFederalBpa(taxable, fed);
  const basicFed = Math.max(0, grossFed - fedBpa * fed.creditRate);
  const fedTax = prov.fedAbatement ? basicFed * (1 - prov.fedAbatement) : basicFed;

  const grossProv = calcProgressiveTax(taxable, prov.brackets);
  const basicProv = Math.max(0, grossProv - prov.bpa * prov.brackets[0][1]);
  let surtax = 0;
  if (prov.surtax) {
    for (const [threshold, rate] of prov.surtax) {
      if (basicProv > threshold) surtax += (basicProv - threshold) * rate;
    }
  }
  const provTax = basicProv + surtax;

  return {
    federal: fedTax,
    provincial: provTax,
    surtax,
    total: fedTax + provTax
  };
}

// Compute effective marginal rate on the next dollar (or small $10 delta) at `income`.
function calcMarginalRate(income, provinceCode, year = 2026) {
  const yData = TAX_DATA[year] || TAX_DATA[2026];
  const prov = yData.provinces[provinceCode] || yData.provinces.ON;
  const fed = yData.federal;
  const base = clampNonNeg(income);
  const step = 10;
  const t0 = calcTaxBreakdown(base, provinceCode, year);
  const t1 = calcTaxBreakdown(base + step, provinceCode, year);

  const fedMtr = Math.max(0, (t1.federal - t0.federal) / step);
  const provMtr = Math.max(0, (t1.provincial - t0.provincial) / step);
  const combined = Math.max(0, (t1.total - t0.total) / step);

  // Also report statutory top-bracket components for transparency
  let fedStat = fed.brackets[0][1];
  for (const [thr, r] of fed.brackets) if (base >= thr) fedStat = r;
  if (prov.fedAbatement) fedStat *= (1 - prov.fedAbatement);

  let provStat = prov.brackets[0][1];
  for (const [thr, r] of prov.brackets) if (base >= thr) provStat = r;

  return {
    combined,
    federal: fedMtr,
    provincial: provMtr,
    fedStatutory: fedStat,
    provStatutory: provStat
  };
}

// Marginal tax rate when deducting $1 downwards from `income`.
function calcDeductionMarginalRate(income, provinceCode, year = 2026) {
  const base = clampNonNeg(income);
  if (base <= 0) return 0;
  const step = Math.min(10, base);
  const t0 = calcTaxBreakdown(base, provinceCode, year).total;
  const t1 = calcTaxBreakdown(base - step, provinceCode, year).total;
  return Math.max(0, (t0 - t1) / step);
}

// Find the next downward kink (federal, provincial, or Ontario surtax threshold) below `income`.
function nextDownwardStep(income, provinceCode, year = 2026) {
  const yData = TAX_DATA[year] || TAX_DATA[2026];
  const prov = yData.provinces[provinceCode] || yData.provinces.ON;
  const fed = yData.federal;
  const candidates = [0, fed.bpaMax, fed.bpaMin, fed.phaseOutStart, fed.phaseOutEnd, prov.bpa];
  for (const [thr] of fed.brackets) candidates.push(thr);
  for (const [thr] of prov.brackets) candidates.push(thr);

  // Approximate taxable income corresponding to Ontario surtax basic tax thresholds using binary search
  if (prov.surtax) {
    for (const [surtaxThr] of prov.surtax) {
      let lo = 0;
      let hi = 300000;
      for (let iter = 0; iter < 30; iter++) {
        const mid = (lo + hi) / 2;
        const gross = calcProgressiveTax(mid, prov.brackets);
        const basic = Math.max(0, gross - prov.bpa * prov.brackets[0][1]);
        if (basic < surtaxThr) lo = mid;
        else hi = mid;
      }
      candidates.push(Math.round((lo + hi) / 2));
    }
  }

  let best = 0;
  for (const c of candidates) {
    if (c < income - 0.5 && c > best) best = c;
  }
  return Math.max(1, income - best);
}

function optimizeAllocation(input) {
  const year = TAX_DATA[input.year] ? input.year : 2026;
  const yData = TAX_DATA[year];
  const province = yData.provinces[input.province] ? input.province : 'ON';
  const incomeNow = clampNonNeg(Number(input.incomeNow));
  const incomeRetire = clampNonNeg(Number(input.incomeRetire));
  const amount = clampNonNeg(Number(input.amount));
  const fhsaEligible = Boolean(input.fhsaEligible);
  const fhsaRoom = fhsaEligible ? clampNonNeg(Number(input.fhsaRoom)) : 0;
  const rrspRoom = clampNonNeg(Number(input.rrspRoom));
  const tfsaRoom = clampNonNeg(Number(input.tfsaRoom));
  const years = Math.min(60, Math.max(1, Math.round(Number(input.years) || 20)));
  const annualReturn = Math.min(20, Math.max(0, Number(input.annualReturn) || 0)) / 100;

  const mtrNow = calcMarginalRate(incomeNow, province, year);
  const mtrRetire = calcMarginalRate(incomeRetire, province, year);
  const spread = mtrNow.combined - mtrRetire.combined;

  let remaining = amount;
  let curIncome = incomeNow;
  let fhsaLeft = fhsaRoom;
  let rrspLeft = rrspRoom;
  let tfsaLeft = tfsaRoom;

  let toFhsa = 0;
  let toRrsp = 0;
  let toTfsa = 0;
  let toTaxable = 0;
  let splitReason = 'tfsa-first';

  // 1. FHSA priority for eligible first-time home buyers
  if (fhsaEligible && fhsaLeft > 0 && remaining > 0) {
    toFhsa = Math.min(remaining, fhsaLeft);
    remaining -= toFhsa;
    fhsaLeft -= toFhsa;
    curIncome = Math.max(0, curIncome - toFhsa);
  }

  // 2. Bracket-aware RRSP vs TFSA allocation for remaining dollars
  const retireRate = mtrRetire.combined;
  let rrspPreferredDollars = 0;
  let tfsaPreferredDollars = 0;

  let guard = 0;
  while (remaining > 0.01 && guard++ < 40) {
    const downRate = curIncome > 0 ? calcDeductionMarginalRate(curIncome, province, year) : 0;
    const rrspWins = downRate > retireRate + 0.0025;

    if (rrspWins && rrspLeft > 0.01) {
      const step = nextDownwardStep(curIncome, province, year);
      const slice = Math.min(remaining, rrspLeft, step);
      toRrsp += slice;
      rrspPreferredDollars += slice;
      remaining -= slice;
      rrspLeft -= slice;
      curIncome = Math.max(0, curIncome - slice);
      continue;
    }

    if (tfsaLeft > 0.01) {
      // If TFSA wins now, fill TFSA; if RRSP won on rate but RRSP room ran out, fill TFSA next
      const slice = Math.min(remaining, tfsaLeft);
      toTfsa += slice;
      if (!rrspWins) tfsaPreferredDollars += slice;
      remaining -= slice;
      tfsaLeft -= slice;
      continue;
    }

    if (rrspLeft > 0.01) {
      // TFSA room exhausted, overflow into RRSP
      const slice = Math.min(remaining, rrspLeft);
      toRrsp += slice;
      remaining -= slice;
      rrspLeft -= slice;
      curIncome = Math.max(0, curIncome - slice);
      continue;
    }

    toTaxable += remaining;
    remaining = 0;
  }

  // Determine clear strategic label
  if (rrspPreferredDollars > 0 && tfsaPreferredDollars > 0) {
    splitReason = 'bracket-split';
  } else if (mtrNow.combined > mtrRetire.combined + 0.0025) {
    splitReason = 'rrsp-first';
  } else if (Math.abs(mtrNow.combined - mtrRetire.combined) <= 0.0025) {
    splitReason = 'tie-tfsa';
  } else {
    splitReason = 'tfsa-first';
  }

  const totalDeductible = toFhsa + toRrsp;
  const taxBefore = calcTaxBreakdown(incomeNow, province, year).total;
  const taxAfter = calcTaxBreakdown(Math.max(0, incomeNow - totalDeductible), province, year).total;
  const taxRefund = Math.max(0, taxBefore - taxAfter);

  const priorityOrder = [];
  if (fhsaEligible) priorityOrder.push('FHSA');
  if (splitReason === 'rrsp-first' || splitReason === 'bracket-split') {
    priorityOrder.push('RRSP', 'TFSA');
  } else {
    priorityOrder.push('TFSA', 'RRSP');
  }

  // Projected after-tax wealth at retirement for the contributed amount + reinvested refund
  const growth = Math.pow(1 + annualReturn, years);
  const fhsaFuture = toFhsa * growth;
  const rrspFutureAfterTax = toRrsp * growth * (1 - retireRate);
  const tfsaFuture = toTfsa * growth;
  // Assume tax refund is reinvested in TFSA (or taxed modestly if non-reg)
  const refundFuture = taxRefund * growth * (tfsaLeft > 0 ? 1 : (1 - retireRate * 0.5));
  const taxableFuture = toTaxable * Math.pow(1 + annualReturn * (1 - mtrNow.combined * 0.5), years);
  const projectedAfterTax = fhsaFuture + rrspFutureAfterTax + tfsaFuture + refundFuture + taxableFuture;

  // Low-income / deduction deferral & OAS/GIS guidance flags
  const lowIncomeNow = incomeNow > 0 && mtrNow.combined < 0.05;
  const gisZoneRetire = incomeRetire > 0 && incomeRetire < 22500;
  const oasClawbackZone = incomeRetire > 93454;

  return {
    year,
    province,
    limits: yData.limits,
    incomeNow,
    incomeRetire,
    amount,
    mtrNow,
    mtrRetire,
    spread,
    allocation: {
      fhsa: Math.round(toFhsa),
      rrsp: Math.round(toRrsp),
      tfsa: Math.round(toTfsa),
      taxable: Math.round(toTaxable)
    },
    priorityOrder,
    splitReason,
    taxRefund: Math.round(taxRefund),
    effectiveRefundRate: totalDeductible > 0 ? taxRefund / totalDeductible : 0,
    projectedAfterTax: Math.round(projectedAfterTax),
    years,
    annualReturnPct: annualReturn * 100,
    flags: {
      lowIncomeNow,
      gisZoneRetire,
      oasClawbackZone,
      usedBracketSplit: splitReason === 'bracket-split',
      hitRegisteredCap: toTaxable > 0
    }
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    TAX_DATA,
    calcTaxBreakdown,
    calcMarginalRate,
    calcDeductionMarginalRate,
    optimizeAllocation
  };
}
