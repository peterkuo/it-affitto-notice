'use strict';

// Italian Residential Tenancy Rules (Legge 431/1998, Legge 392/1978, Codice Civile art. 1284)
// Statutory legal interest rates set by MEF Decrees (2016–2026).
const LEASE_TYPES = Object.freeze({
  '4+4': Object.freeze({
    id: '4+4',
    defaultNoticeMonths: 6,
    firstCycleMonths: 48,
    nextCycleMonths: 48,
    hasAutoRenewal: true
  }),
  '3+2': Object.freeze({
    id: '3+2',
    defaultNoticeMonths: 6,
    firstCycleMonths: 36,
    nextCycleMonths: 24,
    hasAutoRenewal: true
  }),
  transitorio: Object.freeze({
    id: 'transitorio',
    defaultNoticeMonths: 3,
    firstCycleMonths: 12,
    nextCycleMonths: 0,
    hasAutoRenewal: false
  }),
  studenti: Object.freeze({
    id: 'studenti',
    defaultNoticeMonths: 3,
    firstCycleMonths: 12,
    nextCycleMonths: 12,
    hasAutoRenewal: true
  })
});

const STATUTORY_RATES = Object.freeze({
  2016: 0.0020,
  2017: 0.0010,
  2018: 0.0030,
  2019: 0.0080,
  2020: 0.0005,
  2021: 0.0001,
  2022: 0.0125,
  2023: 0.0500,
  2024: 0.0250,
  2025: 0.0200,
  2026: 0.0160
});

const MIN_KNOWN_YEAR = 2016;
const MAX_KNOWN_YEAR = 2026;
const ALLOWED_NOTICE_MONTHS = Object.freeze([1, 2, 3, 6]);

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInYear(year) {
  return isLeapYear(year) ? 366 : 365;
}

function daysInMonthUTC(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function formatISODate(year, month, day) {
  return (
    String(year).padStart(4, '0') + '-' +
    String(month).padStart(2, '0') + '-' +
    String(day).padStart(2, '0')
  );
}

function parseISODate(str) {
  if (typeof str !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > daysInMonthUTC(y, m)) return null;
  return { y, m, d };
}

function toUTCDateMs(iso) {
  const p = parseISODate(iso);
  if (!p) return NaN;
  return Date.UTC(p.y, p.m - 1, p.d);
}

function addMonthsISO(iso, months) {
  const p = parseISODate(iso);
  if (!p) return null;
  const totalMonths = (p.y * 12 + (p.m - 1)) + Math.trunc(months);
  const ty = Math.floor(totalMonths / 12);
  const tm = ((totalMonths % 12) + 12) % 12 + 1;
  const td = Math.min(p.d, daysInMonthUTC(ty, tm));
  return formatISODate(ty, tm, td);
}

function diffDaysISO(startIso, endIso) {
  const a = toUTCDateMs(startIso);
  const b = toUTCDateMs(endIso);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86400000);
}

function rateForYear(year) {
  if (year <= MIN_KNOWN_YEAR) return STATUTORY_RATES[MIN_KNOWN_YEAR];
  if (year >= MAX_KNOWN_YEAR) return STATUTORY_RATES[MAX_KNOWN_YEAR];
  return STATUTORY_RATES[year];
}

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeDate(val, minYear, maxYear, fallback) {
  const p = parseISODate(val);
  if (!p || p.y < minYear || p.y > maxYear) return fallback;
  return formatISODate(p.y, p.m, p.d);
}

function normalizeConfig(raw = {}, todayIso = '2026-12-27') {
  const safeToday = normalizeDate(todayIso, 2016, 2045, '2026-12-27');
  const leaseType = Object.hasOwn(LEASE_TYPES, raw.leaseType) ? raw.leaseType : '4+4';
  const defaultMonths = LEASE_TYPES[leaseType].defaultNoticeMonths;
  const rawNotice = Number(raw.noticeMonths);
  const noticeMonths = ALLOWED_NOTICE_MONTHS.includes(rawNotice) ? rawNotice : defaultMonths;
  const calcMode = raw.calcMode === 'byExit' ? 'byExit' : 'byNotice';
  const startDate = normalizeDate(raw.startDate, 2000, 2040, '2024-03-01');
  const referenceDate = normalizeDate(raw.referenceDate, 2016, 2045, safeToday);
  const monthlyRent = Math.round(clampNumber(raw.monthlyRent, 100, 50000, 900));
  const depositPaid = Math.round(clampNumber(raw.depositPaid, 0, 200000, 2700));
  return {
    leaseType,
    noticeMonths,
    calcMode,
    startDate,
    referenceDate,
    monthlyRent,
    depositPaid
  };
}

// Compute Italian statutory simple interest (Art. 1284 c.c. + Art. 11 L. 392/1978)
// pro-rata across calendar years from startDate (inclusive) to endDate (exclusive).
function calcStatutoryInterest(principal, startDate, endDate) {
  const principalNum = Math.max(0, Number(principal) || 0);
  if (principalNum <= 0 || diffDaysISO(startDate, endDate) <= 0) {
    return {
      totalInterest: 0,
      totalDays: 0,
      usesProjectedRate: false,
      breakdown: []
    };
  }
  const start = parseISODate(startDate);
  const end = parseISODate(endDate);
  if (!start || !end) {
    return { totalInterest: 0, totalDays: 0, usesProjectedRate: false, breakdown: [] };
  }

  let rawSum = 0;
  let totalDays = 0;
  let usesProjectedRate = false;
  const breakdown = [];

  for (let year = start.y; year <= end.y; year++) {
    const yearStart = formatISODate(year, 1, 1);
    const nextYearStart = formatISODate(year + 1, 1, 1);
    const segStart = startDate > yearStart ? startDate : yearStart;
    const segEnd = endDate < nextYearStart ? endDate : nextYearStart;
    const days = diffDaysISO(segStart, segEnd);
    if (days <= 0) continue;

    const rate = rateForYear(year);
    const yDays = daysInYear(year);
    if (year > MAX_KNOWN_YEAR) usesProjectedRate = true;
    const exactInterest = principalNum * rate * (days / yDays);
    rawSum += exactInterest;
    totalDays += days;
    breakdown.push({
      year,
      rate,
      days,
      yearDays: yDays,
      interest: Math.round(exactInterest * 100) / 100
    });
  }

  return {
    totalInterest: Math.round(rawSum * 100) / 100,
    totalDays,
    usesProjectedRate,
    breakdown
  };
}

function computeNextCycleEnd(startDate, leaseType, anchorDate) {
  const spec = LEASE_TYPES[leaseType] || LEASE_TYPES['4+4'];
  let cycleEnd = addMonthsISO(startDate, spec.firstCycleMonths);
  let cycleIndex = 1;
  if (spec.hasAutoRenewal && spec.nextCycleMonths > 0) {
    let guard = 0;
    while (cycleEnd < anchorDate && guard < 40) {
      cycleEnd = addMonthsISO(cycleEnd, spec.nextCycleMonths);
      cycleIndex++;
      guard++;
    }
  }
  return { nextCycleEnd: cycleEnd, cycleIndex };
}

function computeRentalCheck(raw = {}, todayIso = '2026-12-27') {
  const safeToday = normalizeDate(todayIso, 2016, 2045, '2026-12-27');
  const config = normalizeConfig(raw, safeToday);
  const spec = LEASE_TYPES[config.leaseType];
  const isStatutoryNotice = config.noticeMonths === spec.defaultNoticeMonths;

  const noticeSentDate = config.calcMode === 'byNotice'
    ? config.referenceDate
    : addMonthsISO(config.referenceDate, -config.noticeMonths);
  const effectiveExitDate = config.calcMode === 'byNotice'
    ? addMonthsISO(config.referenceDate, config.noticeMonths)
    : config.referenceDate;

  const noticeWindowDays = diffDaysISO(noticeSentDate, effectiveExitDate);
  const daysUntilDeadline = diffDaysISO(safeToday, noticeSentDate);

  let noticeStatus = 'ready';
  if (config.calcMode === 'byExit') {
    if (daysUntilDeadline < 0) noticeStatus = 'missed';
    else if (daysUntilDeadline <= 14) noticeStatus = 'urgent';
    else noticeStatus = 'safe';
  } else {
    noticeStatus = 'ready';
  }

  const { nextCycleEnd, cycleIndex } = computeNextCycleEnd(config.startDate, config.leaseType, safeToday);
  const cycleNoticeDeadline = addMonthsISO(nextCycleEnd, -config.noticeMonths);

  const maxLegalDeposit = Math.round(config.monthlyRent * 3 * 100) / 100;
  const excessDeposit = Math.max(0, Math.round((config.depositPaid - maxLegalDeposit) * 100) / 100);
  const isOverCap = config.depositPaid > maxLegalDeposit + 0.005;
  const depositMonths = config.monthlyRent > 0 ? Math.round((config.depositPaid / config.monthlyRent) * 10) / 10 : 0;

  const interestEndDate = effectiveExitDate > config.startDate ? effectiveExitDate : config.startDate;
  const interest = calcStatutoryInterest(config.depositPaid, config.startDate, interestEndDate);
  const totalRefundDue = Math.round((config.depositPaid + interest.totalInterest) * 100) / 100;

  return {
    config,
    todayIso: safeToday,
    spec,
    isStatutoryNotice,
    noticeSentDate,
    effectiveExitDate,
    noticeWindowDays,
    daysUntilDeadline,
    noticeStatus,
    nextCycleEnd,
    cycleIndex,
    cycleNoticeDeadline,
    maxLegalDeposit,
    excessDeposit,
    isOverCap,
    depositMonths,
    interestEndDate,
    interest,
    totalRefundDue
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    LEASE_TYPES,
    STATUTORY_RATES,
    ALLOWED_NOTICE_MONTHS,
    parseISODate,
    addMonthsISO,
    diffDaysISO,
    rateForYear,
    normalizeConfig,
    calcStatutoryInterest,
    computeNextCycleEnd,
    computeRentalCheck
  };
}
