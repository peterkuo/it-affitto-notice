# LAW-SPEC: Italy Residential Lease Notice & Early Termination (Legge 431/1998 — 6 Months & €67 RLI) (`it-affitto-notice`)

## 1. Metadata & Effective Window
- **App Slug**: `it-affitto-notice`
- **Jurisdiction**: Italy (IT — Agenzia delle Entrate / Legge 431/1998)
- **Statute / Scheme**: Legge n. 431/1998 Art. 3 & Art. 4 — Standard 4+4 (Canone Libero) & 3+2 (Canone Concordato) Residential Leases; Statutory 6-Month Advance Notice (Raccomandata A/R or PEC) for Tenant Early Withdrawal (*Gravi Motivi*) or Landlord First-Renewal Refusal; Early Termination Registration Fee €67 via Modello RLI (€0 Under Cedolare Secca)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€) & exact calendar months.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Agenzia delle Entrate (agenziaentrate.gov.it) | Risoluzione anticipata contratto di locazione — Modello RLI (Imposta di registro fissa €67; €0 esente in regime di cedolare secca) | https://www.agenziaentrate.gov.it/portale/web/guest/schede/fabbricatiterreni/registrazione-contratti-locazione/risoluzione-del-contratto |
| S2 | Normattiva (Italian Official Legislation) | Legge 9 dicembre 1998, n. 431 — Disciplina delle locazioni ad uso abitativo (Preavviso legale 6 mesi; 4+4 canone libero & 3+2 canone concordato) | https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1998-12-09;431 |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `contractType` | enum | `4_plus_4` \| `3_plus_2` \| `transitorio` | `4_plus_4` | Statutory notice = `6 months` for `4_plus_4` and `3_plus_2` (unless contract specifies shorter for tenant). |
| `isCedolareSecca` | boolean | `true` \| `false` | `true` | `true` -> `€0` RLI early termination tax; `false` (ordinary regime) -> **`€67.00`** fixed registration tax. |
| `monthlyRentEur` | number | `> 0` | `1000` | Monthly rent for computing remaining notice-period obligation (`unworkedNoticeMonths × monthlyRentEur`). |
| `contractualNoticeMonths` | integer | `1..6` | `6` | Statutory default is `6` months (parties may agree shorter for tenant, e.g., `3` months). |

### 3.2 Core Statutory Constants (Legge 431/1998 & Agenzia delle Entrate, S1, S2)
1. **Default Statutory Notice**: **`6 months`** (via Raccomandata A/R or PEC).
2. **RLI Early Termination Tax (*Imposta di Registro Risoluzione*)**: **`€67.00`** (ordinary regime) or **`€0.00`** (*cedolare secca*).
3. **RLI Filing Deadline**: Within **`30 days`** of contract termination date.

### 3.3 Exact Calculation Algorithm
```text
rliTerminationTaxEur = isCedolareSecca ? 0.00 : 67.00
noticePeriodRentLiabilityEur = round2(monthlyRentEur * contractualNoticeMonths)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Standard 4+4, ordinary regime, €1,000/mo, 6m notice -> €67.00 RLI tax, €6,000.00 notice rent)**: `contractType=4_plus_4, isCedolareSecca=false, monthlyRentEur=1000, contractualNoticeMonths=6, rliTerminationTaxEur=67, noticePeriodRentLiabilityEur=6000` (S1, S2).
2. **Case 2 (Standard 4+4, cedolare secca, €1,000/mo -> €0.00 RLI termination tax)**: `contractType=4_plus_4, isCedolareSecca=true, monthlyRentEur=1000, rliTerminationTaxEur=0` (S1).
3. **Case 3 (3+2 canone concordato, contractual 3m tenant notice, €800/mo -> €2,400.00 notice rent)**: `contractType=3_plus_2, monthlyRentEur=800, contractualNoticeMonths=3, noticePeriodRentLiabilityEur=2400` (S2).
4. **Case 4 (6-month notice date math: landlord receives notice 15 Jan 2026 -> lease ends 15 Jul 2026)**: `receiptDate=2026-01-15, noticeMonths=6, terminationDate=2026-07-15` (S2).
5. **Case 5 (RLI registration deadline: termination 31 Jul 2026 -> +30 days = 30 Aug 2026)**: `terminationDate=2026-07-31, rliDeadlineDays=30` (S1).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `HIGH`): `calc.js` matches Case 4 (`2026-01-15` + 6m = `2026-07-15`) and 3m/6m notice periods, but `calc.js` and `app.js` omit `isCedolareSecca` and the `€67` vs `€0` Modello RLI termination tax (Cases 1–2), `noticePeriodRentLiabilityEur` (Cases 1 and 3), and the 30-day RLI filing deadline (Case 5).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Italy Legge 431/1998 lease notice (6m statutory default, 4+4/3+2, €67 ordinary vs €0 cedolare secca RLI termination tax) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B7 IN-IT | `implementation-bug` | MISMATCH (HIGH): calc.js matches 6-month notice date math (Case 4), but omits €67/€0 RLI termination tax, notice-period rent liability, and 30-day RLI deadline (Cases 1-3, 5). | S1, S2 |
