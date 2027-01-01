import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';
import { CREDIT_POINT_2026 } from '@/lib/constants/tax-2026';
import { RESERVE_FIGHTER_CREDIT_POINTS } from '@/lib/data/reserve-credit-points';

const PAGE_PATH = '/employee-rights/reserve-duty-pay/credit-points';
const TAX_AUTHORITY_GUIDE = 'https://www.gov.il/he/pages/warrior-credit-points';
const IDF_TAX_BENEFIT =
  'https://www.miluim.idf.il/articles-list/%D7%97%D7%99%D7%99%D7%9C%D7%99-%D7%9E%D7%99%D7%9C%D7%95%D7%90%D7%99%D7%9D-%D7%91%D7%9E%D7%A2%D7%A8%D7%9A-%D7%9E%D7%96%D7%9B%D7%94-%D7%94%D7%98%D7%91%D7%94-%D7%91%D7%9E%D7%A1-%D7%91%D7%93%D7%A8%D7%9A-%D7%90%D7%9C%D7%99%D7%9B%D7%9D';

const POINT_ANNUAL = CREDIT_POINT_2026.annual;
const POINT_MONTHLY = CREDIT_POINT_2026.monthly;
const FIRST_ROW = RESERVE_FIGHTER_CREDIT_POINTS[0];
const LAST_ROW = RESERVE_FIGHTER_CREDIT_POINTS[RESERVE_FIGHTER_CREDIT_POINTS.length - 1];

export const metadata: Metadata = withPageSocialMetadata({
  title: 'נקודות זיכוי למשרתי מילואים לוחמים: כמה נקודות לפי ימי שירות',
  description:
    'הטבת המס למשרתי מילואים לוחמים בשנות המס 2026 ו-2027: טבלת נקודות הזיכוי לפי ימי המילואים בשנה הקודמת, כמה זה שווה בשקלים ואיך מקבלים את ההטבה.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'כמה נקודות זיכוי מקבל לוחם מילואים?',
    answer: `לפי רשות המסים, בשנות המס 2026 ו-2027: מ-${FIRST_ROW[1]} נקודת זיכוי על ${FIRST_ROW[0]} ימי מילואים כלוחם בשנה הקודמת, ועד ${LAST_ROW[1]} נקודות על ${LAST_ROW[0]} ימים.`,
  },
  {
    question: 'לפי אילו ימי מילואים נקבעת ההטבה?',
    answer:
      'לפי רשות המסים וצה״ל, ההטבה בשנת המס נקבעת לפי ימי שירות המילואים במערך הלוחם בשנה שקדמה לה: ימי 2025 קובעים את ההטבה ב-2026, וימי 2026 את ההטבה ב-2027.',
  },
  {
    question: 'כמה שווה נקודת זיכוי?',
    answer: `לפי רשות המסים, ערך נקודת זיכוי ב-2026 הוא ${formatCurrency(POINT_ANNUAL)} בשנה, כלומר ${formatCurrency(POINT_MONTHLY)} בחודש.`,
  },
  {
    question: 'איך מקבלים את נקודות הזיכוי?',
    answer:
      'לפי רשות המסים, שכירים מדווחים על כך בטופס 101 בצירוף האישור מצה״ל, ועצמאים דורשים את הנקודות בדוח השנתי. שכיר שעובד ביותר ממקום אחד מסדיר זאת בתיאום מס. לפי אתר המילואים של צה״ל, מי שלא מימש את הנקודות במהלך השנה יכול להגיש בקשה להחזר מס.',
  },
  {
    question: 'האם ההטבה קבועה?',
    answer:
      'הטבלה הנוכחית היא הוראת שעה לשנות המס 2026 ו-2027. לפי רשות המסים, משנת 2028 ואילך מספר ימי השירות ונקודות הזיכוי ישתנו, והמינימום יופחת ל-20 ימי מילואים כלוחם בשנה.',
  },
];

export default function ReserveFighterCreditPointsPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'תגמולי מילואים', href: '/employee-rights/reserve-duty-pay' },
        { label: 'נקודות זיכוי ללוחמים' },
      ]}
      eyebrow="מילואים ומס הכנסה"
      title="נקודות זיכוי למשרתי מילואים לוחמים"
      lead="משנת המס 2026 משרתי מילואים במערך הלוחם מקבלים נקודות זיכוי במס הכנסה, לפי מספר ימי המילואים בשנה הקודמת. העמוד מציג את הטבלה, את השווי בשקלים ואיך מממשים."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            לוחמי מילואים זכאים בשנות המס 2026 ו-2027 לנקודות זיכוי, מ-{FIRST_ROW[1]} נקודה על{' '}
            {FIRST_ROW[0]} ימים ועד {LAST_ROW[1]} נקודות על {LAST_ROW[0]} ימים.
          </strong>{' '}
          הימים נספרים בשנה שקדמה לשנת ההטבה, והזכאות לפי אישור מצה״ל. נקודת זיכוי שווה{' '}
          {formatCurrency(POINT_ANNUAL)} בשנה לפי ערכי 2026.
        </>
      }
      faqHeading="שאלות נפוצות על נקודות זיכוי ללוחמי מילואים"
      faqs={faqs}
      sources={[
        { label: 'רשות המסים — נקודות זיכוי למשרתי מילואים לוחמים', href: TAX_AUTHORITY_GUIDE },
        { label: 'צה״ל, אתר המילואים — הטבה במס למשרתים במערך הלוחם', href: IDF_TAX_BENEFIT },
      ]}
      related={[
        { label: 'מענקים למשרתי מילואים 2026', href: '/employee-rights/reserve-duty-pay/grants' },
        { label: 'איך מחשבים תגמולי מילואים', href: '/employee-rights/reserve-duty-pay/calculation' },
        { label: 'מחשבון נקודות זיכוי', href: '/personal-tax/tax-credits' },
        { label: 'נקודות זיכוי לחייל משוחרר', href: '/personal-tax/tax-refund/discharged-soldier' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ מס. הזכאות נקבעת לפי אישור מצה״ל ולפי כללי רשות המסים. שווי נקודת הזיכוי מוצג לפי ערכי 2026, והשווי בפועל תלוי בגובה המס שאתם משלמים."
    >
      <h2>מי זכאי ולאילו שנים</h2>
      <p>
        ב<a href={TAX_AUTHORITY_GUIDE} target="_blank" rel="noopener noreferrer">דף ההסבר של רשות המסים</a>{' '}
        נכתב שלפי סעיף 39ב לפקודת מס הכנסה, בהוראת שעה לשנים 2026 ו-2027, משרתי מילואים לוחמים זכאים
        לנקודות זיכוי. הזכאות נקבעת לפי אישור מצה״ל ולפי מספר ימי שירות המילואים כלוחם בשנה שקדמה לשנת
        הזכאות.
      </p>
      <p>
        ב<a href={IDF_TAX_BENEFIT} target="_blank" rel="noopener noreferrer">אתר המילואים של צה״ל</a>{' '}
        נכתב שההטבה חלה בשנים 2026 ו-2027, ביחס לשירות בשנים 2025 ו-2026 בהתאמה. לפי אותו עמוד,
        הזכאות ניתנת למי ששירת לפחות 30 ימים במערך המזכה, במדרגי פעילות א׳+, א׳ ו-ב׳, בצו שגרה או
        בצו 8.
      </p>
      <p>
        ומה אחרי 2027? בדף של רשות המסים נכתב שמשנת 2028 ואילך מספר ימי השירות ונקודות הזיכוי ישתנו,
        ושהמינימום יופחת ל-20 ימי מילואים כלוחם בשנה.
      </p>

      <h2>הטבלה</h2>
      <div className="overflow-x-auto">
        <table>
          <caption>נקודות זיכוי למשרתי מילואים לוחמים, שנות המס 2026 ו-2027</caption>
          <thead>
            <tr>
              <th scope="col">ימי מילואים כלוחם בשנה הקודמת</th>
              <th scope="col">נקודות זיכוי</th>
              <th scope="col">שווי שנתי לפי ערכי 2026</th>
            </tr>
          </thead>
          <tbody>
            {RESERVE_FIGHTER_CREDIT_POINTS.map(([days, points]) => (
              <tr key={days}>
                <th scope="row">{days}</th>
                <td>{points}</td>
                <td>{formatCurrency(points * POINT_ANNUAL)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        נקודת זיכוי אחת מקטינה את מס ההכנסה ב-{formatCurrency(POINT_MONTHLY)} בחודש, לפי ערכי 2026.
      </p>

      <h2>איך מקבלים את ההטבה</h2>
      <ul>
        <li>
          <strong>שכירים:</strong> לפי רשות המסים מדווחים על כך בטופס 101 בתחילת שנת המס, בצירוף האישור
          מצה״ל, והמעסיק מחשב את המס בהתאם.
        </li>
        <li>
          <strong>יותר ממקום עבודה אחד:</strong> מסדירים את ההטבה בתיאום מס.
        </li>
        <li>
          <strong>עצמאים:</strong> דורשים את הנקודות בדוח השנתי.
        </li>
      </ul>
      <p>
        לפי אתר המילואים של צה״ל, את אישור הזכאות על השירות ב-2026 מפיקים באתר המילואים החל
        מ-1.1.2027. באותו עמוד נכתב שמספר ימי השירות שמופיע באישור אינו בהכרח סופי, ושמסירת אישור
        עם מספר ימים שגוי עלולה להוביל לדרישת החזר או לחוב מול רשות המסים.
      </p>

      <h2>אם לא מימשתם את הנקודות במהלך השנה</h2>
      <p>
        לפי אתר המילואים של צה״ל, משרת מילואים שלא הספיק לממש את נקודות הזיכוי במהלך שנת המס יכול
        להגיש <Link href="/personal-tax/tax-refund">בקשה להחזר מס</Link> בדיעבד. התחשיבים באתר אינם
        מוסיפים את הנקודות האלה אוטומטית, ולכן מזינים אותן יחד עם שאר נקודות הזיכוי.
      </p>
    </GuideArticle>
  );
}
