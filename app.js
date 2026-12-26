'use strict';

const el = id => document.getElementById(id);
const storageKey = 'it-affitto-notice.language';
const stateKey = 'it-affitto-notice.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const iso = `${y}-${m}-${d}`;
  return y >= 2016 && y <= 2045 ? iso : '2026-12-27';
}

const DEFAULT_STATE = Object.freeze({
  leaseType: '4+4',
  noticeMonths: 6,
  calcMode: 'byNotice',
  startDate: '2024-03-01',
  referenceDate: getTodayISO(),
  monthlyRent: 900,
  depositPaid: 2700
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  const today = getTodayISO();
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE, today);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE, today);
    return normalizeConfig(parsed, today);
  } catch {
    return normalizeConfig(DEFAULT_STATE, today);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount, decimals = 2) {
  return '€' + Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function formatDisplayDate(iso, code) {
  const p = parseISODate(iso);
  if (!p) return iso;
  if (code === 'it') {
    return String(p.d).padStart(2, '0') + '/' + String(p.m).padStart(2, '0') + '/' + p.y;
  }
  return iso;
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'it-affitto-notice', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderTimeline(result, code) {
  const svg = el('timelineSvg');
  if (!svg) return;
  const t = messages[code];
  const W = 640;
  const H = 108;
  const padL = 56;
  const padR = 56;
  const trackY = 54;
  const plotW = W - padL - padR;

  const nodes = [];
  const points = [
    { key: 'start', label: t.tlStart, date: result.config.startDate, color: '#5b665e', top: false },
    { key: 'send', label: t.tlSend, date: result.noticeSentDate, color: '#9a5b13', top: true },
    { key: 'exit', label: t.tlExit, date: result.effectiveExitDate, color: '#2f5746', top: false },
    { key: 'cycle', label: t.tlCycle, date: result.nextCycleEnd, color: '#5b665e', top: true }
  ];

  // Sort chronologically to map positions cleanly without label overlaps
  const sorted = [...points].sort((a, b) => a.date.localeCompare(b.date));
  const minMs = Date.parse(sorted[0].date + 'T00:00:00Z');
  const maxMs = Date.parse(sorted[sorted.length - 1].date + 'T00:00:00Z');
  const span = Math.max(86400000, maxMs - minMs);

  const rawX = sorted.map(pt => {
    const ms = Date.parse(pt.date + 'T00:00:00Z');
    return padL + ((ms - minMs) / span) * plotW;
  });

  // Enforce a gentle minimum spacing between adjacent markers so labels stay readable
  const xs = [...rawX];
  const minGap = 96;
  for (let i = 1; i < xs.length; i++) {
    if (xs[i] - xs[i - 1] < minGap) xs[i] = xs[i - 1] + minGap;
  }
  const overflowRight = xs[xs.length - 1] - (W - padR);
  if (overflowRight > 0) {
    const scale = plotW / (xs[xs.length - 1] - xs[0]);
    const base = xs[0];
    for (let i = 0; i < xs.length; i++) xs[i] = padL + (xs[i] - base) * scale;
  }

  // Base horizontal rail
  nodes.push(svgEl('line', {
    x1: padL, y1: trackY, x2: W - padR, y2: trackY,
    stroke: '#d6d3c6', 'stroke-width': 4, 'stroke-linecap': 'round'
  }));

  // Notice window highlight bar between send and exit
  const sendIdx = sorted.findIndex(p => p.key === 'send');
  const exitIdx = sorted.findIndex(p => p.key === 'exit');
  if (sendIdx !== -1 && exitIdx !== -1) {
    const x1 = Math.min(xs[sendIdx], xs[exitIdx]);
    const x2 = Math.max(xs[sendIdx], xs[exitIdx]);
    nodes.push(svgEl('line', {
      x1, y1: trackY, x2, y2: trackY,
      stroke: result.noticeStatus === 'missed' ? '#a63429' : '#2f5746',
      'stroke-width': 6, 'stroke-linecap': 'round'
    }));
  }

  // Draw markers and labels alternating top/bottom
  sorted.forEach((pt, idx) => {
    const cx = xs[idx];
    const isTop = idx % 2 === 1;
    const isPrimary = pt.key === 'send' || pt.key === 'exit';
    nodes.push(svgEl('circle', {
      cx, cy: trackY, r: isPrimary ? 7 : 5.5,
      fill: '#fffef9', stroke: pt.color, 'stroke-width': isPrimary ? 3 : 2
    }));
    const labelY = isTop ? 20 : 82;
    const dateY = isTop ? 35 : 97;
    nodes.push(svgEl('text', {
      x: cx, y: labelY, 'text-anchor': 'middle',
      fill: isPrimary ? pt.color : '#5b665e',
      'font-size': 11, 'font-weight': isPrimary ? 700 : 600
    }, pt.label));
    nodes.push(svgEl('text', {
      x: cx, y: dateY, 'text-anchor': 'middle',
      fill: '#252f28', 'font-size': 11, 'font-weight': 600
    }, formatDisplayDate(pt.date, code)));
  });

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const today = getTodayISO();
  const result = computeRentalCheck(state, today);
  state = result.config;

  // Hero card
  const heroLabel = el('heroLabel');
  heroLabel.textContent = state.calcMode === 'byNotice' ? t.heroLabelNotice : t.heroLabelExit;
  el('heroDateValue').textContent = formatDisplayDate(
    state.calcMode === 'byNotice' ? result.effectiveExitDate : result.noticeSentDate,
    code
  );
  el('noticeSub').textContent = t.noticeSub
    .replace('{m}', String(state.noticeMonths))
    .replace('{days}', String(result.noticeWindowDays));

  const pill = el('noticeStatusPill');
  pill.dataset.status = result.noticeStatus;
  if (result.noticeStatus === 'ready') {
    pill.textContent = t.statusReady;
  } else if (result.noticeStatus === 'missed') {
    pill.textContent = t.statusMissed.replace('{d}', String(Math.abs(result.daysUntilDeadline)));
  } else if (result.noticeStatus === 'urgent') {
    pill.textContent = t.statusUrgent.replace('{d}', String(result.daysUntilDeadline));
  } else {
    pill.textContent = t.statusSafe.replace('{d}', String(result.daysUntilDeadline));
  }

  el('cycleEndValue').textContent = formatDisplayDate(result.nextCycleEnd, code);
  el('cycleDeadlineValue').textContent = formatDisplayDate(result.cycleNoticeDeadline, code);

  // Segmented active states
  for (const btn of document.querySelectorAll('[data-lease]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lease === state.leaseType));
  }
  for (const btn of document.querySelectorAll('[data-notice]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.notice) === state.noticeMonths));
  }
  for (const btn of document.querySelectorAll('[data-mode]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.calcMode));
  }

  el('noticeStdHint').textContent = (result.isStatutoryNotice ? t.noticeStdNote : t.noticeCustomNote)
    .replace('{std}', String(result.spec.defaultNoticeMonths))
    .replace('{cur}', String(state.noticeMonths));

  el('refDateLabel').textContent = state.calcMode === 'byNotice' ? t.refNoticeLabel : t.refExitLabel;

  // Sync inputs without overwriting active typing
  const startInput = el('startDate');
  if (document.activeElement !== startInput) startInput.value = state.startDate;
  const refInput = el('refDate');
  if (document.activeElement !== refInput) refInput.value = state.referenceDate;
  const rentInput = el('rent');
  if (document.activeElement !== rentInput) rentInput.value = String(state.monthlyRent);
  const depInput = el('deposit');
  if (document.activeElement !== depInput) depInput.value = String(state.depositPaid);

  // Deposit & timeline card
  const capPill = el('capStatusPill');
  capPill.dataset.status = result.isOverCap ? 'over' : 'safe';
  capPill.textContent = result.isOverCap
    ? t.capStatusOver.replace('{excess}', Math.round(result.excessDeposit).toLocaleString('en-US'))
    : t.capStatusOk;

  el('bdMaxCap').textContent = formatEur(result.maxLegalDeposit, 2);
  el('bdInterest').textContent = formatEur(result.interest.totalInterest, 2);
  el('bdRefund').textContent = formatEur(result.totalRefundDue, 2);

  const excessEl = el('bdExcess');
  excessEl.classList.toggle('danger-text', result.isOverCap);
  excessEl.classList.toggle('accent-text', !result.isOverCap);
  excessEl.textContent = result.isOverCap
    ? t.excessOver.replace('{excess}', Math.round(result.excessDeposit).toLocaleString('en-US')).replace('{m}', String(result.depositMonths))
    : t.excessNone.replace('{m}', String(result.depositMonths));

  const rateParts = result.interest.breakdown.map(row =>
    `${row.year} (${(row.rate * 100).toFixed(2)}%): ${formatEur(row.interest, 2)}`
  );
  el('interestRatesLine').textContent = (rateParts.length
    ? t.interestRatesLine.replace('{days}', String(result.interest.totalDays)).replace('{rates}', rateParts.join(' · '))
    : t.interestRatesLine.replace('{days}', '0').replace('{rates}', '€0.00')) +
    (result.interest.usesProjectedRate ? t.interestProjectedNote : '');

  renderTimeline(result, code);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-lease]')) {
  btn.onclick = () => {
    const nextLease = btn.dataset.lease;
    const defaultNotice = LEASE_TYPES[nextLease]?.defaultNoticeMonths ?? 6;
    state = normalizeConfig({ ...state, leaseType: nextLease, noticeMonths: defaultNotice }, getTodayISO());
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-notice]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, noticeMonths: Number(btn.dataset.notice) }, getTodayISO());
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-mode]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, calcMode: btn.dataset.mode }, getTodayISO());
    saveState();
    render();
  };
}

function updateStartDate(val) {
  if (!parseISODate(val)) return;
  state = normalizeConfig({ ...state, startDate: val }, getTodayISO());
  saveState();
  render();
}

el('startDate').oninput = () => updateStartDate(el('startDate').value);
el('startDate').onchange = () => updateStartDate(el('startDate').value);
el('startDate').onblur = () => { el('startDate').value = state.startDate; };

function updateRefDate(val) {
  if (!parseISODate(val)) return;
  state = normalizeConfig({ ...state, referenceDate: val }, getTodayISO());
  saveState();
  render();
}

el('refDate').oninput = () => updateRefDate(el('refDate').value);
el('refDate').onchange = () => updateRefDate(el('refDate').value);
el('refDate').onblur = () => { el('refDate').value = state.referenceDate; };

function updateRent(next) {
  state = normalizeConfig({ ...state, monthlyRent: next }, getTodayISO());
  saveState();
  render();
}

el('rentDown').onclick = () => updateRent(state.monthlyRent - 50);
el('rentUp').onclick = () => updateRent(state.monthlyRent + 50);
el('rent').oninput = () => {
  const v = Number(el('rent').value);
  if (Number.isFinite(v) && v >= 100) updateRent(v);
};
el('rent').onblur = () => { el('rent').value = String(state.monthlyRent); };

function updateDeposit(next) {
  state = normalizeConfig({ ...state, depositPaid: next }, getTodayISO());
  saveState();
  render();
}

el('depositDown').onclick = () => updateDeposit(Math.max(0, state.depositPaid - 100));
el('depositUp').onclick = () => updateDeposit(state.depositPaid + 100);
el('deposit').oninput = () => {
  const v = Number(el('deposit').value);
  if (Number.isFinite(v) && v >= 0) updateDeposit(v);
};
el('deposit').onblur = () => { el('deposit').value = String(state.depositPaid); };

el('copySummary').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = computeRentalCheck(state, getTodayISO());
  const leaseLabels = {
    '4+4': t.lease44,
    '3+2': t.lease32,
    transitorio: t.leaseTrans,
    studenti: t.leaseStud
  };
  const text = t.summaryTemplate
    .replace('{lease}', leaseLabels[state.leaseType] || state.leaseType)
    .replace('{start}', formatDisplayDate(state.startDate, code))
    .replace('{noticeMonths}', String(state.noticeMonths))
    .replace('{sendDate}', formatDisplayDate(res.noticeSentDate, code))
    .replace('{exitDate}', formatDisplayDate(res.effectiveExitDate, code))
    .replace('{cycleEnd}', formatDisplayDate(res.nextCycleEnd, code))
    .replace('{cycleCutoff}', formatDisplayDate(res.cycleNoticeDeadline, code))
    .replace('{rent}', state.monthlyRent.toLocaleString('en-US'))
    .replace('{deposit}', state.depositPaid.toLocaleString('en-US'))
    .replace('{cap}', res.maxLegalDeposit.toLocaleString('en-US'))
    .replace('{interest}', res.interest.totalInterest.toFixed(2))
    .replace('{total}', res.totalRefundDue.toFixed(2));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  const today = getTodayISO();
  lastUndoSnapshot = { ...state };
  state = normalizeConfig({ ...DEFAULT_STATE, referenceDate: today }, today);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot, getTodayISO());
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
