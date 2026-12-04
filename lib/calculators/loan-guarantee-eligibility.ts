/**
 * אינדיקציה למסלול בקרן להלוואות בערבות המדינה.
 *
 * הלוגיקה זהה למחשבון בעמוד "הלוואות בערבות המדינה" ב-profitmargin.co.il, שנבדק מול אתר
 * הקרן ב-29.11.2026. המסלול הכללי והעסקים בהקמה אומתו שוב ב-1.12.2026:
 *   https://govextra.gov.il/mof-gloans/general-track/
 *   https://govextra.gov.il/newgloans/constructionbusiness-track/
 * זו אינה החלטת אשראי; את ההתאמה והסכום קובעים הקרן ונותן האשראי.
 */

export const GUARANTEE_FUND_CHECKED = '2026-11-29';
export const MAX_REVENUE = 100_000_000;
export const BASE_CEILING = 500_000;
export const GENERAL_REVENUE_SHARE = 0.08;
export const EXPORTER_REVENUE_SHARE = 0.12;
export const AGRICULTURE_MAX_REVENUE = 25_000_000;
/** מסלול תקומה פתוח להגשה עד תאריך זה, כולל. */
export const TKUMA_LAST_DAY = '2027-06-30';

export type BusinessType = 'general' | 'agriculture';
export type BusinessAge = 'new' | 'under3' | 'over3';
export type LegalStatus = 'licensed' | 'exempt' | 'company' | 'partnership' | 'ngo';
export type LoanPurpose = 'workingCapital' | 'expansion' | 'equipment' | 'newBusiness' | 'energy' | 'industry';

export interface GuaranteeLoanInput {
  businessType: BusinessType;
  businessAge: BusinessAge;
  legalStatus: LegalStatus;
  purpose: LoanPurpose;
  /** מחזור שנתי ללא מע״מ. */
  annualRevenue: number;
  hasInsolvencyOrEnforcement: boolean;
  hasOverdueTaxDebt: boolean;
  hasRestrictedAccount: boolean;
  isExporter: boolean;
  isIndustry: boolean;
  isInTkuma: boolean;
}

export type GuaranteeLoanResult =
  | { eligible: false; reason: string }
  | {
      eligible: true;
      route: string;
      maxAmount: number;
      maxCollateralPct: number;
      terms: string;
      notes: string[];
    };

const STANDARD_TERMS = 'שנה עד 5 שנים; אפשר לבקש גרייס על הריבית עד 6 חודשים';

function startupRoute(note: string): GuaranteeLoanResult {
  return {
    eligible: true,
    route: 'מסלול עסקים בהקמה',
    maxAmount: BASE_CEILING,
    maxCollateralPct: 15,
    terms: STANDARD_TERMS,
    notes: [note],
  };
}

/** `today` בפורמט YYYY-MM-DD, כדי שהערה על מסלול שנסגר לא תוצג. */
export function checkGuaranteeLoan(input: GuaranteeLoanInput, today: string): GuaranteeLoanResult {
  if (input.hasInsolvencyOrEnforcement || input.hasOverdueTaxDebt || input.hasRestrictedAccount) {
    return {
      eligible: false,
      reason:
        'לפי תנאי הסף של הקרן, עסק בהליך חדלות פירעון או הוצאה לפועל, עם חוב מס פתוח, או עם חשבון מוגבל או מעוקל (גם של בעלים) אינו זכאי. אחרי שהבעיה מוסדרת אפשר לבדוק שוב.',
    };
  }
  if (input.legalStatus === 'exempt') {
    return startupRoute(
      'עוסק פטור יכול להגיש רק אם מתוכננת השקעה נרחבת שתהפוך אותו לעוסק מורשה או לחברה בע״מ.',
    );
  }
  if (input.businessAge === 'new' || input.purpose === 'newBusiness') {
    return startupRoute('המסלול מתאים רק אם העסק עונה על הגדרת "עסק בהקמה" של הקרן.');
  }
  const revenue = input.annualRevenue;
  if (revenue > MAX_REVENUE) {
    return { eligible: false, reason: 'הקרן מיועדת לעסקים קטנים ובינוניים, עד מחזור של 100 מיליון ₪.' };
  }

  let route = 'מסלול כללי';
  let maxAmount = Math.max(BASE_CEILING, revenue * GENERAL_REVENUE_SHARE);
  const notes: string[] = [];

  if (['expansion', 'equipment', 'industry'].includes(input.purpose)) {
    notes.push('במימון השקעה, ההלוואה היא עד 80% מסכום ההשקעה, ונדרש מימון עצמי של 20% לפחות.');
  }
  if (input.purpose === 'workingCapital') {
    notes.push('להון חוזר קצר טווח יש גם מסלול ייעודי: שנה עד שנתיים, ביטחונות עד 10%, אותה תקרה.');
  }
  if (input.isExporter) {
    route = 'מסלול יצואנים';
    maxAmount = Math.max(BASE_CEILING, revenue * EXPORTER_REVENUE_SHARE);
    notes.push('המסלול מחייב יצוא של מעל 250 אלף דולר בשנה הקלנדרית שקדמה להגשה.');
  }
  if (input.businessType === 'agriculture' && revenue <= AGRICULTURE_MAX_REVENUE) {
    notes.push(
      'לייצור חקלאי טרי יש מסלול חקלאים: עד 500,000 ₪ לטווח בינוני (ביטחונות עד 5%) או עד 1,000,000 ₪ לטווח ארוך (עד 10%). כל האשראי מהקרן מוגבל ל-50% מהמחזור.',
    );
  }
  if (input.purpose === 'industry' || input.isIndustry) {
    notes.push(
      input.businessAge === 'over3'
        ? 'כדאי לבדוק גם את מסלול ההשקעה בתעשייה, שהסכום בו נגזר מהמחזור ומההשקעה.'
        : 'מסלול ההשקעה בתעשייה מחייב ותק של 3 שנים לפחות.',
    );
  }
  if (input.purpose === 'energy') {
    notes.push(
      input.businessAge === 'over3'
        ? 'כדאי לבדוק את מסלול האנרגיה המקיימת: הנמוך מבין 90% מההשקעה ו-15% מהמחזור, עד 12 שנים.'
        : 'מסלול האנרגיה המקיימת מחייב ותק של 3 שנים לפחות.',
    );
  }
  if (input.legalStatus === 'ngo') {
    notes.push(
      'לעמותות בחינוך, בבריאות וברווחה, עם מחזור עד 15 מיליון ₪, יש מסלול עמותות חברתיות (עד 500,000 ₪), בתנאים נוספים.',
    );
  }
  if (input.isInTkuma && today <= TKUMA_LAST_DAY) {
    notes.push('בחבל תקומה: מסלול תקומה פתוח עד 30.6.2027, עם ביטחונות עד 10% ופטור מעמלת הערבות.');
  }

  return { eligible: true, route, maxAmount, maxCollateralPct: 15, terms: STANDARD_TERMS, notes };
}
