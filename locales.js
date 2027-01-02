'use strict';

const messages = {
  it: {
    name: 'Italiano',
    title: 'Preavviso & RLI Affitto 2026 (IT)',
    skipToMain: 'Vai al calcolatore',
    appName: 'Preavviso & RLI Affitto 2026',
    appSub: 'Legge 431/1998 · Preavviso 6 mesi · RLI €67 / €0 Cedolare · Scadenza 30 gg',
    langLabel: 'Lingua',
    offlineSave: 'Versione offline',
    offlineTitle: 'Scarica file HTML autonomo offline (Ctrl+S)',
    about: 'Info',
    close: 'Chiudi',
    lawBadge: 'Legge 431/1998 & Agenzia delle Entrate 2026: Preavviso 6m · RLI €67 ordinario / €0 cedolare secca · Invio RLI entro 30 gg',
    msRliTax: 'Tassa RLI',
    msRentLiab: 'Canoni Preavviso',
    msExitDate: 'Fine Locazione',
    inputsHeading: 'Contratto, Regime Fiscale e Preavviso (2026)',
    resetBtn: 'Ripristina',
    presetOrd44: '4+4 Ordinario €67',
    presetCed44: '4+4 Cedolare €0',
    presetConc32: '3+2 (3m · €800)',
    presetMonthEnd: 'Fine Mese RLI 30g',
    lblContractType: 'Tipo di contratto (L. 431/1998)',
    opt44: '4+4 Canone Libero (6m)',
    opt32: '3+2 Concordato (6m)',
    optTrans: 'Transitorio (3m)',
    hintContractType: 'Preavviso legale: 6 mesi per 4+4 e 3+2; 3 mesi per transitorio (salvo clausola più breve per l\'inquilino).',
    lblTaxRegime: 'Regime fiscale (Modello RLI)',
    optCedolare: 'Cedolare Secca (€0 RLI)',
    optOrdinary: 'Regime Ordinario (€67)',
    hintTaxRegime: 'In regime ordinario la risoluzione anticipata sconta €67 fissi (F24 Elide/RLI); in cedolare secca è €0.',
    lblRent: 'Canone mensile (EUR)',
    hintRent: 'Canone mensile al netto spese condominiali (1–500000 EUR, senza separatore migliaia).',
    lblNoticeMonths: 'Mesi di preavviso (1–6)',
    hintNoticeMonths: 'Preavviso contrattuale/legale in mesi interi (1–6; standard 6 mesi).',
    lblReceiptDate: 'Data ricezione disdetta (A/R o PEC)',
    hintReceiptDate: 'Il preavviso decorre dalla data di ricezione della Raccomandata A/R o PEC da parte del locatore.',
    saveToggle: 'Salva in questo browser',
    clearSaved: 'Elimina dati salvati',
    confirmClear: 'Conferma?',
    cancelBtn: 'Annulla',
    resultsHeading: 'Esito Disdetta, Costi e Scadenze RLI',
    copyBtn: 'Copia',
    csvBtn: 'Esporta CSV',
    shareBtn: 'Condividi',
    printBtn: 'Stampa A4',
    kpiRliTax: 'Imposta Risoluzione RLI',
    kpiRentLiab: 'Canoni Periodo Preavviso',
    kpiTotalCost: 'Totale Uscita (Canoni + RLI)',
    kpiExitDate: 'Data Fine Locazione',
    breakdownHeading: 'Dettaglio Normativo 2026 (L. 431/1998 & RLI)',
    rowReceipt: 'Ricezione Disdetta (A/R o PEC)',
    rowNoticeMonths: 'Preavviso Applicato / Legale',
    rowExitDate: 'Data Risoluzione Contratto',
    rowNoticeDays: 'Durata Esatta Preavviso (Giorni)',
    rowRliDeadline: 'Scadenza Modello RLI (+30 gg)',
    rowRliTax: 'Imposta di Registro Risoluzione',
    rowRentLiab: 'Obbligo Canoni di Preavviso',
    rowTotalCost: 'Costo Totale Risoluzione',
    rowDepositCap: 'Limite Deposito Cauzionale (3×)',
    rowAnnualRent: 'Canone Annuo di Riferimento (12×)',
    manualCopyLabel: 'Appunti bloccati — seleziona e copia il testo qui sotto:',
    sourcesHeading: 'Fonti Ufficiali (2026) e Limiti di Applicazione',
    caveatText: 'Solo per contratti residenziali in Italia (Legge 431/1998). Esclude spese condominiali, conguagli utenze, imposta di bollo e controversie giudiziali sui gravi motivi. Verificare sempre le clausole del proprio contratto registrato.',
    aboutBody: 'Calcolatore client-side 100% offline per il preavviso di disdetta e risoluzione anticipata dei contratti di locazione abitativa in Italia (2026). Nessun invio dati in rete; salvataggio locale solo su consenso esplicito.',
    browserUpdates: 'Aggiornamenti automatici online',
    checkUpdate: 'Controlla aggiornamenti',
    checking: 'Controllo aggiornamenti…',
    latest: 'Versione già aggiornata.',
    updated: 'Aggiornamento pronto — ricarica per applicare.',
    updateFailed: 'Controllo non riuscito (offline).',
    errInvalidInput: 'Valore non valido o fuori intervallo — verifica il campo evidenziato.',
    stCedolare: 'Cedolare Secca attiva: imposta RLI esente (€0.00). Comunicare comunque la risoluzione via Modello RLI entro 30 giorni dalla fine locazione.',
    stOrdinary: 'Regime Ordinario: imposta di registro fissa €67.00 dovuta entro 30 giorni dalla risoluzione (Modello RLI / F24 Elide).',
    stShorterSuffix: ' (Preavviso contrattuale più breve dello standard legale.)',
    monthsUnit: 'mesi',
    stdPrefix: 'legale',
    daysUnit: 'giorni',
    rliDaysNote: '+30 gg',
    copied: 'Riepilogo copiato negli appunti.',
    shared: 'Link pulito copiato negli appunti.',
    copyFailed: 'Copia manuale pronta qui sotto.',
    csvDone: 'File CSV esportato.',
    undoNotice: 'Valori modificati.',
    undoBtn: 'Annulla',
    conflictNotice: 'Dati salvati modificati in un\'altra scheda.',
    reloadLatest: 'Ricarica',
    overwriteSaved: 'Sovrascrivi',
    corruptNotice: 'Dati salvati corrotti — scegli come ripristinare.',
    recoverDefaults: 'Ripristina',
    clearCorruptOnly: 'Cancella solo memoria',
    resetInputsToo: 'Cancella e azzera campi',
    clearFailedNotice: 'Impossibile cancellare la memoria locale.',
    retryClear: 'Riprova',
    shareApp: "Condividi questa app"
  },
  en: {
    name: 'English',
    title: 'Italy Rental Notice & RLI 2026 (IT)',
    skipToMain: 'Skip to calculator',
    appName: 'Italy Rental Notice & RLI 2026',
    appSub: 'Legge 431/1998 · 6m Notice · €67 / €0 Cedolare RLI Tax · 30-Day Filing',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML (Ctrl+S)',
    about: 'About',
    close: 'Close',
    lawBadge: 'Legge 431/1998 & Agenzia delle Entrate 2026: 6m Notice · €67 Ordinary / €0 Cedolare Secca RLI · File within 30 days',
    msRliTax: 'RLI Tax',
    msRentLiab: 'Notice Rent',
    msExitDate: 'Lease End',
    inputsHeading: 'Lease Type, Tax Regime & Notice (2026)',
    resetBtn: 'Reset',
    presetOrd44: '4+4 Ordinary €67',
    presetCed44: '4+4 Cedolare €0',
    presetConc32: '3+2 (3m · €800)',
    presetMonthEnd: 'Month-End RLI 30d',
    lblContractType: 'Italian lease type (L. 431/1998)',
    opt44: '4+4 Free Market (6m)',
    opt32: '3+2 Agreed Rent (6m)',
    optTrans: 'Transitorio (3m)',
    hintContractType: 'Statutory notice: 6 months for 4+4 and 3+2; 3 months for transitorio (unless contract sets a shorter tenant notice).',
    lblTaxRegime: 'Tax regime (Modello RLI)',
    optCedolare: 'Cedolare Secca (€0 RLI)',
    optOrdinary: 'Ordinary Regime (€67)',
    hintTaxRegime: 'Ordinary regime incurs €67.00 fixed registration tax on early termination; Cedolare Secca is €0.00 exempt.',
    lblRent: 'Monthly rent (EUR)',
    hintRent: 'Monthly base rent net of condo fees (1–500000 EUR, ungrouped).',
    lblNoticeMonths: 'Notice months (1–6)',
    hintNoticeMonths: 'Contractual or statutory notice in whole months (1–6; standard 6 months).',
    lblReceiptDate: 'Notice receipt date (A/R or PEC)',
    hintReceiptDate: 'Notice starts when landlord receives Raccomandata A/R or certified PEC email.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Termination Date, Rent Liability & RLI',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiRliTax: 'RLI Termination Tax',
    kpiRentLiab: 'Notice-Period Rent',
    kpiTotalCost: 'Total Exit Cost (Rent + RLI)',
    kpiExitDate: 'Lease Termination Date',
    breakdownHeading: 'Itemized 2026 Statutory Breakdown (L. 431/1998 & RLI)',
    rowReceipt: 'Notice Receipt Date (A/R or PEC)',
    rowNoticeMonths: 'Applied / Statutory Notice',
    rowExitDate: 'Lease Termination Date',
    rowNoticeDays: 'Exact Notice Window (Days)',
    rowRliDeadline: 'Modello RLI Filing Deadline (+30d)',
    rowRliTax: 'RLI Early Termination Tax',
    rowRentLiab: 'Notice-Period Rent Liability',
    rowTotalCost: 'Total Early Termination Cost',
    rowDepositCap: 'Max Legal Deposit Cap (3×)',
    rowAnnualRent: 'Annual Rent Reference (12×)',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    sourcesHeading: 'Official Sources (2026) & Scope Limits',
    caveatText: 'For Italian residential leases only (Legge 431/1998). Excludes condo charges, utility settlements, stamp duties, and court disputes over gravi motivi. Always verify your registered lease clauses.',
    aboutBody: '100% client-side offline calculator for Italian residential lease notice periods and Modello RLI early termination rules (2026). Zero network requests; opt-in local storage only.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already up to date.',
    updated: 'Update ready — reload to apply.',
    updateFailed: 'Update check failed (offline).',
    errInvalidInput: 'Invalid or out-of-range input — check the highlighted field.',
    stCedolare: 'Cedolare Secca active: €0.00 RLI tax exempt. You must still file Modello RLI termination within 30 days of lease end.',
    stOrdinary: 'Ordinary Regime: €67.00 fixed RLI registration tax is due within 30 days of lease termination (Modello RLI / F24 Elide).',
    stShorterSuffix: ' (Contractual notice is shorter than statutory default.)',
    monthsUnit: 'mo',
    stdPrefix: 'std',
    daysUnit: 'days',
    rliDaysNote: '+30d',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean link copied to clipboard.',
    copyFailed: 'Manual copy box ready below.',
    csvDone: 'CSV exported.',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data changed in another tab.',
    reloadLatest: 'Reload',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Saved storage is corrupted — choose recovery action.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Failed to clear local storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    name: '繁體中文',
    title: '義大利租約解約通知期與 RLI 試算 2026',
    skipToMain: '跳至試算表',
    appName: '義大利租約解約與 RLI 2026',
    appSub: 'Legge 431/1998 · 6個月預告 · RLI €67 / €0 免稅 · 30天申報',
    langLabel: '語言',
    offlineSave: '下載離線版',
    offlineTitle: '下載單檔離線 HTML (Ctrl+S)',
    about: '關於',
    close: '關閉',
    lawBadge: 'Legge 431/1998 & 義大利稅務局 2026：法定 6 個月預告 · 一般稅制 RLI €67 / Cedolare Secca €0 · 終止後 30 天內申報',
    msRliTax: 'RLI 解約稅',
    msRentLiab: '預告期租金',
    msExitDate: '租約終止日',
    inputsHeading: '租約類型、稅制與預告條件 (2026)',
    resetBtn: '重設',
    presetOrd44: '4+4 一般稅 €67',
    presetCed44: '4+4 單一稅 €0',
    presetConc32: '3+2 (3月 · €800)',
    presetMonthEnd: '月底終止 30天',
    lblContractType: '義大利住宅租約類型 (L. 431/1998)',
    opt44: '4+4 自由租金 (法定6月)',
    opt32: '3+2 協議租金 (法定6月)',
    optTrans: '短期過渡租約 (法定3月)',
    hintContractType: '4+4 與 3+2 法定預告期為 6 個月；過渡租約為 3 個月（契約可為房客約定更短月數）。',
    lblTaxRegime: '租約稅制 (Modello RLI)',
    optCedolare: 'Cedolare Secca (€0 免稅)',
    optOrdinary: '一般登記稅制 (€67 RLI)',
    hintTaxRegime: '一般稅制提前解約須繳 €67 固定登記稅；Cedolare Secca 單一稅制免繳 €0，但仍須於 30 天內申報 RLI。',
    lblRent: '月租金 (EUR)',
    hintRent: '不含社區管理費之淨月租金（1–500000 EUR，請勿輸入千分位逗號）。',
    lblNoticeMonths: '預告月數 (1–6)',
    hintNoticeMonths: '契約約定或法定預告月數（整數 1–6；法定標準 6 個月）。',
    lblReceiptDate: '解約通知送達日 (掛號 A/R 或 PEC)',
    hintReceiptDate: '預告期自房東收到 Raccomandata A/R 掛號信或 PEC 認證電郵當日起算。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '解約日期、預告期租金與 RLI 試算',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiRliTax: 'RLI 提前解約稅',
    kpiRentLiab: '預告期應付租金',
    kpiTotalCost: '解約總支出 (租金+RLI)',
    kpiExitDate: '租約終止日',
    breakdownHeading: '2026 法定明細 (L. 431/1998 & Modello RLI)',
    rowReceipt: '通知送達日 (A/R 或 PEC)',
    rowNoticeMonths: '適用預告期 / 法定標準',
    rowExitDate: '租約正式終止日',
    rowNoticeDays: '精確預告天數',
    rowRliDeadline: 'Modello RLI 申報截止日 (+30天)',
    rowRliTax: 'RLI 提前解約登記稅',
    rowRentLiab: '預告期租金義務總額',
    rowTotalCost: '提前解約總成本',
    rowDepositCap: '法定押金上限 (3個月 · L.392)',
    rowAnnualRent: '年租金參考 (12個月)',
    manualCopyLabel: '剪貼簿受限 — 請手動選取下方文字複製：',
    sourcesHeading: '2026 官方依據與適用範圍',
    caveatText: '僅適用義大利住宅租約（Legge 431/1998）。不含社區管理費、水電結算、印花稅與重大事由（gravi motivi）司法認定。請以已登記之正式租約條款為準。',
    aboutBody: '100% 本機離線運算之義大利 2026 住宅租約解約與 Modello RLI 試算工具，不發送任何網路請求，僅於勾選同意時儲存於本機瀏覽器。',
    browserUpdates: '線上自動更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '更新已就緒 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    errInvalidInput: '輸入無效或超出範圍 — 請檢查標示欄位。',
    stCedolare: '適用 Cedolare Secca 單一稅制：免繳 €67 RLI 登記稅（€0.00），但仍須於租約終止後 30 天內提交 Modello RLI。',
    stOrdinary: '適用一般登記稅制：須於租約終止後 30 天內透過 Modello RLI / F24 Elide 繳納 €67.00 固定解約登記稅。',
    stShorterSuffix: '（約定預告期短於法定標準。）',
    monthsUnit: '個月',
    stdPrefix: '法定',
    daysUnit: '天',
    rliDaysNote: '+30天',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    copyFailed: '已開啟下方手動複製區。',
    csvDone: '已匯出 CSV 檔案。',
    undoNotice: '已套用新數值。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已更新儲存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '本機儲存資料損毀 — 請選擇處理方式。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除儲存',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除本機儲存空間。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const norm = raw.trim().toLowerCase();
  if (norm === 'it' || norm.startsWith('it-')) return 'it';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  if (norm === 'zh-tw' || norm === 'zh-hant' || norm.startsWith('zh-hk') || norm.startsWith('zh-mo') || norm === 'zh') return 'zh-TW';
  return null;
}

function detectLanguage(list, fallback) {
  const candidates = Array.isArray(list) ? list : (fallback ? [fallback] : []);
  for (const item of candidates) {
    const m = matchLanguage(item);
    if (m) return m;
  }
  return 'it';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
