import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { calculateRefundChildPoints } from '@/lib/calculators/tax-refund-entitlements';
import { CREDIT_POINT_2026 } from '@/lib/constants/tax-2026';
import { formatCurrency } from '@/lib/utils/formatters';

const PAGE_PATH = '/personal-tax/tax-refund/after-birth';
const PARENTS_GUIDE = 'https://www.gov.il/he/pages/tax-benefits-for-parents-with-small-children';
const REFUND_GUIDE = 'https://www.gov.il/he/pages/tax-return-application-guide';
const REFUND_SERVICE = 'https://www.gov.il/he/service/itc135';
const KNOW_YOUR_RIGHTS_2025 =
  'https://www.gov.il/BlobFolder/generalpage/income-tax-guide-knowyourright/he/Guides_IncomeTax_da-2025.pdf';
const BTL_MATERNITY = 'https://www.btl.gov.il/benefits/maternity/Childbirth_Allowance/Pages/ShiureyLeda.aspx';

const POINT_MONTHLY = CREDIT_POINT_2026.monthly;

// הטבלה נבנית ממנוע נקודות הילדים של האתר לשנת המס 2026, כדי שהעמוד והמחשבון יסכימו.
// המנוע תואם את טבלת רשות המסים "סיכום נקודות זיכוי ילדים לשנים 2026-2024".
const AGE_ROWS: readonly (readonly [string, number])[] = [
  ['שנת הלידה', 2026],
  ['גיל 1–2', 2025],
  ['גיל 3', 2023],
  ['גיל 4–5', 2022],
  ['גיל 6–17', 2018],
  ['גיל 18', 2008],
];
const CHILD_POINTS = AGE_ROWS.map(([label, birthYear]) => ({
  label,
  mother: calculateRefundChildPoints('2026', birthYear, 'mother'),
  father: calculateRefundChildPoints('2026', birthYear, 'father'),
}));
const NEWBORN_POINTS = CHILD_POINTS[0].mother;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'החזר מס אחרי לידה: נקודות זיכוי להורים ודמי לידה',
  description:
    'נקודות הזיכוי לילדים לפי גיל לאם ולאב, דחיית נקודה משנת הלידה, מיסוי דמי לידה ואיך הורים מקבלים החזר מס כשהמעסיק לא נתן את הנקודות.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'כמה נקודות זיכוי מקבלים בשנת הלידה?',
    answer: `לפי טבלת רשות המסים לשנים 2024–2026, בשנת הלידה כל אחד מההורים הנשואים זכאי ל-${NEWBORN_POINTS} נקודות זיכוי בגין הילד.`,
  },
  {
    question: 'האם אפשר לדחות נקודת זיכוי משנת הלידה?',
    answer:
      'כן. לפי מדריך רשות המסים, האם רשאית להעביר נקודת זיכוי אחת מתוך נקודות שנת הלידה, בגין כל ילד שנולד, לשנה העוקבת, באמצעות טופס 116ד.',
  },
  {
    question: 'האם דמי לידה חייבים במס?',
    answer:
      'כן. במדריך ״דע זכויותיך וחובותיך״ נכתב שדמי לידה, להבדיל ממענק לידה, הם הכנסה חייבת במס. הביטוח הלאומי מנכה מדמי הלידה מס הכנסה ודמי ביטוח.',
  },
  {
    question: 'למה לידה יוצרת לעיתים קרובות החזר מס?',
    answer:
      'רשות המסים מונה בין הסיבות להפרשי מס קבלת תשלומים מהביטוח הלאומי, כמו דמי לידה, שינויים במצב המשפחתי במהלך השנה ועבודה בחלק משנת המס. ההפרש יכול להיות גם לחובה.',
  },
  {
    question: 'איך מקבלים נקודות זיכוי שהמעסיק לא נתן?',
    answer:
      'לפי מדריך רשות המסים אפשר לפנות למעסיק, להגיש תיאום מס ביישום המקוון או לפנות לפקיד השומה. על שנים קודמות מגישים בקשה להחזר מס.',
  },
];

export default function AfterBirthRefundPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'מיסוי אישי', href: '/personal-tax' },
        { label: 'החזר מס', href: '/personal-tax/tax-refund' },
        { label: 'אחרי לידה' },
      ]}
      eyebrow="הורים"
      title="החזר מס אחרי לידה ולהורים לילדים קטנים"
      lead="לידה משנה את חישוב המס פעמיים: מתווספות נקודות זיכוי בגין הילד, ודמי הלידה מהביטוח הלאומי חייבים במס. אם אחד מהם לא טופל נכון בתלוש, ייתכן שמגיע החזר."
      updated="2026-12-31"
      answer={
        <>
          <strong>בשנת הלידה כל הורה נשוי זכאי ל-{NEWBORN_POINTS} נקודות זיכוי בגין הילד,</strong> ומגיל שנה
          עד שנתיים ל-{CHILD_POINTS[1].mother} נקודות. נקודה שווה {formatCurrency(POINT_MONTHLY)} בחודש. האם
          רשאית לדחות נקודה אחת משנת הלידה לשנה שאחריה. דמי לידה חייבים במס, והביטוח הלאומי מנכה אותו
          במקור. אם הנקודות לא ניתנו בתלוש, מבקשים אותן בתיאום מס או בבקשה להחזר מס.
        </>
      }
      faqHeading="שאלות נפוצות על החזר מס אחרי לידה"
      faqs={faqs}
      sources={[
        { label: 'רשות המסים — מדריך הטבות במס להורים עם ילדים קטנים', href: PARENTS_GUIDE },
        { label: 'רשות המסים — מדריך להגשת בקשה להחזר מס', href: REFUND_GUIDE },
        { label: 'רשות המסים — בקשה להחזר מס (טופס 135), דף השירות', href: REFUND_SERVICE },
        { label: 'רשות המסים — דע זכויותיך וחובותיך 2025', href: KNOW_YOUR_RIGHTS_2025 },
        { label: 'הביטוח הלאומי — דמי לידה, סכום וניכויים', href: BTL_MATERNITY },
      ]}
      related={[
        { label: 'מחשבון החזר מס לשכירים לפי טופס 106', href: '/personal-tax/tax-refund' },
        { label: 'טופס 135: איך מגישים בקשה להחזר מס', href: '/personal-tax/tax-refund/form-135' },
        { label: 'דמי לידה: מה בודקים ואיפה', href: '/employee-rights/maternity-benefits' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ מס. הטבלה מתייחסת להורים נשואים; להורה יחיד, להורים פרודים ולמצבים אחרים חלים כללים שונים. הזכאות נקבעת בידי רשות המסים."
    >
      <h2>נקודות זיכוי לילדים לפי גיל</h2>
      <p>
        ב<a href={PARENTS_GUIDE} target="_blank" rel="noopener noreferrer">מדריך רשות המסים להורים לילדים קטנים</a>{' '}
        מופיעה טבלת סיכום אחת לשנים 2024–2026. הגיל הוא הגיל שמלא לילד בשנת המס. הטבלה כאן מציגה הורים
        נשואים, לשנת המס 2026.
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>נקודות זיכוי בגין ילד, להורים נשואים, שנת המס 2026</caption>
          <thead>
            <tr>
              <th scope="col">גיל הילד בשנת המס</th>
              <th scope="col">אם</th>
              <th scope="col">אב</th>
              <th scope="col">שווי חודשי לאם</th>
            </tr>
          </thead>
          <tbody>
            {CHILD_POINTS.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.mother}</td>
                <td>{row.father === 0 ? '—' : row.father}</td>
                <td>{formatCurrency(row.mother * POINT_MONTHLY)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        המדריך מפרט טבלה נפרדת לילד להורה אחד, וכללים להורים שחיים בנפרד לפי החזקת הילדים וקבלת קצבת
        הילדים. לפי ״דע זכויותיך וחובותיך״, אצל בני זוג נשואים הזיכוי בגין ילדים ניתן רק על המס שחל על
        הכנסה מיגיעה אישית.
      </p>

      <h2>דחיית נקודת זיכוי משנת הלידה</h2>
      <p>
        לידה בסוף השנה מותירה מעט חודשי עבודה לנצל בהם את הנקודות. לכן המדריך מאפשר ״ניוד נקודת זיכוי״:
        האם רשאית להעביר נקודת זיכוי אחת, מתוך נקודות שנת הלידה, בגין כל ילד שנולד, לשנה העוקבת, באמצעות
        טופס 116ד. בבקשה להחזר מס יש לכך שדה ייעודי.
      </p>
      <p>
        מי שביקשה לדחות נקודה צריכה לדרוש אותה בשנה שאחריה. לפי המדריך, אם לא הוגש דוח בשנה הקודמת,
        רישום הנקודה נעשה במשרד השומה, בצירוף בקשה וטופס 106 של השנה הקודמת.
      </p>

      <h2>דמי לידה חייבים במס</h2>
      <p>
        במדריך <a href={KNOW_YOUR_RIGHTS_2025} target="_blank" rel="noopener noreferrer">״דע זכויותיך וחובותיך״</a>{' '}
        נכתב שדמי לידה, להבדיל ממענק לידה, הם הכנסה חייבת במס. לפי{' '}
        <a href={BTL_MATERNITY} target="_blank" rel="noopener noreferrer">הביטוח הלאומי</a>, מדמי הלידה מנוכים
        מס הכנסה, דמי ביטוח לאומי ודמי ביטוח בריאות, ומי שיש לה אישור על הנחה או פטור ממס הכנסה מגישה אותו
        יחד עם התביעה לדמי לידה.
      </p>
      <p>
        הביטוח הלאומי אינו מכיר את התלוש שלכם, והמעסיק אינו מכיר את דמי הלידה. לכן המס השנתי הכולל עשוי
        להיות שונה מסכום הניכויים. רשות המסים מונה קבלת תשלומים מהביטוח הלאומי, שינוי במצב המשפחתי ועבודה
        בחלק מהשנה בין הסיבות להפרשי מס, ומזכירה שההפרש יכול להיות גם לחובה. המדריך מאפשר גם לייחס את דמי
        הלידה לתקופת הזכאות כשהיא נפרסת על שתי שנות מס.
      </p>

      <h2>איך מקבלים את ההחזר?</h2>
      <ol>
        <li>בשנה השוטפת: מעדכנים את המעסיק על הלידה, או מגישים תיאום מס ביישום המקוון של רשות המסים.</li>
        <li>
          על שנים קודמות: מגישים בקשה להחזר מס וממלאים את שדות נקודות הזיכוי לילדים לפי המצב המשפחתי.
        </li>
        <li>מצרפים אישור מהביטוח הלאומי על דמי לידה או שמירת היריון, ומדווחים עליהם כתקבול חייב במס.</li>
      </ol>
      <p>
        את האומדן השנתי אפשר לחשב ב<Link href="/personal-tax/tax-refund">מחשבון החזר המס</Link>, שמחשב נקודות
        ילדים לפי שנת הלידה להורה נשוי. את ההגשה עצמה מסביר{' '}
        <Link href="/personal-tax/tax-refund/form-135">מדריך טופס 135</Link>.
      </p>
    </GuideArticle>
  );
}
