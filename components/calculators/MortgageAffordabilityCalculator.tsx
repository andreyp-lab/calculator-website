'use client';

import { useState } from 'react';
import {
  calculateAffordability,
  HIGH_RISK_REPAYMENT_RATIO,
  MAX_REPAYMENT_RATIO,
  MAX_TERM_YEARS,
} from '@/lib/calculators/mortgage-affordability';
import { LTV_LIMITS_2026, type BuyerType } from '@/lib/calculators/mortgage';
import { formatCurrency } from '@/lib/utils/formatters';
import { NumberField, ResultRow, SelectField, toNumber } from './EligibilityFields';

const BUYERS = (Object.keys(LTV_LIMITS_2026) as BuyerType[]).map(
  (key) => [key, LTV_LIMITS_2026[key].description] as const,
);

export function MortgageAffordabilityCalculator() {
  const [buyerType, setBuyerType] = useState<BuyerType>('first-home');
  const [income, setIncome] = useState('20000');
  const [debts, setDebts] = useState('0');
  const [equity, setEquity] = useState('500000');
  const [ratio, setRatio] = useState('35');
  const [rate, setRate] = useState('5');
  const [years, setYears] = useState('25');
  const [price, setPrice] = useState('');

  const result = calculateAffordability({
    buyerType,
    monthlyNetIncome: toNumber(income),
    monthlyFixedDebts: toNumber(debts),
    equity: toNumber(equity),
    repaymentRatio: toNumber(ratio),
    annualRate: toNumber(rate),
    termYears: toNumber(years),
    propertyPrice: price.trim() === '' ? 0 : Number(price),
  });
  const property = result?.property;

  return (
    <div className="grid gap-6 lg:grid-cols-2" dir="rtl">
      <div className="space-y-4 border border-ink/20 bg-paper p-5 md:p-6">
        <h2 className="text-xl font-bold text-ink">הנתונים שלכם</h2>
        <SelectField label="סוג הדירה" value={buyerType} onChange={setBuyerType} options={BUYERS} />
        <NumberField label="הכנסה חודשית נטו של משק הבית (₪)" value={income} onChange={setIncome} step={500} />
        <NumberField label="החזרי הלוואות קיימות בחודש (₪)" value={debts} onChange={setDebts} step={100}
          hint="התחייבויות קבועות, למשל הלוואות שנותרו להן יותר מ-18 חודשים." />
        <NumberField label="הון עצמי לדירה (₪)" value={equity} onChange={setEquity} step={10000}
          hint="הסכום שנשאר לדירה עצמה, אחרי הפרשה למס רכישה, שכר טרחה ושאר עלויות העסקה." />
        <NumberField label="יחס החזר מההכנסה (%)" value={ratio} onChange={setRatio} min={1}
          hint={`לבחירתכם. מעל ${MAX_REPAYMENT_RATIO}% הבנק אינו רשאי לאשר; בדקו מה מתאים לתקציב שלכם.`} />
        <NumberField label="ריבית שנתית משוערת (%)" value={rate} onChange={setRate} step={0.1}
          hint="ערך להמחשה בלבד. עדכנו לפי ההצעה או האישור העקרוני." />
        <NumberField label="תקופה בשנים" value={years} onChange={setYears} min={1} />
        <NumberField label="מחיר דירה מסוימת (₪, לא חובה)" value={price} onChange={setPrice} step={10000} />
      </div>

      <div className="self-start border border-ink/20 bg-cream-2 p-5 md:p-6" aria-live="polite">
        <h2 className="mb-3 text-xl font-bold text-ink">אומדן יכולת המימון</h2>
        {!result ? (
          <p className="text-sm text-red-700" role="alert">
            הזינו הכנסה חיובית, יחס החזר של עד {MAX_REPAYMENT_RATIO}% ותקופה שלמה של עד {MAX_TERM_YEARS} שנים.
          </p>
        ) : (
          <>
            <p className="text-sm text-ink/70">משכנתא מרבית לפי הנתונים</p>
            <p className="mb-3 text-3xl font-bold text-ink">{formatCurrency(Math.floor(result.maxLoan))}</p>
            <dl>
              <ResultRow label="מחיר דירה מרבי" value={formatCurrency(Math.floor(result.maxPrice))} />
              <ResultRow label="החזר חודשי על המשכנתא המרבית" value={formatCurrency(result.maxLoanPayment)} />
              <ResultRow label="תקרת החזר לפי היחס שבחרתם" value={formatCurrency(result.maxMonthlyPayment)} />
              <ResultRow label="תקרת מימון לסוג הדירה" value={`${result.maxLtvPct}%`} />
            </dl>
            <p className="mt-3 text-sm font-medium text-ink">
              {result.limitedBy === 'equity'
                ? 'מה שמגביל אתכם הוא ההון העצמי: תקרת שיעור המימון.'
                : 'מה שמגביל אתכם הוא ההכנסה: ההחזר החודשי.'}
            </p>

            {property && (
              <div className={`mt-4 border-r-4 bg-paper p-4 text-sm leading-relaxed text-ink ${property.feasible ? 'border-emerald-800' : 'border-red-700'}`}>
                <p className="mb-2 font-bold">
                  {property.feasible
                    ? 'לפי הנתונים, הדירה בתוך שתי המגבלות.'
                    : `לפי הנתונים, חסרים ${formatCurrency(Math.ceil(property.equityShortfall))} בהון העצמי.`}
                </p>
                <p>
                  המשכנתא הדרושה: {formatCurrency(property.loanNeeded)} ({property.ltvPct.toFixed(1)}% מימון).
                  החזר חודשי: {formatCurrency(property.payment)}
                  {property.ratioPct !== null && ` (${property.ratioPct.toFixed(1)}% מההכנסה הפנויה)`}.
                  הון עצמי נדרש: {formatCurrency(Math.ceil(property.requiredEquity))}.
                </p>
              </div>
            )}

            {toNumber(ratio) > HIGH_RISK_REPAYMENT_RATIO && (
              <p className="mt-4 border-r-4 border-amber-500 bg-amber-50 p-3 text-sm leading-relaxed text-ink">
                מעל {HIGH_RISK_REPAYMENT_RATIO}% הבנק נדרש להקצות להלוואה משקל סיכון של 100%, ולכן ייתכן שיציע תנאים אחרים או יסרב.
              </p>
            )}
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed text-ink/70">
          זה אומדן ולא אישור עקרוני. הבנק בודק גם אשראי, יציבות הכנסה, שמאות ומדיניות פנימית, והחישוב מניח ריבית קבועה ללא הצמדה. הנתונים לא נשמרים ולא נשלחים.
        </p>
      </div>
    </div>
  );
}
