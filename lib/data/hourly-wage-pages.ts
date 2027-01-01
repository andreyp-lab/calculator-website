/**
 * דפי SEO פרוגרמטיים: "X שקל לשעה כמה זה בחודש" — /salary/hourly/[rate]
 *
 * אחות של lib/data/salary-pages.ts. אין כאן מספר מס, שיעור או תקרה מוקלדים ידנית (YMYL):
 *   • שעות חודשיות למשרה מלאה — MONTHLY_HOURS_5_DAY_WEEK (lib/calculators/overtime-pay.ts),
 *     אותו מחלק שבו מנוע השכר של עמודי /salary משתמש (182).
 *   • נטו, מס הכנסה, ביטוח לאומי ופנסיה — getSalaryPageData / calcSalary (lib/data/salary-pages.ts),
 *     כלומר אותם תרחישים בדיוק כמו בעמודי "שכר X ברוטו כמה נטו".
 *   • שכר מינימום — MINIMUM_WAGE_2026 (lib/constants/tax-2026.ts) דרך checkMinimumWage.
 *   • שעות נוספות — OVERTIME_RATES (lib/calculators/overtime-pay.ts).
 * המספרים היחידים שנבחרו כאן הם אילו תעריפים מקבלים עמוד ואילו היקפי משרה מוצגים.
 */

import { MINIMUM_WAGE_2026 } from '@/lib/constants/tax-2026';
import { MONTHLY_HOURS_5_DAY_WEEK, OVERTIME_RATES } from '@/lib/calculators/overtime-pay';
import { checkMinimumWage } from '@/lib/calculators/labor-rights';
import type { TaxYear } from '@/lib/calculators/salary-net-gross';
import { SALARY_PAGE_AMOUNTS, getSalaryPageData, type SalaryPageData } from '@/lib/data/salary-pages';

// ============================================================
// קבועי התבנית
// ============================================================

/** שעות בחודש למשרה מלאה — המחלק שכבר מוגדר באתר (182). */
export const HOURLY_FULL_TIME_MONTHLY_HOURS = MONTHLY_HOURS_5_DAY_WEEK;

/**
 * שנת הערכים שלפיה מחושבים המס והביטוח הלאומי. הטיפוס נגזר ממנוע השכר:
 * כשהמנוע יעבור לשנה אחרת, השורה הזאת תיכשל בבדיקת הטיפוסים ולא תישאר תווית ישנה.
 */
export const HOURLY_PAGES_TAX_YEAR: TaxYear = '2026';

/** תאריך העדכון של העמודים (מוצג בעמוד ומשמש במפת האתר). */
export const HOURLY_PAGES_UPDATED = '2027-01-01';

/** היקפי המשרה שמוצגים בטבלה — חלק מ-HOURLY_FULL_TIME_MONTHLY_HOURS. */
export const HOURLY_SCOPES = [
  { share: 1, label: 'משרה מלאה' },
  { share: 0.75, label: '75% משרה' },
  { share: 0.5, label: 'חצי משרה' },
] as const;

// ============================================================
// רשימת התעריפים — מקור אמת יחיד (משמש גם את ה-sitemap ואת עמוד הרכזת)
// ============================================================

const STEP = 5;
const LAST_STEPPED_RATE = 100;
const HIGHER_RATES = [110, 120, 130, 150, 200] as const;

/** הכפולה הראשונה של 5 שמעל שכר המינימום לשעה — מחושבת מהקבוע, לא מוקלדת. */
export const FIRST_HOURLY_PAGE_RATE = (Math.floor(MINIMUM_WAGE_2026.hourly182 / STEP) + 1) * STEP;

export const HOURLY_PAGE_RATES: number[] = [
  ...Array.from(
    { length: Math.max(0, (LAST_STEPPED_RATE - FIRST_HOURLY_PAGE_RATE) / STEP + 1) },
    (_, i) => FIRST_HOURLY_PAGE_RATE + i * STEP,
  ),
  ...HIGHER_RATES.filter((rate) => rate > Math.max(LAST_STEPPED_RATE, FIRST_HOURLY_PAGE_RATE)),
];

export function isHourlyPageRate(rate: number): boolean {
  return HOURLY_PAGE_RATES.includes(rate);
}

/** תעריפים סמוכים ברשימה (עד 2 מכל צד). */
export function getNearbyRates(rate: number): number[] {
  const idx = HOURLY_PAGE_RATES.indexOf(rate);
  if (idx === -1) return [];
  return HOURLY_PAGE_RATES.slice(Math.max(0, idx - 2), idx + 3).filter((r) => r !== rate);
}

// ============================================================
// חישובים
// ============================================================

/** ברוטו חודשי: תעריף × שעות. share = חלק המשרה (1 = משרה מלאה). */
export function monthlyGrossForRate(rate: number, share: number = 1): number {
  return rate * HOURLY_FULL_TIME_MONTHLY_HOURS * share;
}

export interface HourlyScopeRow {
  share: number;
  label: string;
  hours: number;
  monthlyGross: number;
}

export function getScopeRows(rate: number): HourlyScopeRow[] {
  return HOURLY_SCOPES.map((scope) => ({
    share: scope.share,
    label: scope.label,
    hours: HOURLY_FULL_TIME_MONTHLY_HOURS * scope.share,
    monthlyGross: monthlyGrossForRate(rate, scope.share),
  }));
}

/** הסכום הקרוב ביותר ברשימת עמודי /salary (בשוויון — הנמוך). null רק אם הרשימה ריקה. */
export function nearestSalaryPageAmount(monthlyGross: number): number | null {
  let best: number | null = null;
  for (const amount of SALARY_PAGE_AMOUNTS) {
    if (best === null || Math.abs(amount - monthlyGross) < Math.abs(best - monthlyGross)) best = amount;
  }
  return best;
}

export interface MinimumWageComparison {
  /** שכר המינימום לשעה לפי המחלק של משרה מלאה (מהקבוע) */
  hourlyMinimum: number;
  /** שכר המינימום החודשי למשרה מלאה (מהקבוע) */
  monthlyMinimum: number;
  /** מתי הערכים נכנסו לתוקף, YYYY-MM-DD (מהקבוע) */
  effectiveFrom: string;
  meets: boolean;
  /** התעריף פחות שכר המינימום לשעה, ₪ */
  hourlyDifference: number;
  /** התעריף חלקי שכר המינימום לשעה */
  ratio: number;
  /** ברוטו חודשי במשרה מלאה פחות שכר המינימום החודשי, ₪ */
  monthlyDifference: number;
}

export function compareWithMinimumWage(rate: number): MinimumWageComparison {
  const check = checkMinimumWage({
    amount: rate,
    basis: 'hourly',
    monthlyHours: HOURLY_FULL_TIME_MONTHLY_HOURS,
  });
  // checkMinimumWage מחזיר null רק לקלט לא תקין; לתעריפים שברשימה זה לא קורה.
  const hourlyMinimum = check?.minimum ?? MINIMUM_WAGE_2026.hourly182;
  return {
    hourlyMinimum,
    monthlyMinimum: MINIMUM_WAGE_2026.monthly,
    effectiveFrom: MINIMUM_WAGE_2026.effectiveFrom,
    meets: check?.meets ?? rate >= hourlyMinimum,
    hourlyDifference: check?.difference ?? Math.round((rate - hourlyMinimum) * 100) / 100,
    ratio: rate / hourlyMinimum,
    monthlyDifference: Math.round((monthlyGrossForRate(rate) - MINIMUM_WAGE_2026.monthly) * 100) / 100,
  };
}

export interface OvertimeHourValues {
  /** שיעור שתי השעות הנוספות הראשונות ביום (למשל 1.25) */
  firstTwoHoursRate: number;
  /** שיעור כל שעה נוספת אחריהן (למשל 1.5) */
  afterTwoHoursRate: number;
  /** שווי שעה נוספת אחת בשיעור הראשון, ₪ */
  firstTwoHoursPay: number;
  /** שווי שעה נוספת אחת בשיעור השני, ₪ */
  afterTwoHoursPay: number;
}

/** שווי שעה נוספת לפי שיעורי המינימום שבמנוע השעות הנוספות. */
export function overtimeHourValues(rate: number): OvertimeHourValues {
  return {
    firstTwoHoursRate: OVERTIME_RATES.firstTwoHours,
    afterTwoHoursRate: OVERTIME_RATES.afterTwoHours,
    firstTwoHoursPay: rate * OVERTIME_RATES.firstTwoHours,
    afterTwoHoursPay: rate * OVERTIME_RATES.afterTwoHours,
  };
}

// ============================================================
// נתוני עמוד מרוכזים
// ============================================================

export interface HourlyPageData {
  rate: number;
  fullTimeHours: number;
  /** ברוטו חודשי במשרה מלאה */
  monthlyGross: number;
  /** ברוטו שנתי: 12 חודשים של משרה מלאה */
  annualGross: number;
  scopes: HourlyScopeRow[];
  /**
   * תוצאות מנוע השכר לברוטו החודשי של משרה מלאה — אותו מבנה ואותם תרחישים
   * כמו בעמודי /salary/[amount] (2.25 נ"ז עם ובלי פנסיה 6%, ווריאציות נקודות זיכוי).
   */
  salary: SalaryPageData;
  /** נטו חלקי שעות המשרה המלאה */
  netPerHour: { noPension: number; withPension: number };
  minimumWage: MinimumWageComparison;
  overtime: OvertimeHourValues;
  nearestSalaryAmount: number | null;
  nearbyRates: number[];
}

export function getHourlyPageData(rate: number): HourlyPageData {
  const monthlyGross = monthlyGrossForRate(rate);
  const salary = getSalaryPageData(monthlyGross);
  return {
    rate,
    fullTimeHours: HOURLY_FULL_TIME_MONTHLY_HOURS,
    monthlyGross,
    annualGross: monthlyGross * 12,
    scopes: getScopeRows(rate),
    salary,
    netPerHour: {
      noPension: salary.noPension.netSalary / HOURLY_FULL_TIME_MONTHLY_HOURS,
      withPension: salary.withPension.netSalary / HOURLY_FULL_TIME_MONTHLY_HOURS,
    },
    minimumWage: compareWithMinimumWage(rate),
    overtime: overtimeHourValues(rate),
    nearestSalaryAmount: nearestSalaryPageAmount(monthlyGross),
    nearbyRates: getNearbyRates(rate),
  };
}
