# LAW-SPEC: Canada 2026 RRSP, TFSA & FHSA Contribution Limits (`ca-rrsp-tfsa`)

## 1. Metadata & Effective Window
- **App Slug**: `ca-rrsp-tfsa`
- **Jurisdiction**: Canada (CA — Canada Revenue Agency / CRA)
- **Statute / Scheme**: Income Tax Act — 2026 RRSP Limit (18% Prior Earned Income Capped at C$33,810), TFSA Limit (C$7,000 Annual / C$109,000 Cumulative 2009–2026), & FHSA Limit (C$8,000/yr, C$40,000 Lifetime)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: CAD (C$); rounded to nearest whole dollar or 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Canada Revenue Agency (CRA) | MP, DB, RRSP, DPSP, ALDA, TFSA Limits and the YMPE (2026 RRSP C$33,810 & TFSA C$7,000 / C$109,000) | https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html |
| S2 | Canada Revenue Agency (CRA) | First Home Savings Account (FHSA) — C$8,000 Annual & C$40,000 Lifetime Participation Room | https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `priorYearEarnedIncomeCad` | number | `>= 0` | `100000` | Prior year's earned income for 2026 RRSP 18% room calculation. |
| `pensionAdjustmentCad` | number | `>= 0` | `0` | Prior year's Pension Adjustment (PA) subtracted from RRSP room. |
| `marginalTaxRatePct` | number | `0..60` | `30` | Combined federal + provincial marginal tax rate (%) for RRSP deduction tax savings. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **2026 RRSP Room**: `max(0, min(33810, round2(priorYearEarnedIncomeCad * 0.18)) - pensionAdjustmentCad)`.
2. **2026 TFSA Limit**: **`C$7,000`** annual (`C$109,000` cumulative 2009–2026 for residents aged 18+ since 2009).
3. **FHSA Limit**: **`C$8,000`** annual (`C$40,000` lifetime, max `C$8,000` carry-forward).
4. **RRSP Tax Refund Estimate**: `round2(rrspContribution * (marginalTaxRatePct / 100))`.

### 3.3 Exact Calculation Algorithm
```text
rrspNewRoom2026 = max(0, min(33810, round2(priorYearEarnedIncomeCad * 0.18)) - pensionAdjustmentCad)
tfsaAnnual2026 = 7000
tfsaCumulative2026 = 109000
fhsaAnnual = 8000
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Earned income C$100,000, PA 0 -> 18% = C$18,000 RRSP room)**: `priorYearEarnedIncomeCad=100000, pensionAdjustmentCad=0, rrspNewRoom2026=18000` (S1).
2. **Case 2 (Earned income C$200,000 -> 18% = 36k -> capped at 2026 max C$33,810)**: `priorYearEarnedIncomeCad=200000, pensionAdjustmentCad=0, rrspNewRoom2026=33810` (S1).
3. **Case 3 (Earned income C$100,000, PA C$5,000 -> 18k - 5k = C$13,000 RRSP room)**: `priorYearEarnedIncomeCad=100000, pensionAdjustmentCad=5000, rrspNewRoom2026=13000` (S1).
4. **Case 4 (2026 TFSA annual limit C$7,000 & cumulative C$109,000)**: `tfsaAnnual2026=7000, tfsaCumulative2026=109000` (S1).
5. **Case 5 (RRSP contribution C$10,000 @ 30% marginal rate -> Tax refund C$3,000)**: `rrspContribution=10000, marginalTaxRatePct=30, taxRefundCad=3000` (S2).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `MED`): `tax.js` (lines 10-15) and `app.js` (lines 9-16) match 2026 caps (RRSP `$33,810`, TFSA `$7,000`, FHSA `$8,000/$40,000`), but `optimizeAllocation` (lines 465-575) takes manual room inputs rather than computing `min(33810, earned*0.18)-PA`, omits TFSA cumulative `$109,000`, and uses progressive federal/provincial brackets instead of flat `marginalTaxRatePct`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Canada CRA 2026 RRSP cap (C$33,810), TFSA limit (C$7,000 / C$109,000), and FHSA limit (C$8,000) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): tax.js/app.js match 2026 caps ($33,810/$7,000/$8,000) but take manual room inputs instead of 18%-PA formula, omit TFSA $109,000 cumulative, and use progressive brackets vs flat marginal rate. | S1, S2 |
