'use client';

import { useState } from 'react';
import {
  calculateHousingAssistance,
  MIN_POINTS_FOR_LOAN,
  SERVICE_CAP_PCT,
  type DisabilityLevel,
} from '@/lib/calculators/housing-assistance';
import { formatCurrency } from '@/lib/utils/formatters';
import { CheckField, NumberField, ResultRow, SelectField, toNumber } from './EligibilityFields';

const KINDS = [['couple', 'זוג (נשואים, ידועים בציבור או רשומים לנישואין)'], ['single', 'יחיד/ה ללא ילדים']] as const;
const COUPLE_DISABILITY = [
  ['none', 'אין'], ['gradeA', 'נכות של 75% ומעלה או עיוורון'], ['gradeB', 'ריתוק קבוע לכיסא גלגלים'],
  ['both', 'שני בני הזוג עם נכות של 75% ומעלה'],
] as const;
const SINGLE_DISABILITY = COUPLE_DISABILITY.slice(0, 3) as readonly (readonly [Exclude<DisabilityLevel, 'both'>, string])[];
const SERVICE_HINT = 'חודשים מלאים של שירות חובה או שירות לאומי. בשירות אזרחי נספרים עד 12 חודשים. בלי מילואים.';

export function HousingAssistanceCalculator() {
  const [kind, setKind] = useState<'couple' | 'single'>('couple');
  const [marriage, setMarriage] = useState('3');
  const [children, setChildren] = useState('1');
  const [siblingsA, setSiblingsA] = useState('2');
  const [siblingsB, setSiblingsB] = useState('2');
  const [serviceA, setServiceA] = useState('0');
  const [serviceB, setServiceB] = useState('0');
  const [age, setAge] = useState('35');
  const [disability, setDisability] = useState<DisabilityLevel>('none');
  const [priorityAreaA, setPriorityAreaA] = useState(false);

  const result = calculateHousingAssistance(
    kind === 'couple'
      ? {
          kind, disability, priorityAreaA,
          fullMarriageYears: toNumber(marriage), children: toNumber(children),
          siblingsA: toNumber(siblingsA), siblingsB: toNumber(siblingsB),
          serviceMonthsA: toNumber(serviceA), serviceMonthsB: toNumber(serviceB),
        }
      : {
          kind, disability: disability === 'both' ? 'gradeA' : disability,
          age: toNumber(age), siblings: toNumber(siblingsA), serviceMonths: toNumber(serviceA),
        },
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2" dir="rtl">
      <div className="space-y-4 border border-ink/20 bg-paper p-5 md:p-6">
        <h2 className="text-xl font-bold text-ink">הנתונים שלכם</h2>
        <SelectField label="מי מבקש" value={kind}
          onChange={(value) => { setKind(value); setDisability('none'); }} options={KINDS} />
        {kind === 'couple' ? (
          <>
            <NumberField label="שנות נישואין מלאות" value={marriage} onChange={setMarriage}
              hint="לזוג שנרשם לנישואין וטרם נישא: 0." />
            <NumberField label="מספר ילדים" value={children} onChange={setChildren}
              hint="ילדים רווקים עד גיל 21 שגרים אתכם. היריון משבוע 24 נספר." />
            <NumberField label="אחים ואחיות של בן/בת זוג א׳" value={siblingsA} onChange={setSiblingsA}
              hint="אזרחי ישראל ותושבי הארץ." />
            <NumberField label="אחים ואחיות של בן/בת זוג ב׳" value={siblingsB} onChange={setSiblingsB} />
            <NumberField label="חודשי שירות של בן/בת זוג א׳" value={serviceA} onChange={setServiceA} hint={SERVICE_HINT} />
            <NumberField label="חודשי שירות של בן/בת זוג ב׳" value={serviceB} onChange={setServiceB} />
            <SelectField label="נכות" value={disability} onChange={setDisability} options={COUPLE_DISABILITY} />
            <CheckField label="הדירה באזור עדיפות לאומית א׳" checked={priorityAreaA} onChange={setPriorityAreaA} />
          </>
        ) : (
          <>
            <NumberField label="גיל" value={age} onChange={setAge} min={18} />
            <NumberField label="מספר אחים ואחיות" value={siblingsA} onChange={setSiblingsA}
              hint="אזרחי ישראל ותושבי הארץ." />
            <NumberField label="חודשי שירות" value={serviceA} onChange={setServiceA} hint={SERVICE_HINT} />
            <SelectField label="נכות" value={disability === 'both' ? 'gradeA' : disability}
              onChange={setDisability} options={SINGLE_DISABILITY} />
          </>
        )}
      </div>

      <div className="self-start border border-ink/20 bg-cream-2 p-5 md:p-6" aria-live="polite">
        <h2 className="mb-3 text-xl font-bold text-ink">הניקוד והלוואת הזכאות</h2>
        {!result ? (
          <p className="text-sm text-red-700" role="alert">מלאו את כל השדות במספרים שלמים ולא שליליים.</p>
        ) : (
          <>
            {result.blocker && (
              <p className="mb-4 border-r-4 border-amber-500 bg-amber-50 p-3 text-sm leading-relaxed text-ink">{result.blocker}</p>
            )}
            <p className="text-sm text-ink/70">הניקוד שלכם</p>
            <p className="mb-3 text-3xl font-bold text-ink">{result.points.toLocaleString('he-IL')} נקודות</p>
            <dl>
              {result.breakdown.map((line) => (
                <ResultRow key={line.label} label={line.label} value={line.points.toLocaleString('he-IL')} />
              ))}
              <ResultRow label="משכנתא בסיסית לזכאים" value={formatCurrency(result.baseLoan)} />
              <ResultRow label="תוספת בגין שירות" value={formatCurrency(result.serviceAddition)} />
              <ResultRow label="סך הלוואת הזכאות" value={<span className="text-xl">{formatCurrency(result.totalLoan)}</span>} />
            </dl>
            {result.serviceCapped && (
              <p className="mt-3 text-sm text-ink">תוספת השירות הוגבלה ל-{SERVICE_CAP_PCT[kind]}% מהמשכנתא הבסיסית.</p>
            )}
            {!result.blocker && result.baseLoan === 0 && (
              <p className="mt-3 text-sm font-medium text-ink">
                מתחת ל-{MIN_POINTS_FOR_LOAN} נקודות אין משכנתא לפי ניקוד. ייתכנו תוספות סיוע לפי יישוב.
              </p>
            )}
            {result.notes.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pr-5 text-sm text-ink">
                {result.notes.map((note) => <li key={note}>{note}</li>)}
              </ul>
            )}
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed text-ink/70">
          המחשבון לוותיקים חסרי דירה. הוא אינו בודק אם אתם חסרי דירה לפי הכללים ואינו מחליף תעודת זכאות מבנק למשכנתאות. הנתונים לא נשמרים ולא נשלחים.
        </p>
      </div>
    </div>
  );
}
