# it-affitto-notice 接手紀錄

## 專案定位與地區標記
- **產品名稱**：IT Rental Notice & Deposit（中文：義大利租約解約通知期檢核／義大利語：Preavviso & Deposito Affitto）
- **Slug / Repo**：`it-affitto-notice` / `peterkuo/it-affitto-notice`（尚未建倉，待 GH 發布員統一處理）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IT`**（Italy，公開清單 `webApps` 標記 `data-region="IT"`）。
- **語系政策**：Beta 期產品內文 UI 提供 `it` + `en`（其餘語系回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並標示義大利適用地區。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生圖示（180/192/512 PNG）、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單連結，含完整 MIT License。
- 雙導流配置：`#moreApps` 置於「？」說明彈窗底部（`#feedback` 旁），`#share` 依 R053 置於「？」說明彈窗頂端，主頁保持純淨。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-affitto-notice --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-affitto-notice
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**已完成本機乾淨提交（`main` 分支），待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線發布解耦規範，開發對話不呼叫 `gh repo create` 或 `git push`）。
- **目標 GitHub 儲存庫**：`https://github.com/peterkuo/it-affitto-notice`（Public，主分支 `main`）
- **目標 Pages 網址**：`https://peterkuo.github.io/it-affitto-notice/`（`main` `/` 根目錄部署，HTTPS）
- **目標公開清單**：投遞 `webApps` 時標記 `data-region="IT"`、**(A) 類硬地區限定** 與 `Beta` 標籤。
- **Local 測試清單**：已透過 `catalog.mjs --add it-affitto-notice "IT Rental Notice & Deposit"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 4+4/3+2/transitorio/studenti 通知期、月底夾尾、3 個月押金上限、MEF 2024/2025/2026 法定單利精算、`[it, en]` 語系回退、18 語 `directory-names.json`、`#moreApps` + `#feedback` 離線白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-affitto-notice --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-affitto-notice`（於 `concurrency-gate` 槽位保護下）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`it`、`file://offline.html`、租約切換／超額押金警示／Reset+Undo／`?` 彈窗與 `#share`/`#moreApps`）：PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務意見」。
- 法規常數依據：Legge 431/1998 art. 2, 3, 5 與 DM 16/01/2017（4+4 libero、3+2 concordato 預設 6 個月；transitorio、studenti 預設 3 個月）、Legge 392/1978 art. 11（押金上限 3 個月不含管理費 + 每年法定利息）、Codice Civile art. 1284 與 MEF 法定利率公告（2020: 0.05%、2021: 0.01%、2022: 1.25%、2023: 5.00%、2024: 2.50%、2025: 2.00% DM 10/12/2024 GU 294、2026: 1.60% DM 10/12/2025 GU 289）。

## 已知限制與下一步
- 各地區 *accordi territoriali* 或個別租約可能約定較短之 *recesso convenzionale*（可用畫面上 1/2/3/6 個月按鈕覆寫）。
- 待 GH 發布員單線完成建倉、推送、Pages 啟用與公開清單同步；未來轉正（移除 `Beta`）前須先通過 5 角色黑盒假人驗貨（Persona QA）並依 `languages.md` 評估補齊全 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:14:13.651Z
- **GitHub 儲存庫**：https://github.com/peterkuo/it-affitto-notice（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/it-affitto-notice/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs it-affitto-notice --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
