'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "ca-rrsp-tfsa",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "CA",
    "jurisdiction": "Canada (CRA)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Canada Revenue Agency (CRA) — Income Tax Act 2026 RRSP, TFSA & FHSA Contribution Limits",
    "officialUrl": "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html",
    "checkedAt": "2027-01-01",
    "timeZone": "America/Toronto",
    "sources": [
      "Canada Revenue Agency (CRA) — MP, DB, RRSP, DPSP, ALDA, TFSA Limits and the YMPE: 2026 RRSP dollar limit C$33,810 (18% of prior-year earned income minus PA), 2026 TFSA annual limit C$7,000 (C$109,000 cumulative 2009–2026).",
      "Canada Revenue Agency (CRA) — First Home Savings Account (FHSA): C$8,000 annual participation room, max C$8,000 carry-forward (C$16,000/yr max), C$40,000 lifetime limit.",
      "Canada Revenue Agency (CRA) — Excess contributions tax: 1% per month on excess TFSA/FHSA contributions (C$0 grace) and RRSP excess above C$2,000 lifetime adult grace cushion."
    ],
    "exclusions": [
      "Excludes Past Service Pension Adjustments (PSPA), Pension Adjustment Reversals (PAR), Home Buyers' Plan (HBP) and Lifelong Learning Plan (LLP) repayments.",
      "Uses user-supplied combined marginal tax rate (%) rather than modeling multi-bracket tax-band crossings, OAS recovery tax, or GIS clawbacks."
    ],
    "assumptions": [
      "All CAD amounts are computed in exact integer cents (1 CAD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "RRSP over-contribution penalty assumes the contributor is 18 or older and eligible for the CRA C$2,000 lifetime grace buffer."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "ca-rrsp-tfsa-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "ca2026"
    }
  ],
  "format": {
    "currency": "CAD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "priorYearEarnedIncomeCad",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "100000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "pensionAdjustmentCad",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "unusedRrspRoomCad",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "plannedRrspContribCad",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "10000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "tfsaUnusedRoomCad",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "plannedTfsaContribCad",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "7000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "fhsaEligibility",
      "type": "enum",
      "options": [
        "eligible_new",
        "eligible_carry",
        "not_eligible"
      ],
      "default": "eligible_new",
      "privacy": "private",
      "required": true
    },
    {
      "id": "plannedFhsaContribCad",
      "type": "money",
      "min": "0",
      "max": "4000000",
      "default": "8000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "marginalTaxRatePct",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "6000",
      "default": "30.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "defaultMid",
      "kind": "official",
      "values": {
        "priorYearEarnedIncomeCad": "100000.00",
        "pensionAdjustmentCad": "0.00",
        "unusedRrspRoomCad": "0.00",
        "plannedRrspContribCad": "10000.00",
        "tfsaUnusedRoomCad": "0.00",
        "plannedTfsaContribCad": "7000.00",
        "fhsaEligibility": "eligible_new",
        "plannedFhsaContribCad": "8000.00",
        "marginalTaxRatePct": "30.00"
      }
    },
    {
      "id": "maxCap200k",
      "kind": "official",
      "values": {
        "priorYearEarnedIncomeCad": "200000.00",
        "pensionAdjustmentCad": "0.00",
        "unusedRrspRoomCad": "0.00",
        "plannedRrspContribCad": "33810.00",
        "tfsaUnusedRoomCad": "0.00",
        "plannedTfsaContribCad": "7000.00",
        "fhsaEligibility": "not_eligible",
        "plannedFhsaContribCad": "0.00",
        "marginalTaxRatePct": "48.00"
      }
    },
    {
      "id": "pensionWorker",
      "kind": "official",
      "values": {
        "priorYearEarnedIncomeCad": "100000.00",
        "pensionAdjustmentCad": "5000.00",
        "unusedRrspRoomCad": "2000.00",
        "plannedRrspContribCad": "15000.00",
        "tfsaUnusedRoomCad": "14000.00",
        "plannedTfsaContribCad": "10000.00",
        "fhsaEligibility": "not_eligible",
        "plannedFhsaContribCad": "0.00",
        "marginalTaxRatePct": "31.48"
      }
    },
    {
      "id": "firstHomeBuyer",
      "kind": "official",
      "values": {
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
    }
  ],
  "params": {
    "ca2026": {
      "rrspRatePct": "18",
      "rrspDollarCapCents": "3381000",
      "rrspGraceBufferCents": "200000",
      "tfsaAnnualLimitCents": "700000",
      "tfsaCumulativeLimitCents": "10900000",
      "fhsaAnnualLimitCents": "800000",
      "fhsaCarryMaxCents": "1600000",
      "fhsaLifetimeLimitCents": "4000000",
      "overContribPenaltyPct": "1"
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "hundred",
      "op": "const",
      "value": {
        "int": "100"
      }
    },
    {
      "id": "tenThousand",
      "op": "const",
      "value": {
        "int": "10000"
      }
    },
    {
      "id": "rrspEighteenPctCad",
      "op": "math.mulDivRound",
      "args": [
        "$in.priorYearEarnedIncomeCad",
        "$p.rrspRatePct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rrspCappedBeforePaCad",
      "op": "math.min",
      "args": [
        "$n.rrspEighteenPctCad",
        "$p.rrspDollarCapCents"
      ]
    },
    {
      "id": "rrspHitCap",
      "op": "logic.gte",
      "args": [
        "$n.rrspEighteenPctCad",
        "$p.rrspDollarCapCents"
      ]
    },
    {
      "id": "rrspAfterPaRaw",
      "op": "math.sub",
      "args": [
        "$n.rrspCappedBeforePaCad",
        "$in.pensionAdjustmentCad"
      ]
    },
    {
      "id": "rrspNewRoom2026Cad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rrspAfterPaRaw"
      ]
    },
    {
      "id": "rrspTotalRoomCad",
      "op": "math.add",
      "args": [
        "$n.rrspNewRoom2026Cad",
        "$in.unusedRrspRoomCad"
      ]
    },
    {
      "id": "tfsaTotalRoomCad",
      "op": "math.add",
      "args": [
        "$p.tfsaAnnualLimitCents",
        "$in.tfsaUnusedRoomCad"
      ]
    },
    {
      "id": "isFhsaNew",
      "op": "logic.eq",
      "args": [
        "$in.fhsaEligibility",
        "eligible_new"
      ]
    },
    {
      "id": "isFhsaCarry",
      "op": "logic.eq",
      "args": [
        "$in.fhsaEligibility",
        "eligible_carry"
      ]
    },
    {
      "id": "fhsaRoomCarryOrZero",
      "op": "logic.if",
      "args": [
        "$n.isFhsaCarry",
        "$p.fhsaCarryMaxCents",
        "$n.zero"
      ]
    },
    {
      "id": "fhsaAvailableRoomRaw",
      "op": "logic.if",
      "args": [
        "$n.isFhsaNew",
        "$p.fhsaAnnualLimitCents",
        "$n.fhsaRoomCarryOrZero"
      ]
    },
    {
      "id": "fhsaAvailableRoomCad",
      "op": "math.add",
      "args": [
        "$n.fhsaAvailableRoomRaw",
        "$n.zero"
      ]
    },
    {
      "id": "roomRrspPlusTfsa",
      "op": "math.add",
      "args": [
        "$n.rrspTotalRoomCad",
        "$n.tfsaTotalRoomCad"
      ]
    },
    {
      "id": "totalRegisteredRoomCad",
      "op": "math.add",
      "args": [
        "$n.roomRrspPlusTfsa",
        "$n.fhsaAvailableRoomCad"
      ]
    },
    {
      "id": "plannedRrspPlusTfsa",
      "op": "math.add",
      "args": [
        "$in.plannedRrspContribCad",
        "$in.plannedTfsaContribCad"
      ]
    },
    {
      "id": "totalPlannedContribCad",
      "op": "math.add",
      "args": [
        "$n.plannedRrspPlusTfsa",
        "$in.plannedFhsaContribCad"
      ]
    },
    {
      "id": "rrspDeductibleContribCad",
      "op": "math.min",
      "args": [
        "$in.plannedRrspContribCad",
        "$n.rrspTotalRoomCad"
      ]
    },
    {
      "id": "fhsaDeductibleContribCad",
      "op": "math.min",
      "args": [
        "$in.plannedFhsaContribCad",
        "$n.fhsaAvailableRoomCad"
      ]
    },
    {
      "id": "rrspTaxRefundCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.rrspDeductibleContribCad",
        "$in.marginalTaxRatePct",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fhsaTaxRefundCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.fhsaDeductibleContribCad",
        "$in.marginalTaxRatePct",
        "$n.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalTaxRefundCad",
      "op": "math.add",
      "args": [
        "$n.rrspTaxRefundCad",
        "$n.fhsaTaxRefundCad"
      ]
    },
    {
      "id": "rrspExcessDiff",
      "op": "math.sub",
      "args": [
        "$in.plannedRrspContribCad",
        "$n.rrspTotalRoomCad"
      ]
    },
    {
      "id": "rrspExcessRawCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rrspExcessDiff"
      ]
    },
    {
      "id": "rrspExcessAfterGrace",
      "op": "math.sub",
      "args": [
        "$n.rrspExcessRawCad",
        "$p.rrspGraceBufferCents"
      ]
    },
    {
      "id": "rrspTaxableExcessCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rrspExcessAfterGrace"
      ]
    },
    {
      "id": "rrspMonthlyPenaltyCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.rrspTaxableExcessCad",
        "$p.overContribPenaltyPct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "tfsaExcessDiff",
      "op": "math.sub",
      "args": [
        "$in.plannedTfsaContribCad",
        "$n.tfsaTotalRoomCad"
      ]
    },
    {
      "id": "tfsaExcessCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.tfsaExcessDiff"
      ]
    },
    {
      "id": "tfsaMonthlyPenaltyCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.tfsaExcessCad",
        "$p.overContribPenaltyPct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fhsaExcessDiff",
      "op": "math.sub",
      "args": [
        "$in.plannedFhsaContribCad",
        "$n.fhsaAvailableRoomCad"
      ]
    },
    {
      "id": "fhsaExcessCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.fhsaExcessDiff"
      ]
    },
    {
      "id": "fhsaMonthlyPenaltyCad",
      "op": "math.mulDivRound",
      "args": [
        "$n.fhsaExcessCad",
        "$p.overContribPenaltyPct",
        "$n.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "penRrspPlusTfsa",
      "op": "math.add",
      "args": [
        "$n.rrspMonthlyPenaltyCad",
        "$n.tfsaMonthlyPenaltyCad"
      ]
    },
    {
      "id": "totalMonthlyPenaltyCad",
      "op": "math.add",
      "args": [
        "$n.penRrspPlusTfsa",
        "$n.fhsaMonthlyPenaltyCad"
      ]
    },
    {
      "id": "rrspHasExcess",
      "op": "logic.gt",
      "args": [
        "$n.rrspExcessRawCad",
        "$n.zero"
      ]
    },
    {
      "id": "tfsaHasExcess",
      "op": "logic.gt",
      "args": [
        "$n.tfsaExcessCad",
        "$n.zero"
      ]
    },
    {
      "id": "fhsaHasExcess",
      "op": "logic.gt",
      "args": [
        "$n.fhsaExcessCad",
        "$n.zero"
      ]
    },
    {
      "id": "excessRrspOrTfsa",
      "op": "logic.or",
      "args": [
        "$n.rrspHasExcess",
        "$n.tfsaHasExcess"
      ]
    },
    {
      "id": "hasOverContribution",
      "op": "logic.or",
      "args": [
        "$n.excessRrspOrTfsa",
        "$n.fhsaHasExcess"
      ]
    },
    {
      "id": "hasPenalty",
      "op": "logic.gt",
      "args": [
        "$n.totalMonthlyPenaltyCad",
        "$n.zero"
      ]
    },
    {
      "id": "rrspRemainingRoomRaw",
      "op": "math.sub",
      "args": [
        "$n.rrspTotalRoomCad",
        "$in.plannedRrspContribCad"
      ]
    },
    {
      "id": "rrspRemainingRoomCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.rrspRemainingRoomRaw"
      ]
    },
    {
      "id": "tfsaRemainingRoomRaw",
      "op": "math.sub",
      "args": [
        "$n.tfsaTotalRoomCad",
        "$in.plannedTfsaContribCad"
      ]
    },
    {
      "id": "tfsaRemainingRoomCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.tfsaRemainingRoomRaw"
      ]
    },
    {
      "id": "fhsaRemainingRoomRaw",
      "op": "math.sub",
      "args": [
        "$n.fhsaAvailableRoomCad",
        "$in.plannedFhsaContribCad"
      ]
    },
    {
      "id": "fhsaRemainingRoomCad",
      "op": "math.max",
      "args": [
        "$n.zero",
        "$n.fhsaRemainingRoomRaw"
      ]
    },
    {
      "id": "rrspDollarCapNode",
      "op": "math.add",
      "args": [
        "$p.rrspDollarCapCents",
        "$n.zero"
      ]
    },
    {
      "id": "tfsaAnnualLimitNode",
      "op": "math.add",
      "args": [
        "$p.tfsaAnnualLimitCents",
        "$n.zero"
      ]
    },
    {
      "id": "tfsaCumulativeLimitNode",
      "op": "math.add",
      "args": [
        "$p.tfsaCumulativeLimitCents",
        "$n.zero"
      ]
    },
    {
      "id": "fhsaAnnualLimitNode",
      "op": "math.add",
      "args": [
        "$p.fhsaAnnualLimitCents",
        "$n.zero"
      ]
    },
    {
      "id": "fhsaLifetimeLimitNode",
      "op": "math.add",
      "args": [
        "$p.fhsaLifetimeLimitCents",
        "$n.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "rrspDollarCapCad",
      "ref": "$n.rrspDollarCapNode",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspEighteenPctCad",
      "ref": "$n.rrspEighteenPctCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspHitCap",
      "ref": "$n.rrspHitCap",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "rrspNewRoom2026Cad",
      "ref": "$n.rrspNewRoom2026Cad",
      "type": "money",
      "primary": true
    },
    {
      "id": "rrspTotalRoomCad",
      "ref": "$n.rrspTotalRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspRemainingRoomCad",
      "ref": "$n.rrspRemainingRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "tfsaAnnualLimitCad",
      "ref": "$n.tfsaAnnualLimitNode",
      "type": "money",
      "primary": false
    },
    {
      "id": "tfsaCumulativeLimitCad",
      "ref": "$n.tfsaCumulativeLimitNode",
      "type": "money",
      "primary": false
    },
    {
      "id": "tfsaTotalRoomCad",
      "ref": "$n.tfsaTotalRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "tfsaRemainingRoomCad",
      "ref": "$n.tfsaRemainingRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaAnnualLimitCad",
      "ref": "$n.fhsaAnnualLimitNode",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaLifetimeLimitCad",
      "ref": "$n.fhsaLifetimeLimitNode",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaAvailableRoomCad",
      "ref": "$n.fhsaAvailableRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaRemainingRoomCad",
      "ref": "$n.fhsaRemainingRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalRegisteredRoomCad",
      "ref": "$n.totalRegisteredRoomCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalPlannedContribCad",
      "ref": "$n.totalPlannedContribCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspDeductibleContribCad",
      "ref": "$n.rrspDeductibleContribCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaDeductibleContribCad",
      "ref": "$n.fhsaDeductibleContribCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspTaxRefundCad",
      "ref": "$n.rrspTaxRefundCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaTaxRefundCad",
      "ref": "$n.fhsaTaxRefundCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalTaxRefundCad",
      "ref": "$n.totalTaxRefundCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspExcessRawCad",
      "ref": "$n.rrspExcessRawCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspTaxableExcessCad",
      "ref": "$n.rrspTaxableExcessCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "rrspMonthlyPenaltyCad",
      "ref": "$n.rrspMonthlyPenaltyCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "tfsaExcessCad",
      "ref": "$n.tfsaExcessCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "tfsaMonthlyPenaltyCad",
      "ref": "$n.tfsaMonthlyPenaltyCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaExcessCad",
      "ref": "$n.fhsaExcessCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhsaMonthlyPenaltyCad",
      "ref": "$n.fhsaMonthlyPenaltyCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalMonthlyPenaltyCad",
      "ref": "$n.totalMonthlyPenaltyCad",
      "type": "money",
      "primary": false
    },
    {
      "id": "hasOverContribution",
      "ref": "$n.hasOverContribution",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "hasPenalty",
      "ref": "$n.hasPenalty",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
