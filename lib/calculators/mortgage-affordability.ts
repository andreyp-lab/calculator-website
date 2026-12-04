/**
 * כמה משכנתא אפשר לבקש, לפי מגבלות הוראה 329 של בנק ישראל (גרסה מ-30.06.2026):
 * שיעור מימון לפי סוג הדירה, יחס החזר מהכנסה פנויה עד 50%, ותקופה עד 30 שנה.
 * https://www.boi.org.il/18044?culture=he
 * עמידה במגבלות אינה אישור; הבנק בודק הכנסה, אשראי, שמאות ומדיניות פנימית.
 */
import { calculateMortgage, LTV_LIMITS_2026, type BuyerType } from './mortgage';

export const MAX_REPAYMENT_RATIO = 50;
/** מעל יחס זה ההוראה מחייבת את הבנק להקצות להלוואה משקל סיכון של 100%. */
export const HIGH_RISK_REPAYMENT_RATIO = 40;
export const MAX_TERM_YEARS = 30;

export interface AffordabilityInput {
  buyerType: BuyerType;
  /** הכנסה חודשית נטו של משק הבית. */
  monthlyNetIncome: number;
  /** החזרים קבועים קיימים, למשל הלוואות שנותרו להן יותר מ-18 חודשים. */
  monthlyFixedDebts: number;
  /** הון עצמי לדירה עצמה, אחרי הפרשת מס ועלויות עסקה. */
  equity: number;
  /** יחס ההחזר שבו רוצים לעמוד, באחוזים. */
  repaymentRatio: number;
  annualRate: number;
  termYears: number;
  /** מחיר הדירה הנבדקת; 0 כשעדיין אין דירה מסוימת. */
  propertyPrice: number;
}

export interface AffordabilityResult {
  disposableIncome: number;
  maxMonthlyPayment: number;
  loanByIncome: number;
  maxLtvPct: number;
  maxLoan: number;
  maxPrice: number;
  maxLoanPayment: number;
  limitedBy: 'income' | 'equity';
  property: null | {
    loanNeeded: number;
    loanCap: number;
    feasible: boolean;
    requiredEquity: number;
    equityShortfall: number;
    /** החזר ויחס החזר על ההלוואה הדרושה, גם כשהיא חורגת מהתקרה. */
    payment: number;
    ratioPct: number | null;
    ltvPct: number;
  };
}

export function isValidAffordabilityInput(input: AffordabilityInput): boolean {
  const nonNegative = [input.monthlyNetIncome, input.monthlyFixedDebts, input.equity, input.annualRate, input.propertyPrice];
  return (
    nonNegative.every((value) => Number.isFinite(value) && value >= 0) &&
    input.monthlyNetIncome > 0 &&
    Number.isFinite(input.repaymentRatio) &&
    input.repaymentRatio > 0 &&
    input.repaymentRatio <= MAX_REPAYMENT_RATIO &&
    Number.isInteger(input.termYears) &&
    input.termYears >= 1 &&
    input.termYears <= MAX_TERM_YEARS
  );
}

export function calculateAffordability(input: AffordabilityInput): AffordabilityResult | null {
  if (!isValidAffordabilityInput(input)) return null;

  const payment = (loan: number) =>
    calculateMortgage({ loanAmount: loan, interestRate: input.annualRate, termYears: input.termYears, method: 'shpitzer' })
      .monthlyPayment;

  const disposableIncome = Math.max(0, input.monthlyNetIncome - input.monthlyFixedDebts);
  const maxMonthlyPayment = disposableIncome * (input.repaymentRatio / 100);
  // ההחזר בשפיצר ליניארי בסכום ההלוואה, ולכן הסכום לפי הכנסה נגזר ביחס ישר.
  const referenceLoan = 1_000_000;
  const loanByIncome = (maxMonthlyPayment / payment(referenceLoan)) * referenceLoan;

  const maxLtvPct = LTV_LIMITS_2026[input.buyerType].maxPercentage;
  const ltv = maxLtvPct / 100;
  const priceByEquity = input.equity / (1 - ltv);
  const priceByIncome = input.equity + loanByIncome;
  const maxPrice = Math.min(priceByEquity, priceByIncome);
  const maxLoan = Math.max(0, maxPrice - input.equity);

  let property: AffordabilityResult['property'] = null;
  if (input.propertyPrice > 0) {
    const loanNeeded = Math.max(0, input.propertyPrice - input.equity);
    const loanCap = Math.min(input.propertyPrice * ltv, loanByIncome);
    const requiredEquity = input.propertyPrice - loanCap;
    const neededPayment = loanNeeded > 0 ? payment(loanNeeded) : 0;
    property = {
      loanNeeded,
      loanCap,
      feasible: loanNeeded <= loanCap + 0.5,
      requiredEquity,
      equityShortfall: Math.max(0, requiredEquity - input.equity),
      payment: neededPayment,
      ratioPct: disposableIncome > 0 ? (neededPayment / disposableIncome) * 100 : null,
      ltvPct: (loanNeeded / input.propertyPrice) * 100,
    };
  }

  return {
    disposableIncome,
    maxMonthlyPayment,
    loanByIncome,
    maxLtvPct,
    maxLoan,
    maxPrice,
    maxLoanPayment: maxLoan > 0 ? payment(maxLoan) : 0,
    limitedBy: priceByEquity <= priceByIncome ? 'equity' : 'income',
    property,
  };
}
