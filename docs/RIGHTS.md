# it-affitto-notice 素材與授權

起始程式、通用架構與工具來自本機 `webapp-kit`，包含既有 MIT 授權的共用部分，保留原聲明。主畫面圖示由本專案 `tools/icons.mjs` 以 Node.js 原生程式繪製，未引用外部圖片或 CDN 字型。TaiOne 僅作個人筆名。

| 內容與來源 | 權利人與授權 | 修改與散布條件 | 聲明位置及查核日期 |
| --- | --- | --- | --- |
| HTML/CSS/JS 核心與試算引擎 | TaiOne (MIT License) | 保留 MIT 著作權聲明 | `LICENSE`、`index.html`、`offline.html` (2026-12-27) |
| SVG 房屋與三個月押金刻度圖示 (`tools/icons.mjs`) | TaiOne (MIT License) | 本專案原創程式繪製 | `icons/app-*.png` (2026-12-27) |
| 義大利租賃與法定利率常數模型 | 公開義大利法規常數（L. 431/1998、L. 392/1978 art. 11、C.C. art. 1284、MEF 2016–2026 法定利率公告） | 純數學日期與單利模型，附免責聲明 | `calc.js`、`locales.js` (2026-12-27) |

## 歷史版本

每次封存核對原版 LICENSE、第三方素材與再散布條件，保留原始署名及完整授權。封存自乾淨的單檔，為隔離偏好、限制連線與下載加入必要程式，未新增外部服務。

## 瀏覽統計（2026-12-27）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線瀏覽。未散布第三方統計程式。固定路徑 `/it-affitto-notice/` 和標題，排除網址參數、操作與輸入。下載離線版不啟用。
