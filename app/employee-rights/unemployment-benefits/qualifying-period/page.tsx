import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';

const PAGE_PATH = '/employee-rights/unemployment-benefits/qualifying-period';
const BTL_QUALIFYING = 'https://www.btl.gov.il/benefits/Unemployment/Pages/DaysHaxhsharaAvt.aspx';
const BTL_CONDITIONS = 'https://www.btl.gov.il/benefits/Unemployment/Pages/zakaut.aspx';
const BTL_ELIGIBILITY_CALC = 'https://www.btl.gov.il/Simulators/Pages/ZacautAvtalaNew.aspx';

// הביטוח הלאומי, "תקופת אכשרה". נקרא ב-31.12.2026.
const QUALIFYING_MONTHS = 12;
const WINDOW_MONTHS = 18;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'תקופת אכשרה לדמי אבטלה: 12 חודשים מתוך 18',
  description:
    'כמה חודשי עבודה צריך כדי לקבל דמי אבטלה, אילו תקופות נספרות גם בלי עבודה בפועל, מתי 18 החודשים מתארכים ומי אינו מבוטח. לפי הביטוח הלאומי.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'כמה חודשים צריך לעבוד כדי לקבל דמי אבטלה?',
    answer: `לפי הביטוח הלאומי נדרשים ${QUALIFYING_MONTHS} חודשי עבודה כשכיר מתוך ${WINDOW_MONTHS} החודשים שקדמו להתייצבות הראשונה בשירות התעסוקה.`,
  },
  {
    question: 'האם החודשים צריכים להיות רצופים או אצל מעסיק אחד?',
    answer:
      'לא. לפי הביטוח הלאומי החודשים אינם חייבים להיות רצופים, והם יכולים להצטבר אצל כמה מעסיקים.',
  },
  {
    question: 'האם חודש שעבדתי בו רק כמה ימים נספר?',
    answer:
      'לפי הביטוח הלאומי, גם חודש שבו עבדתם יום אחד בלבד נחשב חודש עבודה לעניין תקופת האכשרה.',
  },
  {
    question: 'האם שירות מילואים או חופשת לידה נספרים?',
    answer:
      'לפי הביטוח הלאומי, שירות מילואים ותקופה שבה שולמו דמי לידה נחשבים חלק מתקופת האכשרה. חופשת לידה בלי דמי לידה אינה נספרת, אבל היא מאריכה את חלון 18 החודשים.',
  },
  {
    question: 'האם עצמאי זכאי לדמי אבטלה?',
    answer:
      'לפי הביטוח הלאומי, עצמאי אינו מבוטח בביטוח אבטלה, וכך גם בעל שליטה בחברת מעטים. חודשי עבודה כשכיר שנצברו לפני כן נבחנים לפי הכללים הרגילים.',
  },
];

export default function UnemploymentQualifyingPeriodPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'דמי אבטלה', href: '/employee-rights/unemployment-benefits' },
        { label: 'תקופת אכשרה' },
      ]}
      eyebrow="דמי אבטלה"
      title="תקופת אכשרה לדמי אבטלה: 12 חודשים מתוך 18"
      lead="תקופת האכשרה היא תנאי הסף לדמי אבטלה: מספר חודשי העבודה שצריך לצבור לפני שנרשמים בלשכה. העמוד מפרט מה נספר, מה לא, ומתי החלון מתארך."
      updated="2026-12-31"
      answer={
        <>
          <strong>
            כדי לקבל דמי אבטלה נדרשים {QUALIFYING_MONTHS} חודשי עבודה כשכיר מתוך {WINDOW_MONTHS} החודשים
            שקדמו להתייצבות הראשונה בשירות התעסוקה.
          </strong>{' '}
          החודשים אינם חייבים להיות רצופים או אצל מעסיק אחד, וגם חודש שעבדתם בו יום אחד נספר. תקופות
          מסוימות, כמו מילואים ודמי לידה, נספרות גם בלי עבודה בפועל.
        </>
      }
      faqHeading="שאלות נפוצות על תקופת האכשרה"
      faqs={faqs}
      sources={[
        { label: 'הביטוח הלאומי — תקופת אכשרה לדמי אבטלה', href: BTL_QUALIFYING },
        { label: 'הביטוח הלאומי — תנאי הזכאות לדמי אבטלה', href: BTL_CONDITIONS },
        { label: 'הביטוח הלאומי — מחשבון זכאות לדמי אבטלה', href: BTL_ELIGIBILITY_CALC },
      ]}
      related={[
        { label: 'מחשבון דמי אבטלה וטבלת ימים לפי גיל', href: '/employee-rights/unemployment-benefits' },
        { label: 'דמי אבטלה למתפטר', href: '/employee-rights/unemployment-benefits/resignation' },
        { label: 'עבודה חלקית בזמן אבטלה', href: '/employee-rights/unemployment-benefits/part-time-work' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ משפטי. הזכאות נקבעת בידי הביטוח הלאומי לפי דיווחי המעסיקים והמסמכים. לכל אחת מהתקופות שנספרות או שמאריכות את החלון יש תנאים שמפורטים באתר הביטוח הלאומי."
    >
      <h2>הכלל: {QUALIFYING_MONTHS} מתוך {WINDOW_MONTHS}</h2>
      <p>
        לפי <a href={BTL_QUALIFYING} target="_blank" rel="noopener noreferrer">הביטוח הלאומי</a>, תקופת
        האכשרה היא {QUALIFYING_MONTHS} חודשי עבודה כשכיר מתוך{' '}
        {WINDOW_MONTHS} החודשים שקדמו ליום ההתייצבות הראשון בשירות התעסוקה. החודשים אינם חייבים להיות
        רצופים, והם נספרים גם אם עבדתם אצל כמה מעסיקים. גם חודש שבו עבדתם יום אחד נחשב חודש עבודה.
      </p>
      <p>
        בנוסף לתקופת האכשרה נדרשים תנאי גיל, הרשמה והתייצבות בשירות התעסוקה, ונבחנות{' '}
        <Link href="/employee-rights/unemployment-benefits/resignation">נסיבות הפסקת העבודה</Link>.
      </p>

      <h2>תקופות שנספרות גם בלי עבודה בפועל</h2>
      <p>הביטוח הלאומי מונה תקופות שנחשבות חלק מתקופת האכשרה, בתנאים שמפורטים באתר:</p>
      <ul>
        <li>שירות סדיר: עד 6 חודשים.</li>
        <li>שירות לאומי או אזרחי: עד 6 חודשים, בתנאים.</li>
        <li>שירות מילואים.</li>
        <li>שני החודשים המלאים הראשונים של חופשה ללא תשלום, אם שולמו בעדם דמי ביטוח.</li>
        <li>חופשה או חג בתשלום. פדיון חופשה אינו נספר.</li>
        <li>ימי אבל בתשלום.</li>
        <li>תקופת מחלה שבעדה שולמו דמי מחלה.</li>
        <li>תקופה שבה שולמו מהביטוח הלאומי דמי פגיעה בעבודה, דמי לידה או גמלה לשמירת היריון.</li>
        <li>תקופה שבעדה שולמה תמורת הודעה מוקדמת.</li>
        <li>עבודה בחו״ל אצל מעסיק ישראלי, בתנאים.</li>
      </ul>

      <h2>מתי חלון {WINDOW_MONTHS} החודשים מתארך?</h2>
      <p>
        יש תקופות שאינן נספרות כחודשי עבודה, אבל גם אינן ״אוכלות״ את החלון: הן מאריכות אותו, כך שבודקים
        חודשים מוקדמים יותר. לפי הביטוח הלאומי, בין היתר:
      </p>
      <ul>
        <li>הכשרה מקצועית: עד 12 חודשים.</li>
        <li>מחלה או תאונה שלא שולמו בעדן דמי מחלה: עד 6 חודשים.</li>
        <li>חופשת לידה שלא שולמו בעדה דמי לידה.</li>
        <li>שמירת היריון שלא שולמה בעדה גמלה.</li>
        <li>חופשה ללא תשלום אחרי לידה, עד תקרה שתלויה במספר חודשי העבודה ועד שנה מיום הלידה.</li>
        <li>היעדרות מסיבות שאינן תלויות בעובד: עד חודש.</li>
      </ul>

      <h2>מי אינו מבוטח בביטוח אבטלה?</h2>
      <p>
        לפי הביטוח הלאומי, עצמאי, בעל שליטה בחברת מעטים וחבר קיבוץ שאינו שכיר מחוץ לקיבוץ אינם מבוטחים
        בביטוח אבטלה. הזכאות לדמי אבטלה היא מגיל 20 ועד גיל 67.
      </p>

      <h2>איך בודקים את המצב האישי?</h2>
      <p>
        הביטוח הלאומי מפעיל <a href={BTL_ELIGIBILITY_CALC} target="_blank" rel="noopener noreferrer">מחשבון זכאות לדמי אבטלה</a>{' '}
        שבודק את תנאי הסף. את מספר ימי האבטלה לפי גיל ומספר התלויים ואת הסכום המשוער אפשר לחשב ב
        <Link href="/employee-rights/unemployment-benefits">מחשבון דמי האבטלה</Link> באתר.
      </p>
    </GuideArticle>
  );
}
