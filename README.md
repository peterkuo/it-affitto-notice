# IT Rental Notice & Deposit (`it-affitto-notice`)

**Live URL (pending GH publisher):** https://peterkuo.github.io/it-affitto-notice/
**Public Directory:** https://peterkuo.github.io/webApps/
**Region:** Italy (`IT` · Type A statutory tool, `v001 · Beta`)

An offline-first calculator for **Italian residential rental notice periods and security deposit statutory interest**, built on **Legge 431/1998**, **Legge 392/1978**, **Codice Civile art. 1284**, and **MEF statutory interest decrees (2016–2026)**.

## What It Checks

- **Italian Lease Types (L. 431/1998 & DM 16/01/2017):**
  - `4+4 Libero` (default 6 months notice, 4y + 4y renewal cycles)
  - `3+2 Concordato` (default 6 months notice, 3y + 2y renewal cycles)
  - `Transitorio` (default 3 months notice, fixed term without auto-renewal)
  - `Studenti` (default 3 months notice, 1y renewal cycle)
  - Optional contractual notice override (`1 / 2 / 3 / 6 months`) with exact UTC month clamping (e.g. Aug 31 − 6m → Feb 28/29).
- **Two Calculation Modes:**
  - **Send notice on date → Earliest legal move-out date**
  - **Target move-out date → Latest date to send Raccomandata A/R or PEC** (with urgent `≤ 14 days` and missed-deadline alerts)
- **Security Deposit Cap & Statutory Interest (L. 392/1978 art. 11 & C.C. art. 1284):**
  - Flags deposits exceeding the **3-month base rent cap** (excluding *spese condominiali*).
  - Computes pro-rata simple statutory interest across calendar years using MEF decrees:
    - `2020`: 0.05% · `2021`: 0.01% · `2022`: 1.25% · `2023`: 5.00% · `2024`: 2.50% · `2025`: **2.00%** (DM 10/12/2024, GU 294) · `2026`: **1.60%** (DM 10/12/2025, GU 289).

## Platforms, Install & Offline Use

- Works on desktop and mobile browsers (iOS Safari, Android Chrome, Desktop Edge/Chrome).
- Installable via **Add to Home Screen / Install App** (`manifest.webmanifest` + `sw.js`).
- Single-file offline snapshot (`offline.html`) downloadable from the `?` Help dialog or via `Ctrl+S` / `⌘S`.
- **100% local:** Zero external runtime CDN requests, zero server uploads. All preferences stay in `localStorage`.

## Languages

- UI supports **Italian (`it`)** and **English (`en`)** (`Beta` phase; unsupported primary browser languages fall back to `en`).

## Disclaimer

For local estimation and reference only — **not formal legal or tax advice**. Always verify the registered *contratto di locazione* clauses and local *accordi territoriali* before sending formal *disdetta*.

## Development Commands

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
