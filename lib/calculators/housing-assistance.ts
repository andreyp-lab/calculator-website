/**
 * ניקוד וסכום הלוואת הזכאות של משרד הבינוי והשיכון לוותיקים חסרי דירה.
 * נבדק מול אתר gov.il ב-1.12.2026:
 *  - זוגות ומשפחות (עודכן 30.03.2026): https://www.gov.il/he/pages/old_and_new_family_mortgage
 *  - יחידים:                          https://www.gov.il/he/pages/mortgage_help_individuals
 *  - שירות צבאי ולאומי (06.05.2024):   https://www.gov.il/he/pages/mortgage_security_service
 *  - נכות:                            https://www.gov.il/he/pages/handicapped_mortgage
 * לא נתמכים: עולים (טבלאות נפרדות), הורים יחידים, תוספת מילואים ותוספות לפי יישוב.
 */

export const HOUSING_RULES_CHECKED = '2026-12-01';
export const MIN_POINTS_FOR_LOAN = 599;
export const SINGLE_MAX_POINTS = 1690;
export const DISABILITY_BONUS_POINTS = 200;
export const PRIORITY_A_MIN_POINTS = 1500;
export const SERVICE_CAP_PCT = { couple: 65, single: 46 } as const;

/** סכום הלוואה בסיסי ותוספת לכל חודש שירות מלא, לפי קבוצת ניקוד (₪). */
export const LOAN_BANDS = [
  { min: 599, max: 999, base: 54_240, perServiceMonth: 542 },
  { min: 1000, max: 1399, base: 62_400, perServiceMonth: 624 },
  { min: 1400, max: 1499, base: 74_350, perServiceMonth: 743 },
  { min: 1500, max: 1599, base: 85_250, perServiceMonth: 852 },
  { min: 1600, max: 1699, base: 96_190, perServiceMonth: 962 },
  { min: 1700, max: 1799, base: 107_090, perServiceMonth: 1_071 },
  { min: 1800, max: 1899, base: 117_985, perServiceMonth: 1_180 },
  { min: 1900, max: 1999, base: 128_930, perServiceMonth: 1_290 },
  { min: 2000, max: 2099, base: 139_825, perServiceMonth: 1_399 },
  { min: 2100, max: 2199, base: 150_720, perServiceMonth: 1_507 },
  { min: 2200, max: Number.POSITIVE_INFINITY, base: 161_665, perServiceMonth: 1_617 },
] as const;

const CHILD_POINTS = [0, 350, 500, 650, 800, 900, 1000];
const SIBLING_POINTS = [0, 50, 100, 150, 400, 600, 650];

export function marriageYearsPoints(years: number): number {
  if (years <= 0) return 30;
  return years <= 5 ? 200 + years * 50 : 450 + (years - 5) * 50;
}

export function childrenPoints(children: number): number {
  return children <= 6 ? CHILD_POINTS[children] : CHILD_POINTS[6] + (children - 6) * 100;
}

/** הניקוד מחושב בנפרד לאחים ולאחיות של כל אחד מהמבקשים. */
export function siblingPoints(siblings: number): number {
  return siblings <= 6 ? SIBLING_POINTS[siblings] : SIBLING_POINTS[6] + (siblings - 6) * 50;
}

export function singleAgePoints(age: number): number {
  if (age <= 30) return 30;
  if (age <= 45) return 250 + (age - 31) * 50;
  return age === 46 ? 1200 : age === 47 ? 1250 : 1300;
}

/** נכות א׳: 75% ומעלה. נכות ב׳: ריתוק לכיסא גלגלים. both: שני בני הזוג עם 75%. */
export type DisabilityLevel = 'none' | 'gradeA' | 'gradeB' | 'both';

export type HousingInput =
  | {
      kind: 'couple';
      fullMarriageYears: number;
      children: number;
      siblingsA: number;
      siblingsB: number;
      serviceMonthsA: number;
      serviceMonthsB: number;
      disability: DisabilityLevel;
      priorityAreaA: boolean;
    }
  | {
      kind: 'single';
      age: number;
      siblings: number;
      serviceMonths: number;
      disability: Exclude<DisabilityLevel, 'both'>;
    };

export interface HousingResult {
  breakdown: { label: string; points: number }[];
  points: number;
  baseLoan: number;
  serviceAddition: number;
  serviceCapped: boolean;
  totalLoan: number;
  notes: string[];
  /** סיבה לכך שאין זכאות לפי גיל, כשרלוונטי. */
  blocker: string | null;
}

function isCount(value: number, max: number) {
  return Number.isInteger(value) && value >= 0 && value <= max;
}

export function isValidHousingInput(input: HousingInput): boolean {
  if (input.kind === 'couple') {
    return (
      isCount(input.fullMarriageYears, 70) &&
      isCount(input.children, 25) &&
      isCount(input.siblingsA, 30) &&
      isCount(input.siblingsB, 30) &&
      isCount(input.serviceMonthsA, 120) &&
      isCount(input.serviceMonthsB, 120)
    );
  }
  return (
    Number.isInteger(input.age) && input.age >= 18 && input.age <= 120 &&
    isCount(input.siblings, 30) && isCount(input.serviceMonths, 120)
  );
}

export function calculateHousingAssistance(input: HousingInput): HousingResult | null {
  if (!isValidHousingInput(input)) return null;

  const breakdown =
    input.kind === 'couple'
      ? [
          { label: 'שנות נישואין', points: marriageYearsPoints(input.fullMarriageYears) },
          { label: 'ילדים', points: childrenPoints(input.children) },
          { label: 'אחים ואחיות — בן/בת זוג א׳', points: siblingPoints(input.siblingsA) },
          { label: 'אחים ואחיות — בן/בת זוג ב׳', points: siblingPoints(input.siblingsB) },
        ]
      : [
          { label: 'גיל', points: singleAgePoints(input.age) },
          { label: 'אחים ואחיות', points: siblingPoints(input.siblings) },
        ];

  const personal = breakdown.reduce((sum, line) => sum + line.points, 0);
  const notes: string[] = [];
  const disabled = input.disability !== 'none';
  let points = personal;

  if (disabled) {
    points += DISABILITY_BONUS_POINTS;
    breakdown.push({ label: 'תוספת נכות', points: DISABILITY_BONUS_POINTS });
  }

  if (input.kind === 'couple') {
    if (disabled) {
      const floor = input.disability === 'gradeA' ? 1600 : 2200;
      if (points < floor) {
        points = floor;
        notes.push(`לנכים יש סף ניקוד מינימלי: ${floor.toLocaleString('he-IL')} נקודות.`);
      }
    }
    if (input.priorityAreaA && points < PRIORITY_A_MIN_POINTS) {
      points = PRIORITY_A_MIN_POINTS;
      notes.push('ברכישה באזור עדיפות לאומית א׳ הסיוע ניתן לפי 1,500 נקודות לפחות.');
    }
  } else if (input.disability === 'gradeB') {
    points = 2000;
    notes.push('ליחידים המרותקים לכיסא גלגלים נקבעות 2,000 נקודות.');
  } else if (input.disability === 'gradeA') {
    points = Math.min(1890, Math.max(1500, points));
    notes.push('ליחידים עם נכות של 75% ומעלה הניקוד נע בין 1,500 ל-1,890.');
  } else if (points > SINGLE_MAX_POINTS) {
    points = SINGLE_MAX_POINTS;
    notes.push('הניקוד המרבי ליחידים הוא 1,690 נקודות.');
  }

  let blocker: string | null = null;
  if (input.kind === 'single') {
    if (input.age < 21) {
      blocker = 'הסיוע ליחידים ניתן מגיל 21.';
    } else if (input.age < 30 && !disabled) {
      if (input.serviceMonths === 0) {
        blocker = 'מתחת לגיל 30, הסיוע ליחידים ניתן למי ששירתו בצה״ל או בשירות לאומי, ובאזורי עדיפות לאומית בלבד.';
      } else {
        notes.push('בגיל 21 עד 29 הסיוע ניתן רק לדירה באזורי עדיפות לאומית א׳ ו-ב׳.');
      }
    }
  }

  const band = blocker ? undefined : LOAN_BANDS.find((item) => points >= item.min && points <= item.max);
  const baseLoan = band?.base ?? 0;
  const months =
    input.kind === 'couple' ? input.serviceMonthsA + input.serviceMonthsB : input.serviceMonths;
  const uncappedService = band ? months * band.perServiceMonth : 0;
  const cap = Math.round(baseLoan * (SERVICE_CAP_PCT[input.kind] / 100));
  const serviceAddition = Math.min(uncappedService, cap);

  return {
    breakdown,
    points,
    baseLoan,
    serviceAddition,
    serviceCapped: uncappedService > cap,
    totalLoan: baseLoan + serviceAddition,
    notes,
    blocker,
  };
}
