import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';

const PAGE_PATH = '/employee-rights/work-grant/payment-dates';
const GRANT_GUIDE_2026 = 'https://www.gov.il/he/pages/work-grant-guide-2026';
const GRANT_GUIDE_2025 = 'https://www.gov.il/he/pages/work-grant-guide-2025';
const OFFICIAL_STATUS = 'https://www.gov.il/he/service/check-status-for-job-grant';
const OFFICIAL_APPLICATION = 'https://www.gov.il/he/service/submitting-an-online-claim-for-job-grant';

interface ScheduleRow {
  filedBy: string;
  instalments: string;
  dates: readonly string[];
}

// רשות המסים, "מדריך מענק עבודה עבור שנת המס 2026" (פורסם 31.12.2026), פרקים "מועדי בדיקת הזכאות למענק"
// ו"מתי ישולם המענק?". נקרא ב-1.1.2027.
const SCHEDULE_2026: readonly ScheduleRow[] = [
  { filedBy: '30.6.2027', instalments: 'ארבעה', dates: ['15.7.2027', '15.10.2027', '15.12.2027', '15.2.2028'] },
  { filedBy: '30.9.2027', instalments: 'שלושה', dates: ['15.10.2027', '15.12.2027', '15.2.2028'] },
  { filedBy: '30.11.2027', instalments: 'שניים', dates: ['15.12.2027', '15.2.2028'] },
];
const SINGLE_PAYMENT_CEILING_2026 = 960;

// רשות המסים, "מדריך מענק עבודה לשנת המס 2025" (עודכן 29.01.2026). נקרא ב-31.12.2026 ושוב ב-1.1.2027.
const SCHEDULE_2025: readonly ScheduleRow[] = [
  { filedBy: '30.6.2026', instalments: 'ארבעה', dates: ['15.7.2026', '15.10.2026', '15.12.2026', '15.2.2027'] },
  { filedBy: '30.9.2026', instalments: 'שלושה', dates: ['15.10.2026', '15.12.2026', '15.2.2027'] },
  { filedBy: '30.11.2026', instalments: 'שניים', dates: ['15.12.2026', '15.2.2027'] },
];
const SINGLE_PAYMENT_CEILING_2025 = 950;
const DECISION_DAYS = 90;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מתי משלמים מענק עבודה? מועדי התשלום לפי מועד ההגשה',
  description:
    'לוחות התשלומים של מענק עבודה בגין 2026 ובגין 2025: כמה תשלומים ובאילו תאריכים לפי מועד הגשת הבקשה, מתי המענק משולם בפעם אחת, וממתי סופרים 90 יום להחלטה.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'מתי משלמים מענק עבודה בגין 2026?',
    answer:
      'לפי מדריך רשות המסים לשנת המס 2026, בקשה שהוגשה עד 30.6.2027 משולמת בארבעה תשלומים שווים: 15.7.2027, 15.10.2027, 15.12.2027 ו-15.2.2028. בקשה שהוגשה עד 30.9.2027 משולמת בשלושה, ועד 30.11.2027 בשניים.',
  },
  {
    question: 'מתי התשלום הבא של מענק עבודה בגין 2025?',
    answer:
      'לפי מדריך רשות המסים לשנת המס 2025, המועד האחרון בלוח התשלומים הוא 15.2.2027, והוא משותף לכל מי שהגיש את הבקשה עד 30.11.2026.',
  },
  {
    question: 'מתי המענק משולם בתשלום אחד?',
    answer: `לפי המדריכים, מענק קטן משולם בפעם אחת, במועד התשלום הראשון שחל לפי מועד ההגשה: עד ${SINGLE_PAYMENT_CEILING_2026} ₪ במענק בגין 2026, ועד ${SINGLE_PAYMENT_CEILING_2025} ₪ במענק בגין 2025.`,
  },
  {
    question: 'תוך כמה זמן מקבלים החלטה בבקשה?',
    answer: `לפי המדריך לשנת המס 2026, רשות המסים קובעת את הזכאות ואת סכום המענק בתוך ${DECISION_DAYS} ימים ממועד הגשת הבקשה או עד 15.7.2027, לפי המאוחר. מועד ההגשה הוא המועד שבו הבקשה הוגשה במלואה, כולל מסמכים נוספים אם נדרשו.`,
  },
  {
    question: 'עד מתי אפשר להגיש בקשה?',
    answer:
      'לפי דף השירות של רשות המסים, בקשה בגין שנת המס 2026 אפשר להגיש עד 31.12.2028. לפי המדריך לשנת המס 2025, ההגשה המקוונת בגין 2025 פתוחה עד 31.12.2027.',
  },
];

function ScheduleTable({ caption, rows }: { caption: string; rows: readonly ScheduleRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">הבקשה הוגשה עד</th>
            <th scope="col">מספר תשלומים</th>
            <th scope="col">מועדי התשלום</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.filedBy}>
              <th scope="row">{row.filedBy}</th>
              <td>{row.instalments}</td>
              <td>{row.dates.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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
      lead="מענק העבודה אינו משולם ביום אחד לכולם. מספר התשלומים והתאריכים נקבעים לפי היום שבו הוגשה הבקשה. העמוד מציג את הלוחות שפרסמה רשות המסים למענק בגין 2026 ובגין 2025."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            מענק עבודה בגין 2026 משולם עד ארבעה תשלומים שווים: 15.7.2027, 15.10.2027, 15.12.2027 ו-15.2.2028.
          </strong>{' '}
          מי שמגיש עד 30.6.2027 מקבל את ארבעתם, עד 30.9.2027 שלושה, ועד 30.11.2027 שניים. מענק של עד{' '}
          {formatCurrency(SINGLE_PAYMENT_CEILING_2026)} משולם בפעם אחת. במענק בגין 2025 נותר בלוח מועד אחד,
          15.2.2027, למי שהגיש עד 30.11.2026.
        </>
      }
      faqHeading="שאלות נפוצות על מועדי התשלום של מענק עבודה"
      faqs={faqs}
      sources={[
        { label: 'רשות המסים — מדריך מענק עבודה עבור שנת המס 2026 (פורסם 31.12.2026)', href: GRANT_GUIDE_2026 },
        { label: 'רשות המסים — מדריך מענק עבודה לשנת המס 2025', href: GRANT_GUIDE_2025 },
        { label: 'רשות המסים — בירור מצב טיפול בבקשה למענק עבודה', href: OFFICIAL_STATUS },
        { label: 'רשות המסים — הגשת בקשה למענק עבודה', href: OFFICIAL_APPLICATION },
      ]}
      related={[
        { label: 'בדיקת סטטוס מענק עבודה', href: '/employee-rights/work-grant/status' },
        { label: 'איך מגישים בקשה למענק עבודה', href: '/employee-rights/work-grant/application' },
        { label: 'מחשבון מענק עבודה', href: '/employee-rights/work-grant' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. מועדי התשלום וסכום המענק נקבעים בידי רשות המסים. את מצב הטיפול בבקשה האישית בודקים בשירות המקוון של רשות המסים."
    >
      <h2>לוח התשלומים למענק בגין 2026</h2>
      <p>
        ב<a href={GRANT_GUIDE_2026} target="_blank" rel="noopener noreferrer">מדריך מענק עבודה עבור שנת המס 2026</a>,
        שפורסם ב-31.12.2026, רשות המסים קובעת שתשלום המענק תלוי במועד הגשת הבקשה:
      </p>
      <ScheduleTable caption="מועדי תשלום מענק עבודה בגין שנת המס 2026, לפי מועד הגשת הבקשה" rows={SCHEDULE_2026} />
      <p>
        מענק בסכום של עד {formatCurrency(SINGLE_PAYMENT_CEILING_2026)} אינו מחולק: הוא משולם בתשלום אחד,
        במועד התשלום הראשון שחל לפי מועד ההגשה.
      </p>

      <h2>לוח התשלומים למענק בגין 2025</h2>
      <p>
        ב<a href={GRANT_GUIDE_2025} target="_blank" rel="noopener noreferrer">מדריך לשנת המס 2025</a> מופיע
        אותו מבנה, שנה אחת קודם. מי שהגיש עד 30.11.2026 צפוי לתשלום האחרון שבלוח ב-15.2.2027.
      </p>
      <ScheduleTable caption="מועדי תשלום מענק עבודה בגין שנת המס 2025, לפי מועד הגשת הבקשה" rows={SCHEDULE_2025} />
      <p>
        במענק בגין 2025 התקרה לתשלום אחד היא {formatCurrency(SINGLE_PAYMENT_CEILING_2025)}. המדריך אינו מפרט
        לוח תשלומים לבקשה בגין 2025 שמוגשת אחרי 30.11.2026. את מצב הטיפול בבקשה כזאת בודקים ב
        <a href={OFFICIAL_STATUS} target="_blank" rel="noopener noreferrer">שירות בירור מצב הטיפול בבקשה</a>.
      </p>

      <h2>ממתי סופרים, ומתי מתקבלת החלטה?</h2>
      <p>
        לפי המדריך לשנת המס 2026, רשות המסים בודקת את הבקשה וקובעת את הזכאות ואת סכום המענק בתוך{' '}
        {DECISION_DAYS} ימים ממועד הגשת הבקשה, או עד 15.7.2027, לפי המאוחר. מועד ההגשה הוא המועד שבו
        הבקשה הוגשה במלואה, כולל מסמכים נוספים אם נדרשו. במדריך לשנת המס 2025 הכלל זהה, עם המועד 15.7.2026.
      </p>
      <p>
        לפי דף השירות להגשת בקשה, כספי המענק מופקדים בחשבון הבנק שמעודכן ברשות המסים. את מצב הטיפול אפשר
        לבדוק ב<Link href="/employee-rights/work-grant/status">בדיקת סטטוס הבקשה</Link>.
      </p>

      <h2>עד מתי אפשר להגיש?</h2>
      <p>
        ב<a href={OFFICIAL_APPLICATION} target="_blank" rel="noopener noreferrer">דף השירות להגשת בקשה למענק עבודה</a>{' '}
        נכתב שבקשה בגין שנת המס 2026 אפשר להגיש עד 31.12.2028. לפי המדריך לשנת המס 2025, ההגשה המקוונת בגין
        2025 פתוחה מ-1.1.2026 ועד 31.12.2027. מי שעדיין לא הגיש ימצא את השלבים ב
        <Link href="/employee-rights/work-grant/application">מדריך הגשת הבקשה</Link>, ואת הסכום המשוער ב
        <Link href="/employee-rights/work-grant">מחשבון מענק העבודה</Link>.
      </p>
    </GuideArticle>
  );
}
