import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';
import {
  RESERVE_DUTY_2026,
  RESERVE_SUPPLEMENT_DAYS_BY_REMAINDER,
  reserveDailyCompensation,
  reservePaidDays,
  reserveSupplementDays,
} from '@/lib/constants/reserve-duty-2026';

const PAGE_PATH = '/employee-rights/reserve-duty-pay/calculation';
const BTL_AMOUNT = RESERVE_DUTY_2026.sourceUrl;
const BTL_BY_STATUS = 'https://www.btl.gov.il/benefits/Reserve_Service/Pages/TagmulZacay.aspx';
const BTL_CALCULATOR = 'https://www.btl.gov.il/benefits/Reserve_Service/Pages/Calculator.aspx';
const BTL_WAR = 'https://www.btl.gov.il/HaravotBarzel1/KizbeotHB/MiloeimHB/Pages/MsrtimMiloeim.aspx';
const BTL_FAQ = 'https://www.btl.gov.il/About/faq/%D7%9E%D7%99%D7%9C%D7%95%D7%90%D7%99%D7%9D/Pages/default.aspx';

const MIN_DAY = RESERVE_DUTY_2026.minPerDay;
const MAX_DAY = RESERVE_DUTY_2026.maxPerDay;
const DIVISOR = RESERVE_DUTY_2026.incomeDivisorDays;

const money2 = (value: number) =>
  `${value.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₪`;

// ימי שירות שמופיעים בטבלת הדוגמאות של הביטוח הלאומי. הימים לחישוב מחושבים מהכלל שבאותו עמוד.
const EXAMPLE_SERVICE_DAYS = [7, 20, 22, 33, 44, 60, 90] as const;

// דוגמה להמחשה בלבד: הנתונים נבחרו כאן, והחישוב נעשה בפונקציות שמיישמות את כללי הביטוח הלאומי.
const EXAMPLE_GROSS_3_MONTHS = 36_000;
const EXAMPLE_DAYS = 20;
const EXAMPLE_DAILY = reserveDailyCompensation(EXAMPLE_GROSS_3_MONTHS);
const EXAMPLE_PAID_DAYS = reservePaidDays(EXAMPLE_DAYS);
const EXAMPLE_TOTAL = EXAMPLE_DAILY * EXAMPLE_PAID_DAYS;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'איך מחשבים תגמולי מילואים: הנוסחה, תוספת 40%, מינימום ומקסימום',
  description:
    'חישוב תגמולי מילואים לפי הביטוח הלאומי: שכר שלושת החודשים חלקי 90, תוספת הימים לפי אורך השירות, המינימום והמקסימום ליום, ומה מנוכה מהתגמול.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'איך מחשבים תגמול מילואים ליום?',
    answer: `לפי הביטוח הלאומי, לשכיר מחלקים את השכר ברוטו בשלושת החודשים שקדמו לשירות ב-${DIVISOR}. התוצאה היא התגמול ליום, והיא אינה יורדת מהמינימום ואינה עולה על המקסימום.`,
  },
  {
    question: 'מה המינימום והמקסימום של תגמולי המילואים?',
    answer: `לפי הביטוח הלאומי, מ-1.1.2026 המינימום הוא ${money2(MIN_DAY)} ליום והמקסימום ${money2(MAX_DAY)} ליום. סכומי 2027 עדיין לא פורסמו ב-1.1.2027.`,
  },
  {
    question: 'מה זו תוספת ה-40% לתגמול?',
    answer:
      'לפי הביטוח הלאומי התגמול כולל את השכר היומי ותוספת של 40%, שמשולמת כתוספת ימים. מחלקים את ימי השירות ב-7, ולפי השארית נקבע כמה ימים מתווספים. כששארית החלוקה היא אפס, לא משולמת תוספת.',
  },
  {
    question: 'כמה מקבל סטודנט או מי שלא עובד?',
    answer: `לפי הביטוח הלאומי, לסטודנט, למי שאינו עובד ולמי ששכרו החודשי נמוך מהמינימום, התגמול מחושב לפי ${money2(MIN_DAY)} ליום.`,
  },
  {
    question: 'האם מהתגמול יורדים מס הכנסה וביטוח לאומי?',
    answer:
      'כן. לפי הביטוח הלאומי מנוכים מהתגמול דמי ביטוח לאומי ודמי ביטוח בריאות, מס הכנסה ותשלומים לקופת גמל ולקרן פנסיה. אופן הניכוי משתנה בין שכיר שמקבל דרך המעסיק לבין מי שמקבל ישירות מהביטוח הלאומי.',
  },
];

export default function ReserveDutyCalculationPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'תגמולי מילואים', href: '/employee-rights/reserve-duty-pay' },
        { label: 'איך מחשבים' },
      ]}
      eyebrow="תגמולי מילואים"
      title="איך מחשבים תגמולי מילואים?"
      lead="התגמול שמשלם הביטוח הלאומי על ימי מילואים מחושב לפי ההכנסה שלפני השירות. העמוד מסביר את הנוסחה, את תוספת הימים, את גבולות המינימום והמקסימום ומה יורד מהסכום."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            התגמול ליום הוא השכר ברוטו בשלושת החודשים שקדמו לשירות, חלקי {DIVISOR}.
          </strong>{' '}
          לפי הביטוח הלאומי, מ-1.1.2026 התגמול אינו יורד מ-{money2(MIN_DAY)} ליום ואינו עולה על{' '}
          {money2(MAX_DAY)} ליום. לימי השירות מתווספים ימי תוספת לפי אורך השירות. סכומי 2027 עדיין לא
          פורסמו.
        </>
      }
      faqHeading="שאלות נפוצות על חישוב תגמולי מילואים"
      faqs={faqs}
      sources={[
        { label: 'הביטוח הלאומי — סכום התגמול', href: BTL_AMOUNT },
        { label: 'הביטוח הלאומי — תשלום התגמול לפי סוגי זכאים', href: BTL_BY_STATUS },
        { label: 'הביטוח הלאומי — מחשבון תגמולי מילואים', href: BTL_CALCULATOR },
        { label: 'הביטוח הלאומי — משרתים במילואים בתקופת המלחמה', href: BTL_WAR },
        { label: 'הביטוח הלאומי — שאלות ותשובות בנושא מילואים', href: BTL_FAQ },
      ]}
      related={[
        { label: 'מילואים לשכיר: מי משלם ומה המעסיק חייב', href: '/employee-rights/reserve-duty-pay/employee' },
        { label: 'תגמולי מילואים לעצמאי', href: '/employee-rights/reserve-duty-pay/self-employed' },
        { label: 'מענקים למשרתי מילואים 2026', href: '/employee-rights/reserve-duty-pay/grants' },
        { label: 'זכויות משרתי מילואים בעבודה', href: '/employee-rights/reserve-duty-pay/work-rights' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. סכום התגמול נקבע רק בידי פקיד התביעות של הביטוח הלאומי, לפי הנתונים שדווחו לו. הדוגמאות בעמוד הן להמחשה, לפני ניכויים. הסכומים תקפים מ-1.1.2026, וסכומי 2027 טרם פורסמו במועד הבדיקה."
    >
      <h2>הנוסחה</h2>
      <p>
        לפי <a href={BTL_AMOUNT} target="_blank" rel="noopener noreferrer">עמוד סכום התגמול של הביטוח הלאומי</a>,
        לשכיר מחשבים כך: השכר ברוטו בשלושת החודשים שקדמו לשירות המילואים, חלקי {DIVISOR}. זה התגמול
        ליום. את התגמול ליום מכפילים במספר הימים לחישוב, שכולל את ימי השירות ואת ימי התוספת.
      </p>
      <p>
        בשכר של שלושת החודשים מובאים בחשבון גם דמי מחלה, דמי לידה, תמורת חופשה, תגמולי מילואים, דמי
        אבטלה ודמי פגיעה בעבודה. לפי הביטוח הלאומי, שיטת החישוב אחידה לכל המשרתים, בלי קשר למקום השירות,
        לסוג השירות או לדרגה.
      </p>

      <h2>מינימום ומקסימום</h2>
      <div className="overflow-x-auto">
        <table>
          <caption>גבולות תגמול המילואים לפי הביטוח הלאומי, החל ב-1.1.2026</caption>
          <thead>
            <tr><th scope="col"></th><th scope="col">ליום</th><th scope="col">לחודש</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">מינימום</th><td>{money2(MIN_DAY)}</td><td>{formatCurrency(RESERVE_DUTY_2026.minPerMonth)}</td></tr>
            <tr><th scope="row">מקסימום</th><td>{money2(MAX_DAY)}</td><td>{formatCurrency(RESERVE_DUTY_2026.maxPerMonth)}</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        ב-1.1.2027 הסכומים לשנת 2027 עדיין לא פורסמו. ב
        <a href={BTL_CALCULATOR} target="_blank" rel="noopener noreferrer">מחשבון הביטוח הלאומי</a> נכתב
        שהסכומים מעודכנים לשנת 2026 ושהם יעודכנו ״בימים הקרובים״ לשנת 2027.
      </p>

      <h2>תוספת ה-{RESERVE_DUTY_2026.supplementPct}%: כמה ימים מתווספים</h2>
      <p>
        לפי הביטוח הלאומי התגמול כולל את השכר היומי ותוספת של {RESERVE_DUTY_2026.supplementPct}%. התוספת
        אינה משולמת על כל ימי השירות: מחלקים את ימי השירות ב-7, ולפי השארית נקבע כמה ימים מתווספים.
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>ימי התוספת לפי שארית החלוקה של ימי השירות ב-7</caption>
          <thead>
            <tr><th scope="col">שארית</th><th scope="col">ימי תוספת</th></tr>
          </thead>
          <tbody>
            {RESERVE_SUPPLEMENT_DAYS_BY_REMAINDER.map((days, remainder) => (
              <tr key={remainder}>
                <th scope="row">{remainder}</th>
                <td>{days === 0 ? 'אין תוספת' : days}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="overflow-x-auto">
        <table>
          <caption>דוגמאות: ימי שירות מול ימים לחישוב התגמול</caption>
          <thead>
            <tr><th scope="col">ימי שירות</th><th scope="col">ימי תוספת</th><th scope="col">ימים לחישוב</th></tr>
          </thead>
          <tbody>
            {EXAMPLE_SERVICE_DAYS.map((days) => (
              <tr key={days}>
                <th scope="row">{days}</th>
                <td>{reserveSupplementDays(days)}</td>
                <td>{reservePaidDays(days)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>דוגמה</h2>
      <p>
        שכיר שהשתכר {formatCurrency(EXAMPLE_GROSS_3_MONTHS)} ברוטו בשלושת החודשים שלפני השירות ושירת{' '}
        {EXAMPLE_DAYS} ימים: התגמול ליום הוא {formatCurrency(EXAMPLE_GROSS_3_MONTHS)} חלקי {DIVISOR},
        כלומר {formatCurrency(EXAMPLE_DAILY)}. ל-{EXAMPLE_DAYS} ימי שירות מתווסף יום אחד, ולכן החישוב
        הוא לפי {EXAMPLE_PAID_DAYS} ימים: {formatCurrency(EXAMPLE_TOTAL)} לפני ניכויים. הדוגמה להמחשה
        בלבד.
      </p>

      <h2>מי שלא עבד שלושה חודשים מלאים</h2>
      <ul>
        <li>
          <strong>סטודנט, מי שאינו עובד ומי ששכרו נמוך מהמינימום:</strong> התגמול מחושב לפי המינימום,{' '}
          {money2(MIN_DAY)} ליום.
        </li>
        <li>
          <strong>שכיר שעבד פחות מ-60 ימים בשלושת החודשים שלפני השירות:</strong> התגמול מחושב לפי שלושת
          החודשים שבהם ההכנסה הייתה הגבוהה ביותר, מתוך ששת החודשים שקדמו לחודש השירות.
        </li>
        <li>
          <strong>מי שהפסיק לעבוד לפני השירות:</strong> אם לא חלפו יותר מ-60 ימים מהפסקת העבודה, החישוב
          הוא לפי שלושת החודשים שקדמו להפסקת העבודה. אם חלפו יותר מ-60 ימים, משולם תגמול המינימום.
        </li>
        <li>
          <strong>מי שזכאי לדמי אבטלה:</strong> לפי הביטוח הלאומי, בתקופת השירות משולם תגמול מילואים
          ולא דמי אבטלה. התגמול אינו נמוך מדמי האבטלה שהיו מגיעים לו אילו לא יצא למילואים, ואינו
          נמוך מ-{money2(MIN_DAY)} ליום.
        </li>
      </ul>
      <p>
        לעצמאים יש חישוב נפרד, לפי המקדמות ולפי השומה. הפירוט בעמוד{' '}
        <Link href="/employee-rights/reserve-duty-pay/self-employed">תגמולי מילואים לעצמאי</Link>.
      </p>

      <h2>חצי יום מילואים ושירות אחרי שעות העבודה</h2>
      <p>
        לפי הביטוח הלאומי, על שירות חצי יומי משולמת מחצית מהתגמול ליום רגיל. משך השירות אינו עולה על
        6 שעות, כולל הנסיעות, והתשלום הוא לפי אישור מיוחד מהצבא. שכיר שעבד יום עבודה רגיל ושירת
        במילואים אחרי שעות העבודה מקבל גם שכר עבודה רגיל וגם תגמול מילואים.
      </p>

      <h2>מה מנוכה מהתגמול</h2>
      <p>
        לפי הביטוח הלאומי, מהתגמול מנוכים דמי ביטוח לאומי ודמי ביטוח בריאות, מס הכנסה ותשלומים לקופת
        גמל ולקרן פנסיה. מי שמקבל את התגמול דרך המעסיק רואה את הניכויים בתלוש השכר. הפירוט לשכירים
        בעמוד <Link href="/employee-rights/reserve-duty-pay/employee">מילואים לשכיר</Link>.
      </p>

      <h2>מתי מקבלים את הכסף</h2>
      <p>
        ב<a href={BTL_WAR} target="_blank" rel="noopener noreferrer">עמוד של הביטוח הלאומי למשרתים במילואים בתקופת המלחמה</a>{' '}
        נכתב שהתשלום מועבר בתחילת כל חודש, על ימי השירות של החודש הקודם. ב
        <a href={BTL_CALCULATOR} target="_blank" rel="noopener noreferrer">עמוד המחשבון</a> נכתב שזה
        במקום תשלום בתום תקופת השירות, כפי שהיה בעבר.
      </p>
      <p>
        תוספת הימים משולמת בנפרד. לפי אותו עמוד, מי שסיים את השירות מקבל אותה חודשיים אחרי השירות,
        ומי שעדיין משרת, בלי הפסקה של חודשיים בשירות, מקבל אותה בסיום המלחמה. שכיר מקבל את התוספת
        דרך המעסיק. העמוד אינו מציין עד מתי ההסדר הזה בתוקף.
      </p>

      <h2>בדיקה אישית</h2>
      <p>
        ה<a href={BTL_CALCULATOR} target="_blank" rel="noopener noreferrer">מחשבון של הביטוח הלאומי</a>{' '}
        מחשב אומדן לפי ההכנסות וימי השירות. לפי הביטוח הלאומי, גובה התגמול נקבע רק בידי פקיד התביעות.
      </p>
    </GuideArticle>
  );
}
