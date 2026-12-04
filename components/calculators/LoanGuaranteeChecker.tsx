'use client';

import { useState } from 'react';
import {
  checkGuaranteeLoan,
  type BusinessAge,
  type BusinessType,
  type LegalStatus,
  type LoanPurpose,
} from '@/lib/calculators/loan-guarantee-eligibility';
import { formatCurrency } from '@/lib/utils/formatters';
import { CheckField, NumberField, ResultRow, SelectField, toNumber } from './EligibilityFields';

const AGES = [['new', 'עסק בהקמה (לפי הגדרת הקרן)'], ['under3', 'עד 3 שנים'], ['over3', '3 שנים ומעלה']] as const;
const STATUSES = [
  ['licensed', 'עוסק מורשה'], ['exempt', 'עוסק פטור'], ['company', 'חברה בע״מ'],
  ['partnership', 'שותפות'], ['ngo', 'עמותה'],
] as const;
const PURPOSES = [
  ['workingCapital', 'הון חוזר'], ['expansion', 'הרחבת עסק קיים'], ['equipment', 'רכישת ציוד'],
  ['newBusiness', 'הקמת עסק חדש'], ['energy', 'אנרגיה מקיימת והתייעלות באנרגיה'], ['industry', 'השקעה בתעשייה'],
] as const;
const TYPES = [['general', 'כל תחום אחר'], ['agriculture', 'ייצור תוצרת חקלאית טרייה']] as const;

const FLAGS = {
  hasInsolvencyOrEnforcement: 'העסק בהליך חדלות פירעון, או שמתנהלים נגדו הליכי הוצאה לפועל',
  hasOverdueTaxDebt: 'יש חוב לרשויות המס שמועד פירעונו הגיע וטרם שולם',
  hasRestrictedAccount: 'חשבון העסק, או של אחד הבעלים, מעוקל, מוגבל או מועמד להגבלה',
  isExporter: 'העסק יצואן (מעל 250 אלף דולר בשנה הקלנדרית הקודמת)',
  isIndustry: 'העסק פועל בתחום התעשייה',
  isInTkuma: 'העסק פועל בחבל תקומה, עובר אליו או מוקם בו',
} as const;
type Flag = keyof typeof FLAGS;

export function LoanGuaranteeChecker() {
  const [businessType, setBusinessType] = useState<BusinessType>('general');
  const [businessAge, setBusinessAge] = useState<BusinessAge | ''>('');
  const [legalStatus, setLegalStatus] = useState<LegalStatus | ''>('');
  const [purpose, setPurpose] = useState<LoanPurpose | ''>('');
  const [revenue, setRevenue] = useState('');
  const [flags, setFlags] = useState<Record<Flag, boolean>>({
    hasInsolvencyOrEnforcement: false, hasOverdueTaxDebt: false, hasRestrictedAccount: false,
    isExporter: false, isIndustry: false, isInTkuma: false,
  });

  const annualRevenue = toNumber(revenue);
  // עסק בהקמה יכול להיות בלי מחזור; בכל מקרה אחר נדרש מחזור כדי לחשב תקרה.
  const revenueReady = businessAge === 'new' || annualRevenue > 0;
  const result =
    businessAge && legalStatus && purpose && revenueReady
      ? checkGuaranteeLoan(
          { businessType, businessAge, legalStatus, purpose, annualRevenue: annualRevenue || 0, ...flags },
          new Date().toISOString().slice(0, 10),
        )
      : null;

  const flagField = (flag: Flag) => (
    <CheckField
      key={flag}
      label={FLAGS[flag]}
      checked={flags[flag]}
      onChange={(checked) => setFlags((current) => ({ ...current, [flag]: checked }))}
    />
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2" dir="rtl">
      <div className="space-y-4 border border-ink/20 bg-paper p-5 md:p-6">
        <h2 className="text-xl font-bold text-ink">פרטי העסק</h2>
        <SelectField label="ותק העסק" value={businessAge} onChange={setBusinessAge} options={AGES} />
        <SelectField label="סטטוס משפטי" value={legalStatus} onChange={setLegalStatus} options={STATUSES} />
        <NumberField label="מחזור מכירות שנתי ללא מע״מ (₪)" value={revenue} onChange={setRevenue} step={10000} />
        <SelectField label="מטרת ההלוואה" value={purpose} onChange={setPurpose} options={PURPOSES} />
        <SelectField label="תחום הפעילות" value={businessType} onChange={setBusinessType} options={TYPES} />
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-bold text-ink">תנאי סף — סמנו אם נכון</legend>
          {(['hasInsolvencyOrEnforcement', 'hasOverdueTaxDebt', 'hasRestrictedAccount'] as const).map(flagField)}
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-bold text-ink">מאפיינים נוספים</legend>
          {(['isExporter', 'isIndustry', 'isInTkuma'] as const).map(flagField)}
        </fieldset>
      </div>

      <div className="self-start border border-ink/20 bg-cream-2 p-5 md:p-6" aria-live="polite">
        <h2 className="mb-3 text-xl font-bold text-ink">תוצאת הבדיקה</h2>
        {!result && <p className="text-sm text-ink/70">בחרו ותק, סטטוס ומטרה והזינו מחזור כדי לראות איזה מסלול כדאי לבדוק.</p>}
        {result && !result.eligible && (
          <div className="border-r-4 border-red-700 bg-paper p-4 text-sm leading-relaxed text-ink">
            <p className="mb-2 font-bold">לפי התשובות, כרגע לא נראה שאפשר להגיש.</p>
            <p>{result.reason}</p>
          </div>
        )}
        {result?.eligible && (
          <>
            <p className="mb-2 text-sm text-ink/70">לפי התשובות, זה המסלול שכדאי לבדוק:</p>
            <dl>
              <ResultRow label="מסלול" value={result.route} />
              <ResultRow label="סכום הלוואה מרבי" value={`עד ${formatCurrency(result.maxAmount)}`} />
              <ResultRow label="ביטחונות" value={`עד ${result.maxCollateralPct}% מסכום ההלוואה`} />
              <ResultRow label="תקופת החזר" value={result.terms} />
            </dl>
            {result.notes.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pr-5 text-sm leading-relaxed text-ink">
                {result.notes.map((note) => <li key={note}>{note}</li>)}
              </ul>
            )}
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed text-ink/70">
          זו אינדיקציה בלבד ולא אישור זכאות. את ההתאמה, הסכום והתנאים קובעים הקרן ונותן האשראי. התשובות לא נשמרות ולא נשלחות.
        </p>
      </div>
    </div>
  );
}
