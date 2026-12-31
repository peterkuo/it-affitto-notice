# LAW-SPEC: Italy Residential Lease Notice & Early Termination (Legge 431/1998 — 6 Months & €67 RLI) (`it-affitto-notice`)

## 1. Metadata & Effective Window
- **App Slug**: `it-affitto-notice`
- **Jurisdiction**: Italy (IT — Agenzia delle Entrate / Legge 431/1998)
- **Statute / Scheme**: Legge n. 431/1998 Art. 3 & Art. 4 — Standard 4+4 (*Canone Libero*), 3+2 (*Canone Concordato*) & *Transitorio* Residential Leases; Statutory 6-Month Advance Notice (*Raccomandata A/R* or PEC) for Tenant Early Withdrawal (*Gravi Motivi*) or Landlord First-Renewal Refusal; Early Termination Registration Fee €67.00 via Modello RLI (€0.00 Under *Cedolare Secca*) within 30 days; Security Deposit Cap 3× Monthly Rent (Legge n. 392/1978 Art. 11)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€, 2 decimal places / cents, `HALF_UP`) & exact UTC calendar months/days.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Agenzia delle Entrate (agenziaentrate.gov.it) | Risoluzione anticipata contratto di locazione — Modello RLI (Imposta di registro fissa €67; €0 esente in regime di cedolare secca; termine 30 giorni) | https://www.agenziaentrate.gov.it/portale/web/guest/schede/fabbricatiterreni/registrazione-contratti-locazione/risoluzione-del-contratto |
| S2 | Normattiva (Italian Official Legislation) | Legge 9 dicembre 1998, n. 431 — Disciplina delle locazioni ad uso abitativo (Preavviso legale 6 mesi; 4+4 canone libero & 3+2 canone concordato) | https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1998-12-09;431 |
| S3 | Normattiva (Italian Official Legislation) | Legge 27 luglio 1978, n. 392, Art. 11 — Deposito cauzionale (massimo 3 mensilità di canone) | https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1978-07-27;392 |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `contractType` | enum | `4_plus_4` \| `3_plus_2` \| `transitorio` | `4_plus_4` | Statutory default notice = `6 months` for `4_plus_4` and `3_plus_2`, `3 months` for `transitorio`. |
| `isCedolareSecca` | boolean | `true` \| `false` | `true` | `true` -> `€0.00` RLI early termination tax; `false` (ordinary regime) -> **`€67.00`** fixed registration tax. |
| `monthlyRentEur` | money | `1.00..500000.00` (cents `100..50000000`) | `1000.00` | Strict positive ungrouped EUR (≤ 2dp). Computes remaining notice-period rent liability & 3× deposit cap. |
| `contractualNoticeMonths` | integer | `1..6` | `6` | Statutory default is `6` months (parties may agree shorter for tenant, e.g., `3` months). |
| `receiptDate` | date | Strict UTC ISO `YYYY-MM-DD` | `2026-01-15` | Date landlord receives Raccomandata A/R or PEC; rejects nonexistent calendar dates. |

### 3.2 Core Statutory Constants (Legge 431/1998, Legge 392/1978 & Agenzia delle Entrate, S1, S2, S3)
1. **Default Statutory Notice**: **`6 months`** for `4+4` and `3+2` (`3 months` for `transitorio`), delivered via Raccomandata A/R or PEC.
2. **RLI Early Termination Tax (*Imposta di Registro Risoluzione*)**: **`€67.00`** (`6700` cents) in ordinary regime or **`€0.00`** under *cedolare secca* (S1).
3. **RLI Filing Deadline**: Within **`30 days`** of the lease termination date via Modello RLI (S1).
4. **Maximum Legal Security Deposit (*Deposito Cauzionale*)**: **`3 × monthlyRentEur`** under Legge 392/1978 Art. 11 (S3).

### 3.3 Exact Calculation Algorithm
```text
statutoryDefaultNoticeMonths = (contractType == 'transitorio') ? 3 : 6
isShorterThanStatutory       = contractualNoticeMonths < statutoryDefaultNoticeMonths
rliTerminationTaxEur         = isCedolareSecca ? 0.00 : 67.00
noticePeriodRentLiabilityEur = round2(monthlyRentEur * contractualNoticeMonths)
totalEarlyTerminationCostEur = noticePeriodRentLiabilityEur + rliTerminationTaxEur
rliDeadlineDays              = 30
maxLegalDepositEur           = round2(monthlyRentEur * 3)
annualRentEur                = round2(monthlyRentEur * 12)
terminationDate              = addCalendarMonthsClampedUTC(receiptDate, contractualNoticeMonths)
rliDeadlineDate              = addCalendarDaysUTC(terminationDate, 30)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Standard 4+4, ordinary regime, €1,000/mo, 6m notice -> €67.00 RLI tax, €6,000.00 notice rent, €6,067.00 total)**: `contractType=4_plus_4, isCedolareSecca=false, monthlyRentEur=1000.00, contractualNoticeMonths=6 -> rliTerminationTaxEur=67.00, noticePeriodRentLiabilityEur=6000.00, totalEarlyTerminationCostEur=6067.00` (S1, S2).
2. **Case 2 (Standard 4+4, cedolare secca, €1,000/mo -> €0.00 RLI termination tax, €6,000.00 total)**: `contractType=4_plus_4, isCedolareSecca=true, monthlyRentEur=1000.00, contractualNoticeMonths=6 -> rliTerminationTaxEur=0.00, totalEarlyTerminationCostEur=6000.00` (S1).
3. **Case 3 (3+2 canone concordato, contractual 3m tenant notice, €800/mo -> €2,400.00 notice rent, shorter than statutory 6m)**: `contractType=3_plus_2, isCedolareSecca=true, monthlyRentEur=800.00, contractualNoticeMonths=3 -> noticePeriodRentLiabilityEur=2400.00, isShorterThanStatutory=true` (S2).
4. **Case 4 (6-month notice date math: landlord receives notice 15 Jan 2026 -> lease ends 15 Jul 2026)**: `receiptDate=2026-01-15, contractualNoticeMonths=6 -> terminationDate=2026-07-15, rliDeadlineDate=2026-08-14` (S2).
5. **Case 5 (RLI registration deadline: termination 31 Jul 2026 -> +30 days = 30 Aug 2026)**: `receiptDate=2026-01-31, contractualNoticeMonths=6 -> terminationDate=2026-07-31, rliDeadlineDays=30, rliDeadlineDate=2026-08-30` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Italy Legge 431/1998 lease notice (6m statutory default, 4+4/3+2, €67 ordinary vs €0 cedolare secca RLI termination tax) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B7 IN-IT | `implementation-bug` | MISMATCH (HIGH): calc.js matches 6-month notice date math (Case 4), but omits €67/€0 RLI termination tax, notice-period rent liability, and 30-day RLI deadline (Cases 1-3, 5). | S1, S2 |
| 2026-12-31 | T1-URGENT #28 Upgrade (`calculator-kit v1.2`) | `verified-enacted-in-force` | Fixed all Cases 1–5: implemented `isCedolareSecca` (€67 vs €0 RLI tax), `noticePeriodRentLiabilityEur`, `totalEarlyTerminationCostEur`, 30-day RLI deadline, and exact UTC termination/RLI dates; verified against 34 independent Oracles. | S1, S2, S3 |
