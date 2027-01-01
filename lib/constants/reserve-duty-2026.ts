/**
 * תגמולי מילואים — הביטוח הלאומי. נתונים ידניים ממקור רשמי בלבד.
 *
 * מקור: "סכום התגמול", https://www.btl.gov.il/benefits/Reserve_Service/Pages/שיעורי הקצבה.aspx
 *   (נקרא ב-1.1.2027 פעמיים: בדפדפן ובקריאה נפרדת). כל הסכומים "החל ב-01.01.2026".
 * סכומי 2027 טרם פורסמו ב-1.1.2027: במחשבון הביטוח הלאומי נכתב
 *   "הסכומים מעודכנים לשנת 2026 ויעודכנו בימים הקרובים לשנת 2027".
 */
export const RESERVE_DUTY_2026 = {
  /** מינימום התגמול: 95% מהסכום הבסיסי */
  minPerDay: 328.76,
  minPerMonth: 9_863,
  /** מקסימום התגמול: 5 פעמים הסכום הבסיסי */
  maxPerDay: 1_730.33,
  maxPerMonth: 51_910,
  /** התגמול כולל את השכר היומי ותוספת של 40% לפי שארית החלוקה של ימי השירות ב-7 */
  supplementPct: 40,
  /** מחלק השכר ברוטו של שלושת החודשים שקדמו לשירות */
  incomeDivisorDays: 90,
  validFrom: '2026-01-01',
  verifiedAt: '2027-01-01',
  sourceUrl:
    'https://www.btl.gov.il/benefits/Reserve_Service/Pages/%d7%a9%d7%99%d7%a2%d7%95%d7%a8%d7%99%20%d7%94%d7%a7%d7%a6%d7%91%d7%94.aspx',
} as const;

/**
 * ימי התוספת לפי שארית החלוקה של ימי השירות ב-7, כלשון הביטוח הלאומי:
 * שארית 0 – אין תוספת; 1 – 0.4; 2 – 0.8; 3 – 1.2; 4 – 1.6; 5 – 2 ימים; 6 – יום אחד.
 */
export const RESERVE_SUPPLEMENT_DAYS_BY_REMAINDER: readonly number[] = [0, 0.4, 0.8, 1.2, 1.6, 2, 1];

/** ימי התוספת לתקופת שירות של מספר ימים נתון. */
export function reserveSupplementDays(serviceDays: number): number {
  if (!Number.isInteger(serviceDays) || serviceDays < 0) return 0;
  return RESERVE_SUPPLEMENT_DAYS_BY_REMAINDER[serviceDays % 7];
}

/** מספר הימים לחישוב התגמול: ימי השירות בפועל ועוד ימי התוספת. */
export function reservePaidDays(serviceDays: number): number {
  return Math.round((serviceDays + reserveSupplementDays(serviceDays)) * 10) / 10;
}

/** התגמול ליום: הכנסה ברוטו בשלושת החודשים שקדמו לשירות חלקי 90, בין המינימום למקסימום. */
export function reserveDailyCompensation(grossThreeMonths: number): number {
  const raw = grossThreeMonths / RESERVE_DUTY_2026.incomeDivisorDays;
  const clamped = Math.min(Math.max(raw, RESERVE_DUTY_2026.minPerDay), RESERVE_DUTY_2026.maxPerDay);
  return Math.round(clamped * 100) / 100;
}
