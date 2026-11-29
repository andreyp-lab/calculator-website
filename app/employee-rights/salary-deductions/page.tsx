import { withPageSocialMetadata } from '@/lib/config/site-info';
import { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import { SalaryDeductionsCalculator } from '@/components/calculators/SalaryDeductionsCalculator';
import { FAQ } from '@/components/calculator/FAQ';

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מחשבון ניכויים ממשכורת 2026 — מה מנכים ולמה',
  description:
    'מחשבון ניכויים ממשכורת 2026: פירוט שורה-שורה של כל מה שיורד מהברוטו — מס הכנסה, ביטוח לאומי, דמי בריאות ופנסיה. כמה נשאר נטו.',
  alternates: { canonical: '/employee-rights/salary-deductions' },
});

const faqItems = [
  {
    question: 'מה ההבדל בין ביטוח לאומי לדמי בריאות?',
    answer:
      'שניהם מנוכים יחד בתלוש אך משרתים מטרות שונות: דמי ביטוח לאומי מממנים קצבאות (אבטלה, לידה, נכות, זקנה ועוד), ודמי בריאות מממנים את סל הבריאות של קופות החולים. השיעורים ב-2026 לשכיר: על חלק השכר עד 7,703 ₪ — ביטוח לאומי 1.04% ודמי בריאות 3.23%; על החלק שמעל (עד תקרה של 51,910 ₪) — ביטוח לאומי 7% ודמי בריאות 5.17%.',
  },
  {
    question: 'מהן מדרגות המס ב-2026?',
    answer:
      'שבע מדרגות על הכנסה חודשית מיגיעה אישית: 10% עד 7,010 ₪; 14% על 7,011–10,060 ₪; 20% על 10,061–19,000 ₪; 31% על 19,001–25,100 ₪; 35% על 25,101–46,690 ₪; 47% על 46,691–60,130 ₪; ו-50% (כולל 3% מס יסף) מעל 60,130 ₪. המס מחושב מדרגה-מדרגה: רק החלק שבתוך כל מדרגה ממוסה בשיעור שלה.',
  },
  {
    question: 'מה זה נקודות זיכוי וכמה הן שוות?',
    answer:
      'נקודת זיכוי מפחיתה את המס שמגיע ממך בסכום קבוע: 242 ₪ לחודש (2,904 ₪ לשנה) ב-2026. לתושב ישראל יש בדרך כלל 2.25 נקודות בסיס, ולאישה עשויה להתווסף חצי נקודה; זכאויות בשל ילדים, תארים, שירות ונסיבות אחרות תלויות בתנאים ובמועדים. לכן שני עובדים עם אותו ברוטו יכולים לקבל נטו שונה. לבדיקה אישית עברו מעמוד נקודות הזיכוי לסימולטור הרשמי של רשות המסים.',
  },
  {
    question: 'האם הפרשת הפנסיה היא חובה? כמה מנכים?',
    answer:
      'כן, בכפוף לתקופת הזכאות ולהסדר החל. לפי צו ההרחבה לפנסיית חובה, שיעור ההפקדה הבסיסי מחלק העובד הוא 6% מהשכר המבוטח, והמעסיק מוסיף לפחות 6.5% לתגמולים. הטבות המס על חלק העובד כפופות לכללים ולתקרות, והמחשבון כאן אינו כולל אותן.',
  },
  {
    question: 'למה בחודש עם בונוס ניכו לי יותר מס באחוזים?',
    answer:
      'בונוס מגדיל את השכר החייב, ולכן ייתכן שחלק ממנו ייכנס למדרגת מס גבוהה יותר. אופן הניכוי בתלוש, פריסת תשלום נוסף ודמי הביטוח תלויים בפרטי התשלום. השוו את התלוש והחישוב השנתי, ובמידת הצורך בדקו זכאות להחזר מס.',
  },
];

export default function Page() {
  const quickAnswer = (
    <p className="text-ink/85 leading-relaxed">
      <strong>מה עשוי לרדת מהמשכורת ב-2026?</strong> בתלוש של שכיר בגיל העבודה מופיעים בדרך כלל:{' '}
      <strong>מס הכנסה</strong> לפי מדרגות (10% עד 7,010 ₪ בחודש, 14% עד 10,060 ₪, 20% עד
      19,000 ₪ וכן הלאה — בקיזוז נקודות זיכוי של 242 ₪ לנקודה), <strong>ביטוח לאומי</strong>{' '}
      ו<strong>דמי בריאות</strong> (יחד 4.27% על חלק השכר עד 7,703 ₪ ו-12.17% על החלק שמעל, עד
      תקרה של 51,910 ₪), ו<strong>פנסיה</strong> — לרוב 6% מהשכר המבוטח מחלק העובד כאשר חלה חובת הפקדה. המחשבון למטה מפרט
      שורה-שורה אומדן בסיסי של הניכויים. חישוב המס במחשבון אינו כולל זיכוי מס אפשרי בשל
      הפרשת העובד לפנסיה; הוא אינו תחליף לתלוש או לחישוב אישי ברשות המסים.
    </p>
  );

  const contentSection = (
    <>
      <h2>מה בעצם יורד מהמשכורת — ולמה?</h2>
      <p>
        ההפרש בין הברוטו בחוזה לבין מה שנכנס לבנק עשוי לכלול מס הכנסה, דמי ביטוח לאומי,
        דמי בריאות וחלק עובד בפנסיה, לצד ניכויים נוספים לפי תנאי ההעסקה. מס הכנסה עשוי
        להתאפס לאחר זיכויים. חשוב לדעת לקרוא את{' '}
        <Link href="/salaried/payslip-guide" className="text-gold underline">תלוש השכר</Link>{' '}
        ולוודא שהניכויים נכונים.
      </p>

      <h2>מס הכנסה — הניכוי הגדול (במשכורות גבוהות)</h2>
      <p>
        מס הכנסה מחושב לפי <strong>מדרגות</strong>: כל שקל ממוסה לפי המדרגה שהוא נמצא בה, ולא
        כל השכר לפי המדרגה הגבוהה. ב-2026 המדרגות (חודשי, הכנסה מיגיעה אישית): 10% עד 7,010 ₪,
        14% עד 10,060 ₪, 20% עד 19,000 ₪, 31% עד 25,100 ₪, 35% עד 46,690 ₪, 47% עד 60,130 ₪,
        ו-50% מעל (47% + 3% מס יסף). מהמס שמתקבל מקזזים <strong>נקודות זיכוי</strong> — 242 ₪
        לחודש לכל נקודה, כשכל תושב ישראל מתחיל מ-2.25 נקודות. לכן במשכורות נמוכות ייתכן שלא
        ינוכה מס הכנסה כלל. לחישוב הנקודות המלא —{' '}
        <Link href="/personal-tax/tax-credits" className="text-gold underline">בדיקת נקודות זיכוי ברשות המסים</Link>.
      </p>

      <h2>ביטוח לאומי ודמי בריאות — שני ניכויים, מנגנון אחד</h2>
      <p>
        שניהם מנוכים באותו מנגנון דו-שלבי: שיעור <strong>מופחת</strong> על חלק השכר עד 7,703 ₪
        בחודש, ושיעור <strong>מלא</strong> על החלק שמעליו — עד תקרת הכנסה חייבת של 51,910 ₪
        בחודש (מעליה לא מנכים כלל).
      </p>
      <table className="w-full text-sm border-collapse my-4">
        <thead>
          <tr className="bg-cream-2">
            <th className="border border-ink/15 p-2 text-right">ניכוי (חלק עובד)</th>
            <th className="border border-ink/15 p-2 text-center">שיעור מופחת<br />(עד 7,703 ₪)</th>
            <th className="border border-ink/15 p-2 text-center">שיעור מלא<br />(מעל 7,703 ועד 51,910 ₪)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-paper">
            <td className="border border-ink/15 p-2 font-medium">ביטוח לאומי</td>
            <td className="border border-ink/15 p-2 text-center" dir="ltr">1.04%</td>
            <td className="border border-ink/15 p-2 text-center" dir="ltr">7%</td>
          </tr>
          <tr className="bg-cream-2">
            <td className="border border-ink/15 p-2 font-medium">דמי בריאות</td>
            <td className="border border-ink/15 p-2 text-center" dir="ltr">3.23%</td>
            <td className="border border-ink/15 p-2 text-center" dir="ltr">5.17%</td>
          </tr>
          <tr className="bg-paper font-semibold">
            <td className="border border-ink/15 p-2">סך הכול</td>
            <td className="border border-ink/15 p-2 text-center" dir="ltr">4.27%</td>
            <td className="border border-ink/15 p-2 text-center" dir="ltr">12.17%</td>
          </tr>
        </tbody>
      </table>
      <p>
        ביטוח לאומי מקנה זכאות לקצבאות — אבטלה, דמי לידה, נכות, מילואים וזקנה. דמי הבריאות
        מממנים את סל הבריאות בקופות החולים. המעסיק משלם בנוסף דמי ביטוח לאומי מצדו (4.51%
        מופחת / 7.6% מלא) — אך אלה אינם מנוכים מהשכר שלך.
      </p>

      <h2>פנסיה — ניכוי שהוא חיסכון</h2>
      <p>
        לפי צו ההרחבה לפנסיית חובה, מנוכים מהשכר המבוטח לפחות <strong>6%</strong> לתגמולי עובד,
        והמעסיק מוסיף מצדו לפחות 6.5% תגמולים ועוד הפרשה לפיצויים. הטבת מס בשל הפקדת העובד
        תלויה בתקרות ובנתוני התלוש, ואינה כלולה באומדן המוצג כאן. בניגוד למס — הכסף הזה נשאר שלך, צובר תשואה
        ומחכה לפרישה.
      </p>

      <h2>כמה נשאר נטו?</h2>
      <p>
        הזינו את השכר, נקודות הזיכוי והפרשת הפנסיה במחשבון. התוצאה היא אומדן שאינו כולל את
        זיכוי המס האפשרי על הפקדת העובד לפנסיה או רכיבי תלוש נוספים, ולכן הנטו בפועל עשוי להיות שונה.
        לחישוב דו-כיווני על בסיס אותן הנחות עברו ל
        <Link href="/personal-tax/salary-net-gross" className="text-gold underline">מחשבון שכר נטו/ברוטו</Link>.
      </p>

      <p>
        מקורות: <a href="https://www.btl.gov.il/Insurance/Rates/Pages/%D7%9C%D7%A2%D7%95%D7%91%D7%93%D7%99%D7%9D%20%D7%A9%D7%9B%D7%99%D7%A8%D7%99%D7%9D.aspx" target="_blank" rel="noopener noreferrer">שיעורי דמי הביטוח לשכירים</a> בביטוח הלאומי;
        {' '}<a href="https://www.gov.il/he/service/income-tax-calculator" target="_blank" rel="noopener noreferrer">סימולטור ניכוי מס משכר</a> ברשות המסים.
      </p>

      <p className="text-center text-gold">✦</p>

      <h2>ניכויים נוספים שאולי תראו בתלוש</h2>
      <p>
        מעבר לארבעת ניכויי החובה, בתלושים רבים מופיעים גם: קרן השתלמות (2.5% עובד — וולונטרי,
        תלוי הסכם), ביטוח אובדן כושר עבודה, דמי ועד עובדים, והחזרי הלוואות או שווי הטבות
        (רכב, ארוחות) שמגדילים את הברוטו החייב במס. המחשבון בדף זה מציג את ניכויי החובה
        בלבד — למדריך מלא לקריאת התלוש ראו את{' '}
        <Link href="/salaried/payslip-guide" className="text-gold underline">המדריך לקריאת תלוש שכר</Link>.
      </p>
    </>
  );

  return (
    <CalculatorLayout longRead
      title="מחשבון ניכויים ממשכורת 2026 — מה מנכים ולמה"
      description="פירוט שורה-שורה של כל ניכוי מהברוטו: מס הכנסה לפי מדרגות, ביטוח לאומי, דמי בריאות ופנסיה — כמה יורד, באיזה אחוז, ומה נשאר נטו."
      breadcrumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'ניכויים ממשכורת' },
      ]}
      lastUpdated="2026-09-28"
      pageUrl="/employee-rights/salary-deductions"
      quickAnswer={quickAnswer}
      calculator={<SalaryDeductionsCalculator />}
      content={contentSection}
      faq={<FAQ items={faqItems} />}
    />
  );
}
