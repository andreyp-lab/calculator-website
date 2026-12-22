/**
 * נתוני מקרו עדכניים - FinCalc
 *
 * ערכים ידניים. ISR טוען מחדש את הקובץ לאחר פריסה אך אינו מושך נתונים מהמקורות.
 *
 * תאריך אימות אחרון לערכים שאומתו: 2026-12-22
 *
 * שגרת עדכון:
 * - מחיר הדלק: בסוף כל חודש משרד האנרגיה מפרסם את המחיר לחודש הבא. מעדכנים gasoline95,
 *   previousGasoline95, effectiveFrom, lastUpdated ו-sourceUrl. הטקסטים בדפים נגזרים מ-effectiveFrom.
 * - ריבית: אחרי כל מועד ב-scheduledDecisions מעדכנים value/boiBaseRate/lastUpdated ומוסיפים שורה
 *   ל-historicalRates. המועד הבא מחושב לבד מהרשימה, ולכן לא מוצג מועד שעבר.
 * - מדד: ב-15 בכל חודש, יחד עם lib/data/cpi-series.ts.
 *
 * מקורות:
 * - בנק ישראל: https://www.boi.org.il/he/economic-roles/markets/interest-rates/
 * - הלשכה המרכזית לסטטיסטיקה: https://www.cbs.gov.il/he/Statistics/
 * - ביטוח לאומי: https://www.btl.gov.il
 * - משרד האנרגיה: https://www.gov.il/he/departments/ministry_of_energy
 */

export const MACRO_DATA = {
  primeRate: {
    value: 4.75,             // % פריים: ריבית בנק ישראל 3.25% + 1.5%
    boiBaseRate: 3.25,
    bankSpread: 1.5,         // % מרווח בנקאי סטנדרטי (פריים = בסיס + 1.5%)
    lastUpdated: '2026-12-22', // סדרת ריבית בנק ישראל היומית: 3.25% מ-3.9.2026 ועד 22.12.2026, ללא שינוי
    source: 'בנק ישראל',
    sourceUrl: 'https://www.boi.org.il/',
    /**
     * מועדי פרסום החלטות הריבית (16:00) לפי הלוח הרשמי של בנק ישראל ל-2027 עד אפריל 2028:
     * https://boi.org.il/bank-of-israel/2027-2028-interest-rate-dates/ (נקרא ב-22.12.2026).
     * הבנק מציין שייתכנו שינויים במועדים.
     */
    scheduledDecisions: [
      '2027-01-04', '2027-02-22', '2027-04-05', '2027-05-24',
      '2027-07-05', '2027-08-18', '2027-09-27', '2027-11-22',
      '2028-01-03', '2028-02-21', '2028-04-03',
    ],
    scheduledDecisionsUrl: 'https://boi.org.il/bank-of-israel/2027-2028-interest-rate-dates/',
    historicalRates: [
      // ערכי סוף חודש מאז אוגוסט 2025, עבור גרף היסטורי
      { month: '2025-08', boiRate: 4.5, primeRate: 6.0 },
      { month: '2025-09', boiRate: 4.5, primeRate: 6.0 },
      { month: '2025-10', boiRate: 4.5, primeRate: 6.0 },
      { month: '2025-11', boiRate: 4.25, primeRate: 5.75 },
      { month: '2025-12', boiRate: 4.25, primeRate: 5.75 },
      { month: '2026-01', boiRate: 4.0, primeRate: 5.5 },
      { month: '2026-02', boiRate: 4.0, primeRate: 5.5 },
      { month: '2026-03', boiRate: 4.0, primeRate: 5.5 },
      { month: '2026-04', boiRate: 4.0, primeRate: 5.5 },
      { month: '2026-05', boiRate: 3.75, primeRate: 5.25 }, // הורדה ראשונה 2026
      { month: '2026-06', boiRate: 3.75, primeRate: 5.25 },
      { month: '2026-07', boiRate: 3.5, primeRate: 5.0 },  // הורדה שנייה 6.7.2026
      { month: '2026-08', boiRate: 3.5, primeRate: 5.0 },
      { month: '2026-09', boiRate: 3.25, primeRate: 4.75 },
      { month: '2026-10', boiRate: 3.25, primeRate: 4.75 },
      { month: '2026-11', boiRate: 3.25, primeRate: 4.75 },
    ],
  },

  inflation: {
    annualRate: 1.4,         // % שינוי שנתי — מדד נובמבר 2026 (105.0, ‎-0.2% חודשי), ה-API של הלמ"ס, נקרא 22.12.2026
    lastUpdated: '2026-12-22',
    indexMonth: '2026-11',
    source: 'הלשכה המרכזית לסטטיסטיקה',
    sourceUrl: 'https://www.cbs.gov.il/he/subjects/Pages/מדד-המחירים-לצרכן.aspx',
  },

  averageWage: {
    monthly: 13_769,         // ₪ שכר ממוצע לפי סעיף 2 לחוק הביטוח הלאומי, 1.1.2026
    lastUpdated: '2026-09-28',
    reportPeriod: '2026, סעיף 2 לחוק הביטוח הלאומי',
    source: 'ביטוח לאומי',
    sourceUrl: 'https://www.btl.gov.il/Mediniyut/GeneralData/Pages/שכר ממוצע.aspx',
  },

  fuelPrices: {
    gasoline95: 7.61,        // ₪/ליטר - מחיר מרבי 95 בשירות עצמי כולל מע"מ, מ-1.12.2026 (הודעת משרד האנרגיה מ-29.11.2026)
    previousGasoline95: 7.85, // ₪/ליטר - המחיר בעדכון הקודם, לפי אותה הודעה
    effectiveFrom: '2026-12-01',
    gasoline98: 7.85,        // ₪/ליטר - הנחת דוגמה בלבד, לא מחיר בפיקוח
    diesel: 6.95,            // ₪/ליטר - הנחת דוגמה בלבד, לא מחיר בפיקוח
    electric: 0.55,          // ₪/kWh - הנחת דוגמה בלבד
    lastUpdated: '2026-12-22',
    source: 'משרד האנרגיה והתשתיות',
    sourceUrl: 'https://www.gov.il/BlobFolder/news/fuel-december-2026/he/fuel-december-2026.pdf',
  },
} as const;

const HEBREW_MONTHS = [
  '', 'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
  'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר',
];

/** Helper: פורמט תאריך עברי, למשל "1 בדצמבר 2026" */
export function formatHebrewDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${parseInt(day)} ב${HEBREW_MONTHS[parseInt(month)]} ${year}`;
}

/** Helper: חודש ושנה בעברית, למשל "דצמבר 2026" */
export function formatHebrewMonthYear(isoDate: string): string {
  const [year, month] = isoDate.split('-');
  return `${HEBREW_MONTHS[parseInt(month)]} ${year}`;
}

/** Helper: תאריך מספרי קצר, למשל "1.12.2026" */
export function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${parseInt(day)}.${parseInt(month)}.${year}`;
}

/** התאריך היום לפי שעון ישראל, בפורמט YYYY-MM-DD (להשוואה מול תאריכי ISO). */
export function todayInIsrael(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** מספר הימים מהיום (שעון ישראל) ועד תאריך ISO; שלילי אם התאריך עבר. */
export function daysUntil(isoDate: string, now: Date = new Date()): number {
  const toUtc = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(isoDate) - toUtc(todayInIsrael(now))) / 86_400_000);
}

/** תווית לימים שנותרו עד מועד אחרון (ל-0 ומעלה). */
export function remainingDaysLabel(days: number): string {
  if (days === 0) return 'היום המועד האחרון';
  if (days === 1) return 'נותר יום אחד';
  if (days === 2) return 'נותרו יומיים';
  return `נותרו ${days} ימים`;
}

/** תווית לאירוע עתידי; מחרוזת ריקה אם התאריך כבר עבר. */
export function upcomingDayLabel(days: number): string {
  if (days < 0) return '';
  if (days === 0) return 'היום';
  if (days === 1) return 'מחר';
  if (days === 2) return 'בעוד יומיים';
  return `בעוד ${days} ימים`;
}

/** מועד פרסום החלטת הריבית הבא מתוך הלוח הרשמי, או null אם כל המועדים ברשימה עברו. */
export function getNextScheduledDecision(now: Date = new Date()): string | null {
  const today = todayInIsrael(now);
  return MACRO_DATA.primeRate.scheduledDecisions.find((date) => date >= today) ?? null;
}

/** ימים עד מועד הפרסום הבא, או null אם אין ברשימה מועד עתידי. */
export function daysUntilNextDecision(now: Date = new Date()): number | null {
  const next = getNextScheduledDecision(now);
  return next ? daysUntil(next, now) : null;
}
