import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';

const PAGE_PATH = '/employee-rights/work-grant/payment-dates';
const GRANT_GUIDE_2025 = 'https://www.gov.il/he/pages/work-grant-guide-2025';
const OFFICIAL_STATUS = 'https://www.gov.il/he/service/check-status-for-job-grant';
const OFFICIAL_APPLICATION = 'https://www.gov.il/he/service/submitting-an-online-claim-for-job-grant';

// רשות המסים, "מדריך מענק עבודה לשנת המס 2025" (עודכן 29.01.2026). נקרא ב-31.12.2026.
const SCHEDULE_2025: readonly { filedBy: string; instalments: string; dates: readonly string[] }[] = [
  { filedBy: '30.6.2026', instalments: 'ארבעה', dates: ['15.7.2026', '15.10.2026', '15.12.2026', '15.2.2027'] },
  { filedBy: '30.9.2026', instalments: 'שלושה', dates: ['15.10.2026', '15.12.2026', '15.2.2027'] },
  { filedBy: '30.11.2026', instalments: 'שניים', dates: ['15.12.2026', '15.2.2027'] },
];
const SINGLE_PAYMENT_CEILING = 950;
const DECISION_DAYS = 90;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מתי משלמים מענק עבודה? מועדי התשלום לפי מועד ההגשה',
  description:
    'לוח התשלומים של מענק עבודה בגין 2025: כמה תשלומים ובאילו תאריכים לפי מועד הגשת התביעה, מתי המענק משולם בפעם אחת, וממתי סופרים 90 יום להחלטה.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'מתי התשלום הבא של מענק עבודה בגין 2025?',
    answer:
      'לפי מדריך רשות המסים לשנת המס 2025, המועד האחרון בלוח התשלומים הוא 15.2.2027, והוא משותף לכל מי שהגיש את התביעה עד 30.11.2026.',
  },
  {
    question: 'לכמה תשלומים מחולק מענק העבודה?',
    answer:
      'לפי המדריך לשנת המס 2025, תביעה שהוגשה עד 30.6.2026 משולמת בארבעה תשלומים שווים, עד 30.9.2026 בשלושה, ועד 30.11.2026 בשניים.',
  },
  {
    question: 'מתי המענק משולם בתשלום אחד?',
    answer: `לפי המדריך, מענק בסכום של עד ${SINGLE_PAYMENT_CEILING} ₪ משולם בפעם אחת, במועד התשלום הראשון שחל לפי מועד ההגשה.`,
  },
  {
    question: 'תוך כמה זמן מקבלים החלטה בתביעה?',
    answer: `לפי המדריך לשנת המס 2025, הזכאות נקבעת בתוך ${DECISION_DAYS} יום ממועד הגשת התביעה או עד 15.7.2026, לפי המאוחר. מועד ההגשה הוא היום שבו התביעה הושלמה על כל פרטיה.`,
  },
  {
    question: 'עד מתי אפשר להגיש תביעה בגין 2025?',
    answer:
      'לפי המדריך, ההגשה המקוונת בגין שנת המס 2025 פתוחה מ-1.1.2026 ועד 31.12.2027.',
  },
];

export default function WorkGrantPaymentDatesPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'מענק עבודה', href: '/employee-rights/work-grant' },
        { label: 'מועדי תשלום' },
      ]}
      eyebrow="מענק עבודה"
      title="מתי משלמים מענק עבודה?"
      lead="מענק העבודה אינו משולם ביום אחד לכולם. מספר התשלומים והתאריכים נקבעים לפי היום שבו הוגשה התביעה. העמוד מציג את הלוח שפרסמה רשות המסים למענק בגין שנת 2025."
      updated="2026-12-31"
      answer={
        <>
          <strong>מענק עבודה בגין 2025 משולם עד ארבעה תשלומים שווים: 15.7.2026, 15.10.2026, 15.12.2026 ו-15.2.2027.</strong>{' '}
          מי שהגיש עד 30.6.2026 מקבל את ארבעתם, עד 30.9.2026 שלושה, ועד 30.11.2026 שניים. מענק של עד{' '}
          {formatCurrency(SINGLE_PAYMENT_CEILING)} משולם בפעם אחת. למענק בגין 2026 רשות המסים טרם פרסמה לוח
          תשלומים.
        </>
      }
      faqHeading="שאלות נפוצות על מועדי התשלום של מענק עבודה"
      faqs={faqs}
      sources={[
        { label: 'רשות המסים — מדריך מענק עבודה לשנת המס 2025', href: GRANT_GUIDE_2025 },
        { label: 'רשות המסים — בירור מצב תביעה למענק עבודה', href: OFFICIAL_STATUS },
        { label: 'רשות המסים — הגשת תביעה מקוונת למענק עבודה', href: OFFICIAL_APPLICATION },
      ]}
      related={[
        { label: 'בדיקת סטטוס מענק עבודה', href: '/employee-rights/work-grant/status' },
        { label: 'איך מגישים תביעה למענק עבודה', href: '/employee-rights/work-grant/application' },
        { label: 'מחשבון מענק עבודה', href: '/employee-rights/work-grant' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. מועדי התשלום וסכום המענק נקבעים בידי רשות המסים, והלוח כאן מתייחס למענק בגין שנת המס 2025 בלבד. את מצב התביעה האישי בודקים בשירות המקוון של רשות המסים."
    >
      <h2>לוח התשלומים למענק בגין 2025</h2>
      <p>
        ב<a href={GRANT_GUIDE_2025} target="_blank" rel="noopener noreferrer">מדריך מענק עבודה לשנת המס 2025</a>{' '}
        רשות המסים קובעת שהמענק משולם בתשלומים שווים, ומספרם תלוי במועד שבו הוגשה התביעה:
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>מועדי תשלום מענק עבודה בגין שנת המס 2025, לפי מועד הגשת התביעה</caption>
          <thead>
            <tr>
              <th scope="col">התביעה הוגשה עד</th>
              <th scope="col">מספר תשלומים</th>
              <th scope="col">מועדי התשלום</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE_2025.map((row) => (
              <tr key={row.filedBy}>
                <th scope="row">{row.filedBy}</th>
                <td>{row.instalments}</td>
                <td>{row.dates.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        המדריך אינו מפרט לוח תשלומים לתביעה בגין 2025 שמוגשת אחרי 30.11.2026. מי שמגיש בשלב הזה יכול לעקוב
        אחר מועד התשלום ב<a href={OFFICIAL_STATUS} target="_blank" rel="noopener noreferrer">שירות בירור מצב התביעה</a>.
      </p>

      <h2>מענק קטן משולם בפעם אחת</h2>
      <p>
        לפי המדריך, מענק בסכום של עד {formatCurrency(SINGLE_PAYMENT_CEILING)} אינו מחולק: הוא משולם בתשלום
        אחד, במועד הראשון שחל לפי מועד ההגשה.
      </p>

      <h2>ממתי סופרים, ומתי מתקבלת החלטה?</h2>
      <p>
        המדריך קובע שהזכאות נקבעת בתוך {DECISION_DAYS} יום ממועד הגשת התביעה, או עד 15.7.2026, לפי המאוחר.
        מועד ההגשה הוא היום שבו התביעה הושלמה על כל פרטיה.
      </p>
      <p>
        המענק מועבר לחשבון הבנק שאומת בתביעה. אם הכסף לא הגיע במועד, הצעד הראשון הוא{' '}
        <Link href="/employee-rights/work-grant/status">בדיקת סטטוס התביעה</Link>.
      </p>

      <h2>עד מתי אפשר להגיש?</h2>
      <p>
        ההגשה המקוונת בגין שנת המס 2025 פתוחה, לפי המדריך, מ-1.1.2026 ועד 31.12.2027. מי שעדיין לא הגיש
        ימצא את השלבים ב<Link href="/employee-rights/work-grant/application">מדריך הגשת התביעה</Link>, ואת
        הסכום המשוער ב<Link href="/employee-rights/work-grant">מחשבון מענק העבודה</Link>.
      </p>

      <h2>ומה לגבי מענק בגין 2026?</h2>
      <p>
        נכון ליום הבדיקה, רשות המסים טרם פרסמה מדריך ולוח תשלומים למענק בגין שנת המס 2026. העמוד יעודכן
        כשהלוח יפורסם, ועד אז אין להסיק ממועדי 2025 על המועדים הבאים.
      </p>
    </GuideArticle>
  );
}
