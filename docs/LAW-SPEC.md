# LAW-SPEC: Canada 2026 RRSP, TFSA & FHSA Contribution Limits (`ca-rrsp-tfsa`)

## 1. Metadata & Effective Window
- **App Slug**: `ca-rrsp-tfsa`
- **Jurisdiction**: Canada (CA — Canada Revenue Agency / CRA)
- **Statute / Scheme**: Income Tax Act (R.S.C., 1985, c. 1 (5th Supp.)) — 2026 RRSP Deduction Limit (18% of Prior Earned Income Capped at C$33,810 minus Pension Adjustment + Unused Room), TFSA Limit (C$7,000 Annual / C$109,000 Cumulative 2009–2026), FHSA Limit (C$8,000 Annual / C$16,000 Max w/ Carry-Forward / C$40,000 Lifetime), & 1%/Month Over-Contribution Tax (Part X.1 / Part XI.01)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: CAD (C$); exact integer cents (`1 CAD = 100 cents`) with `HALF_UP` rounding to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Canada Revenue Agency (CRA) | MP, DB, RRSP, DPSP, ALDA, TFSA Limits and the YMPE (2026 RRSP C$33,810 & TFSA C$7,000 / C$109,000) | https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html |
| S2 | Canada Revenue Agency (CRA) | First Home Savings Account (FHSA) — C$8,000 Annual, Max C$8,000 Carry-Forward & C$40,000 Lifetime Participation Room | https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html |
| S3 | Canada Revenue Agency (CRA) | RRSP, TFSA & FHSA Excess Contributions — 1% Per Month Tax (RRSP C$2,000 Lifetime Grace Buffer; TFSA/FHSA C$0 Grace Buffer) | https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/what-happens-you-over-your-rrsp-prpp-deduction-limit.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `priorYearEarnedIncomeCad` | money (CAD, 2dp) | `0.00..5000000.00` | `100000.00` | Prior year (2025) earned income for 2026 RRSP 18% room calculation (ungrouped, <=2dp). |
| `pensionAdjustmentCad` | money (CAD, 2dp) | `0.00..500000.00` | `0.00` | Prior year Pension Adjustment (PA) subtracted from 2026 RRSP new room (ungrouped, <=2dp). |
| `unusedRrspRoomCad` | money (CAD, 2dp) | `0.00..1000000.00` | `0.00` | Unused RRSP deduction room carried forward from prior Notice of Assessment (ungrouped, <=2dp). |
| `plannedRrspContribCad` | money (CAD, 2dp) | `0.00..1000000.00` | `10000.00` | Planned 2026 RRSP contribution (ungrouped, <=2dp). |
| `tfsaUnusedRoomCad` | money (CAD, 2dp) | `0.00..500000.00` | `0.00` | Unused prior-year TFSA room carried forward (ungrouped, <=2dp). |
| `plannedTfsaContribCad` | money (CAD, 2dp) | `0.00..500000.00` | `7000.00` | Planned 2026 TFSA contribution (ungrouped, <=2dp). |
| `fhsaEligibility` | enum | `eligible_new` \| `eligible_carry` \| `not_eligible` | `eligible_new` | First-time home buyer FHSA status (`eligible_new` = C$8,000; `eligible_carry` = C$16,000 incl. C$8,000 carry-forward; `not_eligible` = C$0). |
| `plannedFhsaContribCad` | money (CAD, 2dp) | `0.00..40000.00` | `8000.00` | Planned 2026 FHSA contribution (capped at C$40,000 lifetime input ceiling, ungrouped, <=2dp). |
| `marginalTaxRatePct` | decimal (%, 2dp) | `0.00..60.00` | `30.00` | Combined federal + provincial marginal tax rate (%) for RRSP & FHSA deduction tax refund estimate. |

### 3.2 Core Statutory Constants (2026, S1, S2, S3)
1. **2026 RRSP New Room**: `max(0, min(33810.00, round2(priorYearEarnedIncomeCad * 0.18)) - pensionAdjustmentCad)`.
   - 2026 RRSP Dollar Cap: **`C$33,810.00`** (reached at earned income `>= C$187,833.34`).
   - Total 2026 RRSP Deduction Room: `rrspNewRoom2026Cad + unusedRrspRoomCad`.
2. **2026 TFSA Limit**: **`C$7,000.00`** annual (`C$109,000.00` cumulative 2009–2026 for Canadian residents aged 18+ since 2009).
   - Total Available TFSA Room: `7000.00 + tfsaUnusedRoomCad`.
3. **2026 FHSA Limit**: **`C$8,000.00`** annual (`C$40,000.00` lifetime, max `C$8,000.00` unused room carry-forward -> up to `C$16,000.00` in a single year).
4. **Estimated Tax Refund (RRSP & FHSA)**:
   - `rrspDeductibleContribCad = min(plannedRrspContribCad, rrspTotalRoomCad)`
   - `fhsaDeductibleContribCad = min(plannedFhsaContribCad, fhsaAvailableRoomCad)`
   - `rrspTaxRefundCad = round2(rrspDeductibleContribCad * marginalTaxRatePct / 100)`
   - `fhsaTaxRefundCad = round2(fhsaDeductibleContribCad * marginalTaxRatePct / 100)`
   - `totalTaxRefundCad = rrspTaxRefundCad + fhsaTaxRefundCad`
5. **CRA 1%/Month Over-Contribution Penalty (S3)**:
   - RRSP: `rrspExcessRawCad = max(0, plannedRrspContribCad - rrspTotalRoomCad)`; `rrspTaxableExcessCad = max(0, rrspExcessRawCad - 2000.00)` (lifetime C$2,000 adult grace buffer); `rrspMonthlyPenaltyCad = round2(rrspTaxableExcessCad * 0.01)`.
   - TFSA: `tfsaExcessCad = max(0, plannedTfsaContribCad - tfsaTotalRoomCad)` (C$0 grace buffer); `tfsaMonthlyPenaltyCad = round2(tfsaExcessCad * 0.01)`.
   - FHSA: `fhsaExcessCad = max(0, plannedFhsaContribCad - fhsaAvailableRoomCad)` (C$0 grace buffer); `fhsaMonthlyPenaltyCad = round2(fhsaExcessCad * 0.01)`.

### 3.3 Exact Calculation Algorithm
```text
rrspEighteenPctCad    = mulDivRound(priorYearEarnedIncomeCad, 18, 100, HALF_UP)
rrspCappedCad         = min(3381000, rrspEighteenPctCad)
rrspNewRoom2026Cad    = max(0, rrspCappedCad - pensionAdjustmentCad)
rrspTotalRoomCad      = rrspNewRoom2026Cad + unusedRrspRoomCad

tfsaAnnualLimitCad     = 700000
tfsaCumulativeLimitCad = 10900000
tfsaTotalRoomCad       = 700000 + tfsaUnusedRoomCad

fhsaAnnualLimitCad    = 800000
fhsaLifetimeLimitCad  = 4000000
fhsaAvailableRoomCad  = 0 (not_eligible) | 800000 (eligible_new) | 1600000 (eligible_carry)

rrspDeductibleContribCad = min(plannedRrspContribCad, rrspTotalRoomCad)
fhsaDeductibleContribCad = min(plannedFhsaContribCad, fhsaAvailableRoomCad)
rrspTaxRefundCad         = mulDivRound(rrspDeductibleContribCad, marginalTaxRateBps, 10000, HALF_UP)
fhsaTaxRefundCad         = mulDivRound(fhsaDeductibleContribCad, marginalTaxRateBps, 10000, HALF_UP)
totalTaxRefundCad        = rrspTaxRefundCad + fhsaTaxRefundCad

rrspExcessRawCad      = max(0, plannedRrspContribCad - rrspTotalRoomCad)
rrspTaxableExcessCad  = max(0, rrspExcessRawCad - 200000)
rrspMonthlyPenaltyCad = mulDivRound(rrspTaxableExcessCad, 1, 100, HALF_UP)
tfsaExcessCad         = max(0, plannedTfsaContribCad - tfsaTotalRoomCad)
tfsaMonthlyPenaltyCad = mulDivRound(tfsaExcessCad, 1, 100, HALF_UP)
fhsaExcessCad         = max(0, plannedFhsaContribCad - fhsaAvailableRoomCad)
fhsaMonthlyPenaltyCad = mulDivRound(fhsaExcessCad, 1, 100, HALF_UP)
totalMonthlyPenaltyCad = rrspMonthlyPenaltyCad + tfsaMonthlyPenaltyCad + fhsaMonthlyPenaltyCad
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Earned income C$100,000, PA C$0 -> 18% = C$18,000 RRSP room)**: `priorYearEarnedIncomeCad=100000.00, pensionAdjustmentCad=0.00 -> rrspNewRoom2026Cad=18000.00` (S1).
2. **Case 2 (Earned income C$200,000 -> 18% = C$36,000 -> capped at 2026 max C$33,810)**: `priorYearEarnedIncomeCad=200000.00, pensionAdjustmentCad=0.00 -> rrspNewRoom2026Cad=33810.00` (S1).
3. **Case 3 (Earned income C$100,000, PA C$5,000 -> C$18,000 - C$5,000 = C$13,000 RRSP room)**: `priorYearEarnedIncomeCad=100000.00, pensionAdjustmentCad=5000.00 -> rrspNewRoom2026Cad=13000.00` (S1).
4. **Case 4 (2026 TFSA annual limit C$7,000 & cumulative C$109,000)**: `tfsaAnnualLimitCad=7000.00, tfsaCumulativeLimitCad=109000.00` (S1).
5. **Case 5 (RRSP contribution C$10,000 @ 30% marginal rate -> RRSP tax refund C$3,000; + FHSA C$8,000 @ 30% -> FHSA tax refund C$2,400)**: `plannedRrspContribCad=10000.00, marginalTaxRatePct=30.00 -> rrspTaxRefundCad=3000.00` (S1, S2).
6. **Case 6 (Over-contribution 1%/month penalty — RRSP C$23,000 on C$18,000 room -> C$5,000 raw excess - C$2,000 grace = C$3,000 taxable excess -> C$30/mo; TFSA C$10,000 on C$7,000 room -> C$3,000 excess -> C$30/mo)**: `rrspMonthlyPenaltyCad=30.00, tfsaMonthlyPenaltyCad=30.00` (S3).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Canada CRA 2026 RRSP cap (C$33,810), TFSA limit (C$7,000 / C$109,000), and FHSA limit (C$8,000) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): tax.js/app.js match 2026 caps ($33,810/$7,000/$8,000) but take manual room inputs instead of 18%-PA formula, omit TFSA $109,000 cumulative, and use progressive brackets vs flat marginal rate. | S1, S2 |
| 2027-01-01 | antigravity-t2-upgrade | `verified-enacted-in-force` | Upgraded `ca-rrsp-tfsa` (v004) to `calculator-kit v1.2` (`v1.1.0-shell`) with exact 18%-PA RRSP formula, C$7,000/C$109,000 TFSA limits, C$8,000/C$16,000/C$40,000 FHSA limits, flat marginal tax rate refund, 1%/month over-contribution penalty, and 34 independent hand-calculated Oracles. | S1, S2, S3 |
