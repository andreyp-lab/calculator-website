import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import { FAQ } from '@/components/calculator/FAQ';
import { TaxRefundCalculator } from '@/components/calculators/TaxRefundCalculator';
import { TaxRefundQuickCheck } from '@/components/calculators/TaxRefundQuickCheck';
import { ClaimDeadlineNotice } from '@/components/verification/ClaimDeadlineNotice';
import { calculateTaxRefund, TAX_REFUND_YEAR_RULES } from '@/lib/calculators/tax-refund';
import { formatCurrency } from '@/lib/utils/formatters';
import { daysUntil } from '@/lib/data/macroeconomic-data';

// תיבת המועדים נגזרת מהתאריך בזמן הרינדור; ISR של 6 שעות מסיר מועד שעבר בלי פריסה מחדש.
export const revalidate = 21600;

const REFUND_DEADLINES = Object.entries(TAX_REFUND_YEAR_RULES).map(([year, rule]) => ({
  label: `שנת המס ${year}`,
  deadline: rule.claimDeadline,
}));

const pageDescription = 'מחשבון החזר מס לשכירים לשנים 2020–2026: הזנת שדות טופס 106 ללא העלאת מסמכים, חישוב נקודות זיכוי, פנסיה ותרומות ופירוט התוצאה. אומדן בלבד, לא ייעוץ אישי.';
const exampleInput = {
  taxYear: '2025' as const,
  incomeSources: [{ taxableIncome: 180_000, taxWithheld: 20_000, insuredIncome: 180_000, employeePensionContributions: 10_800 }],
  creditPoints: 2.25,
};
const example = calculateTaxRefund(exampleInput);

export const metadata: Metadata = {
  title: { absolute: 'מחשבון החזר מס לשכירים לפי טופס 106 | חשבונאי' },
  description: pageDescription,
  alternates: { canonical: '/personal-tax/tax-refund' },
  openGraph: {
    title: 'סימולטור החזר מס לשכירים 2020–2026',
    description: pageDescription,
    url: '/personal-tax/tax-refund',
    type: 'website',
    locale: 'he_IL',
    siteName: 'חשבונאי',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'חשבונאי — מחשבונים פיננסיים בעברית' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'סימולטור החזר מס לשכירים 2020–2026',
    description: pageDescription,
    images: ['/opengraph-image'],
  },
};

const faqItems = [
  {
    question: 'האם מחשבון החזר המס מחליף יועץ מס או עורך דין?',
    answer: 'לא. המידע והתוצאה הם אומדן כללי, אינם המלצה לפעולה ואינם ייעוץ אישי. לפני החלטה או הגשת בקשה יש להתייעץ עם יועץ מס, רואה חשבון או עורך דין, לפי העניין. הסימולטור אינו מגיש בקשה ואינו מפיק אישור מרשות המסים.',
  },
  {
    question: 'האם אפשר לבדוק החזר מס אחרי החלפת עבודה או עבודה בחלק מהשנה?',
    answer: 'כן, במקרים הנתמכים בסימולטור. מזינים את ההכנסה השנתית בפועל ואת המס שנוכה מכל המעסיקים באותה שנה. אין להכפיל את השכר כאילו עבדתם 12 חודשים, ואין להזין נקודות זיכוי בנפרד לכל מעסיק. קיומה של תקופה ללא עבודה אינו מבטיח החזר.',
  },
  {
    question: 'איך הסימולטור מחשב החזר מס?',
    answer:
      'הסימולטור מחבר את נתוני ההכנסה החייבת ואת מס ההכנסה שנוכה שהעתקתם מכל המקורות. הוא מחשב מס שנתי לפי מדרגות השנה, מפחית נקודות זיכוי, זיכוי פנסיה במסלול המתאים וזיכוי תרומות מוכרות לפי תקרות השנה, ומשווה למס שנוכה בפועל. אפשר להזין גם סכומי ניכוי וזיכוי נוספים שכבר אומתו.',
  },
  {
    question: 'כמה שנים אחורה אפשר לבקש החזר מס?',
    answer:
      'ככלל, בקשה להחזר מס מוגשת עד שש שנים לאחר תום שנת המס: בקשה בגין 2021 עד 31 בדצמבר 2027, בגין 2022 עד 31 בדצמבר 2028, וכן הלאה. המועד לכל שנה מופיע בטבלה בעמוד; יש לבדוק את המועד העדכני בשירות רשות המסים.',
  },
  {
    question: 'האם צריך לצרף או להעלות טופס 106?',
    answer:
      'לא מעלים מסמכים לאתר. פתחו את טופס 106 אצלכם והעתיקו ידנית את הסכומים השנתיים לשדות המוסברים בסימולטור, עבור כל מעסיק בנפרד. לחצו על כפתור החישוב והקוד יחשב את הפרש המס בדפדפן. האתר אינו מגיש בקשה לרשות המסים.',
  },
  {
    question: 'אם כבר קיבלתי נקודות זיכוי בתלוש, האם להזין אותן שוב?',
    answer:
      'יש להזין את מלוא הזכאות השנתית פעם אחת, גם אם חלקה כבר נוצל בתלוש. המחשבון מחשב מחדש את המס השנתי ומשווה למס שנוכה בפועל. אין לחבר את מספר הנקודות ממעסיקים שונים ואין להוסיף סכום זיכוי שכבר נכלל בחישוב האוטומטי.',
  },
  {
    question: 'האם תוצאה חיובית מבטיחה שאקבל החזר?',
    answer:
      'לא. זו בדיקת אומדן המבוססת על הנתונים שהוזנו ובהיקף מוגבל. רשות המסים בודקת את מלוא ההכנסות, הניכויים, הזיכויים והמסמכים ורק היא קובעת את השומה ואת סכום ההחזר, אם קיים. התוצאה גם אינה כוללת ריבית והצמדה.',
  },
  {
    question: 'למי הסימולטור אינו מתאים?',
    answer:
      'האומדן אינו מתאים למי שהיו לו הכנסות מעסק, רווחי הון, הכנסות מחו״ל, אירועי פרישה או פיצויים, שכירות המחייבת חישוב נפרד, תושבות חלקית או מקרה מס מורכב אחר. במקרים כאלה השתמשו בהדמיית המס הרשמית או פנו לאיש מקצוע.',
  },
  {
    question: 'האם האתר שומר את נתוני השכר?',
    answer:
      'לא. החישוב מתבצע מקומית בדפדפן. הסכומים שהוזנו אינם נשלחים לשרת ואינם נשמרים באתר. אירועי המדידה, אם פעילים, מסמנים רק התקדמות בשלבי הטופס (למשל התחלה, שגיאת שלב, סוג התוצאה הכללי — החזר, חיוב או אפס) ושנת המס, ללא נתוני הטופס או סכומי התוצאה.',
  },
];

export default function TaxRefundPage() {
  // השנה הוותיקה ביותר שעדיין פתוחה להגשה; אחרי 31.12 היא מתקדמת בלי שינוי בקוד.
  const oldestOpen = REFUND_DEADLINES.map((item, index) => ({ ...item, year: Object.keys(TAX_REFUND_YEAR_RULES)[index] }))
    .find((item) => daysUntil(item.deadline) >= 0)
    ?? { year: '2020', deadline: TAX_REFUND_YEAR_RULES['2020'].claimDeadline };
  return (
    <CalculatorLayout
      title="מחשבון החזר מס לשכירים לפי טופס 106"
      description="העתיקו את הנתונים מטופס 106 לשדות המוסברים, וקבלו חישוב שנתי מפורט לשנים 2020–2026. הזנה ידנית, ללא העלאת מסמכים."
      breadcrumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'מיסוי אישי', href: '/personal-tax' },
        { label: 'סימולטור החזר מס' },
      ]}
      pageUrl="/personal-tax/tax-refund"
      lastUpdated="2026-12-31"
      quickAnswer={
        <p className="text-lg leading-relaxed text-ink">
          החזר מס עשוי להיווצר כאשר מס ההכנסה שנוכה במהלך השנה גבוה מחבות המס השנתית לאחר
          מדרגות המס והזיכויים. הסימולטור מחבר את ההכנסה החייבת ואת המס שנוכה מכל טופסי 106,
          מחשב את המס לפי שנת המס שנבחרה ומשווה אותו לניכוי בפועל. הוא תומך בשנים 2020–2026,
          משתמש במדרגות ובשווי נקודת הזיכוי של כל שנה, ואינו מחשב החזר דמי ביטוח לאומי. לקבלת אומדן
          שימושי יש להזין ידנית נתונים שנתיים מכל המעסיקים והאישורים — אין צורך להעלות אותם לאתר. התוצאה אינה אישור זכאות: הכנסות
          מעסק, שוק ההון, שכירות, חו״ל או אירוע מס מורכב מחייבות בדיקה רחבה יותר.
        </p>
      }
      calculator={
        <div className="space-y-8">
          <ClaimDeadlineNotice
            heading="מועד אחרון מתקרב להגשת בקשה להחזר מס"
            items={REFUND_DEADLINES}
            withinDays={60}
            urgentDays={60}
            sourceUrl="https://www.gov.il/he/service/itc135"
            sourceLabel="שירות הבקשה להחזר מס של רשות המסים"
          />
          <TaxRefundQuickCheck oldestYear={oldestOpen.year} oldestYearDeadline={oldestOpen.deadline} />
          <div id="refund-calculator" className="scroll-mt-24">
            <TaxRefundCalculator />
          </div>
        </div>
      }
      disclaimerText="החישוב מיועד להכנסות שכיר רגילות וכולל נקודות בסיס, נקודות ילדים במסלול המוסבר וזיכוי תרומות מוכרות. זיכוי פנסיה אוטומטי מוגבל לשכר שכולו מבוטח, ללא ניכויים נוספים או הפקדות פרטיות. במקרים אחרים מזינים סכום זיכוי שנתי מאומת. אינו כולל עסק, הון, שכירות, חו״ל, ריבית והצמדה או החזרי ביטוח לאומי. רשות המסים קובעת את השומה וההחזר."
      content={
        <>
          <h2>מה הסימולטור בודק?</h2>
          <p>
            מס הכנסה לשכיר מחושב על בסיס שנתי. לכן מעבר בין מעסיקים, עבודה רק בחלק מהשנה או
            שינוי בזכאות לנקודות זיכוי יכולים ליצור פער בין המס שנוכה בתלושים לבין החבות השנתית.
            הסימולטור מחשב את הפער על בסיס הסכומים השנתיים שהוזנו — ולא לפי משכורת חודשית
            משוערת.
          </p>

          <h2>איפה נמצאים הנתונים?</h2>
          <div className="overflow-x-auto">
            <table>
              <caption>אילו שדות מטופס 106 מזינים במחשבון החזר המס?</caption>
              <thead><tr><th scope="col">הנתון השנתי</th><th scope="col">קוד בטופס</th><th scope="col">אופן ההזנה</th></tr></thead>
              <tbody>
                <tr><th scope="row">משכורת ותשלומים חייבים</th><td>158/172</td><td>הסכום החייב במס, לא שכר נטו</td></tr>
                <tr><th scope="row">מס הכנסה שנוכה</th><td>042</td><td>מס הכנסה בלבד, ללא ביטוח לאומי ובריאות</td></tr>
                <tr><th scope="row">הכנסה מבוטחת</th><td>244/245</td><td>בסיס השכר המבוטח, לא סכום הפקדות המעסיק</td></tr>
                <tr><th scope="row">הפקדות עובד לקצבה</th><td>045/086</td><td>הפקדות עובד בלבד, ללא הפקדות מעסיק ופיצויים</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            המקור למיפוי הוא <a href="https://www.gov.il/he/service/itc-106" className="text-gold underline">עמוד טופס 106 הרשמי של רשות המסים</a>.
            {' '}הקודים הזוגיים קשורים לטורי בני זוג בדוח; בסימולטור מזינים נתונים של אדם אחד בלבד.
          </p>
          <p>
            טופס 106 נשאר אצלכם. בכל טופס חפשו את סך המשכורת והתשלומים החייבים במס ואת מס
            ההכנסה שנוכה, והעתיקו את הסכומים השנתיים. מספרי השדות וההסברים מוצגים ליד תיבות
            ההזנה. כשעבדתם אצל כמה מעסיקים, הוסיפו שורת נתונים לכל מעסיק של אותו אדם ובאותה שנה;
            אין לערבב כאן את הכנסת בן או בת הזוג. אין להזין שכר נטו, ביטוח לאומי או מס בריאות.
          </p>
          <p>
            הכנסות חייבות מביטוח לאומי, כגון דמי לידה או דמי אבטלה, מזינים על פי האישור השנתי
            בשורה נפרדת רק אם הן אינן כלולות כבר ב־106. גם תשלום מילואים שהועבר דרך המעסיק
            עשוי להיות כלול ב־106: בדקו לפני הוספתו כדי לא לספור אותה הכנסה פעמיים.
          </p>

          <h2>נקודות זיכוי והטבות נוספות</h2>
          <p>
            במסלול האוטומטי מחושבות נקודות בסיס לתושבי ישראל לאורך השנה ונקודות ילדים
            להורה נשוי לפי שנת הלידה ושנת המס. מצבים נוספים — למשל הורות יחידנית, שינוי
            משמורת, הורים מאותו מין, העברת נקודה משנת הלידה, שירות או לימודים — מצריכים הזנת סך נקודות
            שנבדק עבור אותה שנה. אפשר לבדוק זכאות ב־
            <a
              href="https://www.gov.il/he/service/tax-credit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              סימולטור נקודות הזיכוי של רשות המסים
            </a>
            . מספר הנקודות הוא הזכאות הכוללת שלכם לאותה שנה, ולא סכום הנקודות שנרשם אצל
            כל המעסיקים יחד.
          </p>
          <h3>מצבים נפוצים שכדאי לבדוק ביחס לנקודות זיכוי</h3>
          <p>
            הסימולטור הרגיל אינו מחשב את הזכויות הבאות. את חייל משוחרר, שירות לאומי, תואר ראשון
            ושני ועולה חדש אפשר לחשב אוטומטית ב
            <Link href="/personal-tax/tax-return-full" className="text-gold underline">תחשיב המס המורחב</Link>, עם פירוט שורה-שורה.
            לשאר המצבים חשבו את סך הנקודות לשנה בסימולטור הרשמי והזינו אותו במצב &quot;מספר נקודות כולל שאומת&quot;:
          </p>
          <ul>
            <li><strong>שירות צבאי או לאומי:</strong> נקודות זיכוי בתקופה שלאחר השחרור.</li>
            <li><strong>תואר אקדמי או תעודת מקצוע:</strong> נקודות בשנה שלאחר סיום הלימודים, בכפוף לסוג התואר.</li>
            <li><strong>עלייה לישראל:</strong> נקודות בשנות העלייה הראשונות.</li>
            <li><strong>הורה יחיד, חי בנפרד או הורה לילד עם מוגבלות:</strong> נקודות נוספות לפי המצב המשפחתי.</li>
            <li><strong>מגורים ביישוב זכאי:</strong> הנחה על המס, הניתנת בנפרד מנקודות הזיכוי ואינה מחושבת כאן.</li>
          </ul>

          <h2>דוגמה לחישוב החזר מס לפי נתוני 106</h2>
          <p>
            דוגמה להמחשה לשנת {example.taxYear}: הכנסה שנתית שכולה מבוטחת בסך{' '}
            {formatCurrency(example.totalIncomeBeforeDeductions)}, מס שנוכה בסך {formatCurrency(example.totalTaxWithheld)},
            {' '}{example.creditPoints} נקודות זיכוי והפקדות עובד לפנסיה בסך {formatCurrency(example.pensionContributions)}.
            {' '}בדוגמה אין ילדים, תרומות או ניכויים נוספים. המס לפני הזיכויים הוא {formatCurrency(example.taxBeforeCredits)},
            {' '}וזיכוי הפנסיה המחושב הוא {formatCurrency(example.pensionTaxCredit)}.
            {' '}חבות המס היא {formatCurrency(example.taxAfterCredits)} וההחזר המשוער הוא {formatCurrency(example.estimatedRefund)}.
          </p>
          <p className="text-sm">הסכומים בדוגמה מופקים מאותו מנוע חישוב ומעוגלים לשקל בתצוגה. זו אינה הבטחה להחזר או המלצה להגשה.</p>

          <h2>אילו שנות מס אפשר לבדוק?</h2>
          <div className="overflow-x-auto">
            <table>
              <caption>שנות המס הנתמכות ומועד ההגשה האחרון לפי כלל שש השנים</caption>
              <thead><tr><th scope="col">שנת מס</th><th scope="col">מועד הגשה אחרון לפי הכלל הרגיל</th></tr></thead>
              <tbody>{Object.entries(TAX_REFUND_YEAR_RULES).map(([year, rule]) => (
                <tr key={year}><th scope="row">{year}</th><td><time dateTime={rule.claimDeadline}>{rule.claimDeadline.split('-').reverse().join('.')}</time>{daysUntil(rule.claimDeadline) < 0 && ' (המועד חלף)'}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p>המועדים מתייחסים לבקשת החזר לפי הכלל הרגיל ואינם מחליפים בדיקת חובת דיווח או מועד פרטני. בדקו את התנאים ב־<a href="https://www.gov.il/he/service/itc135" className="text-gold underline">שירות החזר המס הרשמי</a>.</p>
          <h2>איך מחושבים זיכויי פנסיה ותרומות?</h2>
          <p>
            זיכוי הפנסיה הרגיל מחושב מהפקדות העובד בפועל ומההכנסה המבוטחת, בכפוף לתקרה
            של שנת המס. הפקדות מעסיק ופיצויים אינן הפקדות עובד, ואין להוסיפן. אם יש הפקדות
            פרטיות, שכר שאינו מבוטח או ניכויים מההכנסה, המסלול הידני מאפשר להזין זיכוי פנסיה
            שנתי שנבדק במקום החישוב האוטומטי. בשדות המתקדמים מזינים סכום ניכוי או זיכוי
            שכבר חושב, ללא רכיבים שכבר נכללו בנקודות, בזיכוי הפנסיה או בתרומות.
          </p>
          <p>
            בשדה התרומות מזינים את סך תרומות השנה למוסדות עם אישור לפי סעיף 46. הקוד מחשב
            את הזיכוי לפי הסף והתקרה של שנת המס. תרומה שנרשמה גם בשכר וגם בקבלה נספרת פעם
            אחת בלבד. הכלי אינו מנצל אוטומטית יתרות תרומות שהועברו משנים קודמות.
          </p>

          <h2>מה ההבדל בין החזר מס לתיאום מס?</h2>
          <p>
            הסימולטור הזה בודק שנה שהסתיימה, על פי הכנסות ומס שכבר נוכו. תיאום מס נועד
            להסדיר ניכוי מס במהלך שנת המס הנוכחית, למשל כשעובדים אצל שני מעסיקים. לשם כך
            נדרשים נתוני שכר מצטברים ותחזית הכנסות עד סוף השנה, ולא רק טופס 106 של שנה קודמת.
            את האישור למעסיקים מפיקים ב־
            <a href="https://www.gov.il/he/service/tax-coordination-online" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              שירות תיאום המס המקוון של רשות המסים
            </a>
            . תוצאת הסימולטור אינה אישור תיאום מס.
          </p>

          <h2>מדריכים לפי מצב</h2>
          <ul>
            <li><Link href="/personal-tax/tax-refund/status" className="text-gold underline">בדיקת סטטוס החזר מס</Link>: איפה רואים מה קורה עם בקשה שהוגשה.</li>
            <li><Link href="/personal-tax/tax-refund/form-135" className="text-gold underline">טופס 135</Link>: איך מגישים בקשה להחזר מס ועד מתי.</li>
            <li><Link href="/personal-tax/tax-refund/life-insurance" className="text-gold underline">החזר מס על ביטוח חיים וביטוח משכנתא</Link>.</li>
            <li><Link href="/personal-tax/tax-refund/discharged-soldier" className="text-gold underline">החזר מס לחייל משוחרר</Link> ונקודות זיכוי למשרתי מילואים.</li>
            <li><Link href="/personal-tax/tax-refund/after-birth" className="text-gold underline">החזר מס אחרי לידה</Link> ולהורים לילדים קטנים.</li>
          </ul>

          <h2>מה עושים אחרי החישוב?</h2>
          <ol>
            <li>משווים מחדש את כל הסכומים לטופסי 106 ולאישורים של אותה שנת מס.</li>
            <li>מתייעצים עם יועץ מס, רואה חשבון או עורך דין, לפי העניין, לפני החלטה והגשה.</li>
            <li>מריצים את הנתונים גם בהדמיית המס הרשמית של רשות המסים.</li>
            <li>מכינים את המסמכים התומכים בכל ניכוי או זיכוי שנדרש.</li>
            <li>מגישים בקשה דרך שירות טופס 135, אם המקרה מתאים למסלול המקוצר.</li>
          </ol>

          <p>
            אפשר לקרוא גם את{' '}
            <Link href="/blog/tax-refund-complete-guide-2026" className="text-gold underline">
              המדריך להגשת בקשה להחזר מס
            </Link>{' '}
            ואת{' '}
            <Link href="/salaried/payslip-guide" className="text-gold underline">
              המדריך לקריאת תלוש שכר
            </Link>
            .
          </p>
          <p>לבדיקת ההנחות אפשר להיעזר גם ב־<Link href="/personal-tax/tax-credits" className="text-gold underline">מדריך נקודות הזיכוי</Link>{' '}וב־<Link href="/personal-tax/income-tax" className="text-gold underline">מחשבון מס הכנסה</Link>. כל אחד מהם מתייחס לשנות המס המצוינות בו; אין להעתיק קבועים של השנה הנוכחית לחישוב החזר היסטורי.</p>
        </>
      }
      faq={<FAQ items={faqItems} />}
      sources={
        <ul className="space-y-3">
          <li>
            <a href="https://www.gov.il/he/service/itc-106" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              רשות המסים: טופס 106 ופירוט שדותיו
            </a>
          </li>
          <li>
            <a href="https://www.gov.il/BlobFolder/policy/inst-07-2025/he/IncomeTax_inst-07-2025.pdf" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              רשות המסים: הוראת ביצוע 7/2025 — נקודות ילדים
            </a>
          </li>
          <li>
            <a href="https://www.gov.il/he/pages/pa110123-1" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              רשות המסים: לוחות עזר שנתיים לחישוב מס ממשכורת
            </a>
          </li>
          <li>
            <a href="https://www.gov.il/he/service/income-tax-calculator" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              רשות המסים: הדמיית מס לפי נקודות זיכוי
            </a>
          </li>
          <li>
            <a href="https://www.gov.il/he/service/tax-credit" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              רשות המסים: סימולטור נקודות זיכוי
            </a>
          </li>
          <li>
            <a href="https://www.gov.il/he/service/itc135" target="_blank" rel="noopener noreferrer" className="text-gold underline">
              רשות המסים: בקשה להחזר מס באמצעות טופס 135
            </a>
          </li>
        </ul>
      }
    />
  );
}
