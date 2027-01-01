import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';
import { RESERVE_DUTY_2026 } from '@/lib/constants/reserve-duty-2026';

const PAGE_PATH = '/employee-rights/reserve-duty-pay/self-employed';
const BTL_AMOUNT = RESERVE_DUTY_2026.sourceUrl;
const BTL_SELF_EMPLOYED = 'https://www.btl.gov.il/benefits/Reserve_Service/Pages/hefreshimLeatzmayi.aspx';
const BTL_CLAIM =
  'https://www.btl.gov.il/benefits/Reserve_Service/Pages/%d7%9e%d7%a7%d7%95%d7%9d%20%d7%95%d7%90%d7%95%d7%a4%d7%9f%20%d7%94%d7%94%d7%92%d7%a9%d7%94.aspx';
const BTL_BY_STATUS = 'https://www.btl.gov.il/benefits/Reserve_Service/Pages/TagmulZacay.aspx';
const BTL_DEDUCTIONS =
  'https://www.btl.gov.il/benefits/Reserve_Service/Pages/%d7%a0%d7%99%d7%9b%d7%95%d7%99%d7%99%d7%9d%20%d7%9e%d7%aa%d7%a9%d7%9c%d7%95%d7%9d%20%d7%94%d7%a7%d7%a6%d7%91%d7%94.aspx';
const BTL_CALCULATOR = 'https://www.btl.gov.il/benefits/Reserve_Service/Pages/Calculator.aspx';

const MIN_DAY = RESERVE_DUTY_2026.minPerDay;
const MAX_DAY = RESERVE_DUTY_2026.maxPerDay;
const DIVISOR = RESERVE_DUTY_2026.incomeDivisorDays;

// הביטוח הלאומי, "פיצוי לעובד עצמאי" ו"אופן הגשת התביעה". נקרא ב-1.1.2027.
const SELF_EMPLOYED_COMPENSATION_PCT = 25;
const WAIT_WEEKS_BEFORE_CLAIM = 3;

// הדוגמה של הביטוח הלאומי עצמו בעמוד "סכום התגמול": הכנסה שנתית ומקדמה חודשית.
const BTL_EXAMPLE_ANNUAL = 27_000;
const BTL_EXAMPLE_MONTHLY = BTL_EXAMPLE_ANNUAL / 12;

const money2 = (value: number) =>
  `${value.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₪`;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'תגמולי מילואים לעצמאי: חישוב לפי מקדמות, פיצוי 25% והתחשבנות',
  description:
    'עצמאי במילואים: התגמול לפי המקדמות שדווחו לביטוח הלאומי, חישוב מחדש אחרי השומה, הפיצוי הנוסף של 25%, תשלום אוטומטי ומתי מגישים תביעה אישית.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'איך מחשבים תגמולי מילואים לעצמאי?',
    answer: `לפי הביטוח הלאומי, בשלב הראשון התגמול מחושב לפי המקדמות ברוטו שמדווחות אצלו בשלושת החודשים שקדמו לשירות, חלקי ${DIVISOR}. אחרי שמתקבלת השומה הסופית ממס הכנסה נערך חישוב מחדש.`,
  },
  {
    question: 'מה קורה אחרי שמגיעה השומה השנתית?',
    answer:
      'לפי הביטוח הלאומי, אם מהשומה עולה שמגיע תגמול גבוה יותר, ההפרשים משולמים אוטומטית בתוספת הצמדה. אם מגיע תגמול נמוך יותר, נוצר חוב שנגבה לפי הכללים.',
  },
  {
    question: 'מה הפיצוי הנוסף לעצמאי במילואים?',
    answer: `לפי הביטוח הלאומי, עצמאי שמדווח כעצמאי ושילם את דמי הביטוח באופן סדיר מקבל, בנוסף לתגמול, פיצוי בשיעור ${SELF_EMPLOYED_COMPENSATION_PCT}% מהתגמול שמחושב לפי הכנסתו כעצמאי. התגמול והפיצוי יחד אינם עולים על התגמול המקסימלי.`,
  },
  {
    question: 'האם עצמאי צריך להגיש תביעה לתגמולי מילואים?',
    answer: `ברוב המקרים לא. לפי הביטוח הלאומי התגמול משולם לעצמאים אוטומטית לפי המידע מצה״ל. עצמאי שלא קיבל את התגמול בתוך ${WAIT_WEEKS_BEFORE_CLAIM} שבועות מסיום השירות יכול להגיש תביעה אישית.`,
  },
  {
    question: 'האם יורדים מהתגמול של עצמאי דמי ביטוח לאומי?',
    answer:
      'לפי הביטוח הלאומי, דמי ביטוח לאומי ודמי ביטוח בריאות אינם מנוכים במקור מהתגמול של עצמאי. הם מנוכים בהתחשבנות הסופית, עם קבלת השומה השנתית ממס הכנסה.',
  },
];

export default function ReserveDutySelfEmployedPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'תגמולי מילואים', href: '/employee-rights/reserve-duty-pay' },
        { label: 'מילואים לעצמאי' },
      ]}
      eyebrow="תגמולי מילואים"
      title="תגמולי מילואים לעצמאי"
      lead="לעצמאי אין תלוש שכר, ולכן התגמול נקבע בשני שלבים: קודם לפי המקדמות, ואחר כך לפי השומה. העמוד מסביר את החישוב, את הפיצוי הנוסף ומה עושים כשהכסף לא מגיע."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            התגמול לעצמאי מחושב תחילה לפי המקדמות שדווחו לביטוח הלאומי בשלושת החודשים שלפני השירות,
            חלקי {DIVISOR}.
          </strong>{' '}
          אחרי השומה הסופית נערך חישוב מחדש, וההפרשים משולמים או נגבים. בנוסף משולם פיצוי של{' '}
          {SELF_EMPLOYED_COMPENSATION_PCT}% למי שעומד בתנאים. לפי הביטוח הלאומי, מ-1.1.2026 התגמול נע
          בין {money2(MIN_DAY)} ל-{money2(MAX_DAY)} ליום.
        </>
      }
      faqHeading="שאלות נפוצות על מילואים לעצמאים"
      faqs={faqs}
      sources={[
        { label: 'הביטוח הלאומי — סכום התגמול', href: BTL_AMOUNT },
        { label: 'הביטוח הלאומי — פיצוי לעובד עצמאי', href: BTL_SELF_EMPLOYED },
        { label: 'הביטוח הלאומי — אופן הגשת התביעה', href: BTL_CLAIM },
        { label: 'הביטוח הלאומי — תשלום התגמול לפי סוגי זכאים', href: BTL_BY_STATUS },
        { label: 'הביטוח הלאומי — ניכויים מתשלום התגמול', href: BTL_DEDUCTIONS },
        { label: 'הביטוח הלאומי — מחשבון תגמולי מילואים', href: BTL_CALCULATOR },
      ]}
      related={[
        { label: 'איך מחשבים תגמולי מילואים', href: '/employee-rights/reserve-duty-pay/calculation' },
        { label: 'מילואים לשכיר: מי משלם ומה המעסיק חייב', href: '/employee-rights/reserve-duty-pay/employee' },
        { label: 'מענקים למשרתי מילואים 2026', href: '/employee-rights/reserve-duty-pay/grants' },
        { label: 'מחשבון ביטוח לאומי לעצמאי', href: '/self-employed/social-security' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. הסכום נקבע בידי הביטוח הלאומי לפי המקדמות, השומה והמעמד הרשום. הסכומים תקפים מ-1.1.2026, וסכומי 2027 טרם פורסמו במועד הבדיקה."
    >
      <h2>שלב ראשון: לפי המקדמות</h2>
      <p>
        לפי <a href={BTL_AMOUNT} target="_blank" rel="noopener noreferrer">עמוד סכום התגמול</a>, בשלב
        הראשון התגמול מחושב לפי המקדמות ברוטו שמדווחות בביטוח הלאומי בשלושת החודשים שקדמו לשירות, חלקי{' '}
        {DIVISOR}. המקדמה החודשית היא ההכנסה השנתית ברוטו חלקי 12. בדוגמה של הביטוח הלאומי, הכנסה שנתית
        של {formatCurrency(BTL_EXAMPLE_ANNUAL)} נותנת מקדמה חודשית של {formatCurrency(BTL_EXAMPLE_MONTHLY)}.
      </p>
      <p>
        המשמעות המעשית: מקדמות נמוכות מההכנסה בפועל נותנות תגמול ראשוני נמוך, וההשלמה מגיעה רק אחרי
        השומה.
      </p>

      <h2>שלב שני: חישוב מחדש אחרי השומה</h2>
      <p>
        לפי הביטוח הלאומי, אחרי שמתקבלת ממס הכנסה השומה השנתית הסופית, שכוללת את תגמולי המילואים ששולמו
        באותה שנה, נערך חישוב מחדש של התגמול:
      </p>
      <ul>
        <li>מגיע תגמול גבוה יותר: ההפרשים משולמים אוטומטית, בתוספת הצמדה למדד.</li>
        <li>מגיע תגמול נמוך יותר: נוצר חוב, והוא נגבה בתוספת הפרשי הצמדה.</li>
      </ul>
      <p>
        באתר הביטוח הלאומי מפורטת הוראה מיוחדת לשירות בשנים 2023 עד 2025, שלפיה נבחרת ההכנסה הגבוהה
        מבין כמה בסיסים. ההוראה מתייחסת לשנים אלה בלבד.
      </p>

      <h2>הפיצוי הנוסף: {SELF_EMPLOYED_COMPENSATION_PCT}%</h2>
      <p>
        לפי <a href={BTL_SELF_EMPLOYED} target="_blank" rel="noopener noreferrer">עמוד הפיצוי לעובד עצמאי</a>:
      </p>
      <ul>
        <li>הפיצוי משולם בנוסף לתגמול, למי שמדווח בביטוח הלאומי כעצמאי ושילם את דמי הביטוח באופן סדיר.</li>
        <li>
          שיעור הפיצוי הוא {SELF_EMPLOYED_COMPENSATION_PCT}% מהתגמול שמחושב לפי ההכנסה כעצמאי בלבד
          בשלושת החודשים שקדמו לשירות, עד לתקרת התגמול המקסימלי ליום.
        </li>
        <li>כשההכנסה כעצמאי נמוכה מהתגמול המינימלי, הפיצוי מחושב לפי התגמול המינימלי.</li>
        <li>התגמול והפיצוי יחד אינם עולים על התגמול המקסימלי.</li>
        <li>מהפיצוי מנוכה מס במקור.</li>
      </ul>

      <h2>איך מקבלים את הכסף</h2>
      <p>
        לפי <a href={BTL_CLAIM} target="_blank" rel="noopener noreferrer">הביטוח הלאומי</a>, ברוב המקרים
        התגמול משולם לעצמאים אוטומטית, לפי המידע שמתקבל מצה״ל, ואין צורך להגיש תביעה. עצמאי שלא קיבל את
        התגמול בתוך {WAIT_WEEKS_BEFORE_CLAIM} שבועות מסיום השירות יכול להגיש תביעה אישית, בטופס 502
        ובצירוף האישור הצבאי (טופס 3010).
      </p>

      <h2>עצמאי שהוא גם שכיר</h2>
      <p>
        לפי הביטוח הלאומי, התגמול מחושב לפי ההכנסה כשכיר וגם כעצמאי. כשהמעסיק חייב בתשלום התגמול על
        השכר, הביטוח הלאומי משלם השלמת תגמול על ההכנסה כעצמאי. הביטוח הלאומי ממליץ לוודא שהמעמד הרשום
        במחלקת הגבייה הוא ״שכיר ועצמאי״. הצד של השכיר מפורט בעמוד{' '}
        <Link href="/employee-rights/reserve-duty-pay/employee">מילואים לשכיר</Link>.
      </p>

      <h2>מי שאינו עונה להגדרת עצמאי</h2>
      <p>
        לפי <a href={BTL_BY_STATUS} target="_blank" rel="noopener noreferrer">טבלת סוגי הזכאים</a>, עצמאי
        שאינו עונה להגדרה בביטוח הלאומי מקבל את תגמול המינימום, {money2(MIN_DAY)} ליום.
      </p>

      <h2>ניכויים</h2>
      <p>
        לפי <a href={BTL_DEDUCTIONS} target="_blank" rel="noopener noreferrer">עמוד הניכויים</a>, דמי
        ביטוח לאומי ודמי ביטוח בריאות אינם מנוכים במקור מהתגמול של עצמאי. הם מנוכים בהתחשבנות הסופית,
        עם קבלת השומה השנתית. מס הכנסה מנוכה מהתגמול במקור.
      </p>

      <h2>בדיקה אישית</h2>
      <p>
        ה<a href={BTL_CALCULATOR} target="_blank" rel="noopener noreferrer">מחשבון של הביטוח הלאומי</a>{' '}
        מחשב אומדן לתגמול. את כללי החישוב המשותפים לכולם, כולל תוספת הימים, אפשר לקרוא בעמוד{' '}
        <Link href="/employee-rights/reserve-duty-pay/calculation">איך מחשבים תגמולי מילואים</Link>.
      </p>
    </GuideArticle>
  );
}
