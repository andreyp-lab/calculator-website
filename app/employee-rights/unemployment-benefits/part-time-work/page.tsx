import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';

const PAGE_PATH = '/employee-rights/unemployment-benefits/part-time-work';
const BTL_INCOMES = 'https://www.btl.gov.il/benefits/Unemployment/Pages/incomes.aspx';
const BTL_REPORTING = 'https://www.btl.gov.il/benefits/Unemployment/Pages/Avtala_att.aspx';
const GOV_UNEMPLOYMENT = 'https://www.gov.il/he/multiservice/unemployment-payment-and-job-seeking';

// הביטוח הלאומי, "הכנסות בתקופת האבטלה" ו"התייצבות בשירות התעסוקה". נקרא ב-31.12.2026.
const REFUSAL_NO_BENEFIT_DAYS = 90;
const REFUSAL_DEDUCTED_DAYS = 30;
const INCOME_REPORT_DAYS = 30;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'עבודה חלקית בזמן אבטלה: איך זה משפיע על דמי האבטלה',
  description:
    'מותר לעבוד בזמן קבלת דמי אבטלה, אבל ההכנסה מנוכה. איך הביטוח הלאומי מחשב שכר יומי, מתי משלמים הפרש, חובת הדיווח ומה קורה כשמסרבים לעבודה מתאימה.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'האם מותר לעבוד בזמן קבלת דמי אבטלה?',
    answer:
      'כן, אבל לפי הביטוח הלאומי הכנסה מעבודה בתקופת האבטלה מנוכה מדמי האבטלה, ויש חובה לדווח עליה.',
  },
  {
    question: 'איך מחשבים את הניכוי לשכיר שעבד כמה ימים?',
    answer:
      'לפי הביטוח הלאומי מחלקים את השכר החודשי ברוטו במספר ימי העבודה ומקבלים שכר יומי. אם השכר היומי נמוך מדמי האבטלה ליום, משולם ההפרש. אם הוא גבוה מהם, לא משולמים דמי אבטלה בעד ימים אלה.',
  },
  {
    question: 'תוך כמה זמן צריך לדווח על הכנסה מעבודה?',
    answer: `לפי הביטוח הלאומי יש לדווח על הכנסות בתקופת האבטלה בטופס ייעודי, בתוך ${INCOME_REPORT_DAYS} יום.`,
  },
  {
    question: 'מה קורה אם מסרבים לעבודה שהלשכה הציעה?',
    answer: `לפי הביטוח הלאומי, מי שסירב לעבודה מתאימה שהציע שירות התעסוקה לא יקבל דמי אבטלה במשך ${REFUSAL_NO_BENEFIT_DAYS} יום, ובכל סירוב ינוכו ${REFUSAL_DEDUCTED_DAYS} ימים מתקופת הזכאות.`,
  },
  {
    question: 'מה הדין בהכנסה כעצמאי בזמן אבטלה?',
    answer:
      'לפי הביטוח הלאומי, הכנסה מעסק מחושבת לפי ההכנסה השנתית, מחולקת לחודשים ולימים, והחישוב הסופי נעשה לאחר קבלת שומת מס ההכנסה.',
  },
];

export default function UnemploymentPartTimeWorkPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'דמי אבטלה', href: '/employee-rights/unemployment-benefits' },
        { label: 'עבודה חלקית' },
      ]}
      eyebrow="דמי אבטלה"
      title="עבודה חלקית בזמן אבטלה"
      lead="מצאתם עבודה זמנית, משרה חלקית או כמה ימי עבודה בחודש? דמי האבטלה אינם נפסקים אוטומטית, אבל ההכנסה מנוכה מהם וחובה לדווח עליה."
      updated="2026-12-31"
      answer={
        <>
          <strong>מותר לעבוד בזמן קבלת דמי אבטלה, וההכנסה מהעבודה מנוכה מדמי האבטלה.</strong> לשכיר מחשבים
          שכר יומי: השכר החודשי ברוטו חלקי ימי העבודה. אם השכר היומי נמוך מדמי האבטלה ליום משולם ההפרש,
          ואם הוא גבוה מהם לא משולמים דמי אבטלה בעד אותם ימים. על ההכנסה מדווחים לביטוח הלאומי בתוך{' '}
          {INCOME_REPORT_DAYS} יום.
        </>
      }
      faqHeading="שאלות נפוצות על עבודה בזמן אבטלה"
      faqs={faqs}
      sources={[
        { label: 'הביטוח הלאומי — הכנסות בתקופת האבטלה', href: BTL_INCOMES },
        { label: 'הביטוח הלאומי — התייצבות בשירות התעסוקה', href: BTL_REPORTING },
        { label: 'gov.il — דמי אבטלה וחיפוש עבודה', href: GOV_UNEMPLOYMENT },
      ]}
      related={[
        { label: 'מחשבון דמי אבטלה וטבלת ימים לפי גיל', href: '/employee-rights/unemployment-benefits' },
        { label: 'תקופת אכשרה לדמי אבטלה', href: '/employee-rights/unemployment-benefits/qualifying-period' },
        { label: 'דמי אבטלה למתפטר', href: '/employee-rights/unemployment-benefits/resignation' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ משפטי. חישוב הניכוי נעשה בידי הביטוח הלאומי לפי דיווחי המעסיק והתלושים. כללי ההתייצבות השוטפת נקבעים בשירות התעסוקה ועשויים להשתנות."
    >
      <h2>איך מנוכה שכר של שכיר?</h2>
      <p>
        ב<a href={BTL_INCOMES} target="_blank" rel="noopener noreferrer">עמוד ״הכנסות בתקופת האבטלה״ של הביטוח הלאומי</a>{' '}
        מוסבר שהכנסה מעבודה בתקופת האבטלה מנוכה מדמי האבטלה. החישוב לשכיר נעשה בשלושה שלבים:
      </p>
      <ol>
        <li>מחלקים את השכר החודשי ברוטו במספר הימים שעבדתם באותו חודש. התוצאה היא השכר היומי.</li>
        <li>משווים את השכר היומי לדמי האבטלה ליום.</li>
        <li>
          אם השכר היומי נמוך מדמי האבטלה ליום, משולם ההפרש בעד ימי העבודה. אם הוא גבוה מהם, לא משולמים
          דמי אבטלה בעד אותם ימים.
        </li>
      </ol>
      <p>
        את דמי האבטלה ליום אפשר לאמוד ב
        <Link href="/employee-rights/unemployment-benefits">מחשבון דמי האבטלה</Link>.
      </p>

      <h2>האפשרות לא לרשום ימי אבטלה</h2>
      <p>
        הביטוח הלאומי מציין שמי שעבד ימים בודדים יכול לבקש משירות התעסוקה שלא לרשום לו ימי אבטלה בעד אותם
        ימים.
      </p>

      <h2>חובת הדיווח</h2>
      <p>
        על כל הכנסה בתקופת האבטלה חובה לדווח לביטוח הלאומי, בטופס ייעודי ובתוך {INCOME_REPORT_DAYS} יום.
        הביטוח הלאומי ממתין לדיווח המעסיק על השכר, ועשוי לבקש מכם תלוש שכר בהודעת SMS.
      </p>

      <h2>הכנסה כעצמאי</h2>
      <p>
        גם הכנסה מעסק מנוכה. לפי הביטוח הלאומי היא מחושבת לפי ההכנסה השנתית, מחולקת ל-12 חודשים ול-30
        ימים, והחישוב הסופי נעשה רק לאחר קבלת שומת מס ההכנסה לאותה שנה.
      </p>

      <h2>התייצבות וסירוב לעבודה מתאימה</h2>
      <p>
        קבלת דמי האבטלה מותנית בהתייצבות בשירות התעסוקה לפי ההנחיות שנמסרות בהרשמה. לפי{' '}
        <a href={BTL_REPORTING} target="_blank" rel="noopener noreferrer">הביטוח הלאומי</a>, מי שסירב לעבודה
        מתאימה שהוצעה לו לא יקבל דמי אבטלה במשך {REFUSAL_NO_BENEFIT_DAYS} יום, ובכל סירוב ינוכו{' '}
        {REFUSAL_DEDUCTED_DAYS} ימים מתקופת הזכאות. על החלטת שירות התעסוקה אפשר לערער לוועדת הערר שלו.
      </p>

      <h2>התחלתם עבודה בשכר נמוך?</h2>
      <p>
        הביטוח הלאומי מפרסם גם מסלול של מענק למובטל שהחל לעבוד בשכר נמוך. התנאים והטופס מפורטים באתר
        הביטוח הלאומי, ואפשר לבדוק אותם לפני שמחליטים על הצעת עבודה.
      </p>
    </GuideArticle>
  );
}
