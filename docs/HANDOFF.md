# HANDOFF — it-affitto-notice

- **Status**: `PUBLISHED_UPGRADE_COMPLETE` (v003 — T1-URGENT #28 statutory fix + `calculator-kit v1.2` upgrade, pushed to `origin/main`)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: [docs/LAW-SPEC.md](LAW-SPEC.md) — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs it-affitto-notice`
- **Independent Jury 2.2 Audit**: `98/100 PASS` (Round 1, 0 P0 / 0 P1)

## Summary of 2026 Statutory Fix (T1-URGENT #28)
- Implemented `isCedolareSecca` (`€0.00` under *cedolare secca* vs `€67.00` fixed registration tax in ordinary regime via Modello RLI).
- Implemented `noticePeriodRentLiabilityEur` (`monthlyRentEur × contractualNoticeMonths`), `totalEarlyTerminationCostEur` (`noticePeriodRentLiabilityEur + rliTerminationTaxEur`), and `maxLegalDepositEur` (`3 × monthlyRentEur`, L. 392/1978 Art. 11).
- Implemented 30-day RLI filing deadline (`rliDeadlineDays = 30`) and exact UTC `terminationDate` + `rliDeadlineDate` calculation (Cases 4 & 5).
- Upgraded to single-source-of-truth `calculator-kit v1.2` (`descriptor.json` -> compiled `calc.js`) with 34 independent hand-calculated Oracles.
