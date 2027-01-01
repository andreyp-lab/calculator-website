import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { cityDiscountsByPrefix } from '@/lib/data/arnona-discount-groups';

const PAGE_PATH = '/real-estate/arnona-discount/senior-citizens';
const INTERIOR_TABLE =
  'https://www.gov.il/BlobFolder/guide/tax/he/Guides_arnona_arnona-extrainstructions-22-11-23.pdf';
const INTERIOR_ARNONA = 'https://www.gov.il/he/pages/tax';
const SENIORS_GUIDE = 'https://www.gov.il/he/pages/benefits_shvyon?chapterIndex=13';

// משרד הפנים, טבלת "סוגי ההנחות בארנונה" (מקושרת מעמוד הארנונה של המשרד, שעודכן ב-9.9.2026),
// והמדריך לאזרחים ותיקים, פרק הרשויות המקומיות. נקראו ב-31.12.2026 ושוב ב-1.1.2027.
const SENIOR_RULES = {
  pensionOnlyMaxPercent: 25,
  incomeTestPercent: 30,
  incomeSupplementPercent: 100,
  nursingMaxPercent: 70,
  areaCapSqm: 100,
} as const;

const CITY_ROWS = cityDiscountsByPrefix(['senior']);

export const metadata: Metadata = withPageSocialMetadata({
  title: 'הנחה בארנונה לאזרח ותיק: כמה אחוזים ומי זכאי',
  description:
    'הנחות הארנונה לאזרחים ותיקים: עד 25% למקבלי קצבת זקנה, 30% לפי מבחן הכנסה ו-100% למקבלי השלמת הכנסה, על 100 מ״ר ראשונים. כולל ההנחות בצווי הערים הגדולות.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'כמה הנחה בארנונה מקבל אזרח ותיק?',
    answer: `לפי טבלת משרד הפנים והמדריך לאזרחים ותיקים: מקבל קצבת זקנה בלי השלמת הכנסה, עד ${SENIOR_RULES.pensionOnlyMaxPercent}% לפי החלטת הרשות; אזרח ותיק שסך הכנסותיו אינו עולה על השכר הממוצע, ${SENIOR_RULES.incomeTestPercent}% (הנחת חובה); מקבל קצבת זקנה עם השלמת הכנסה, ${SENIOR_RULES.incomeSupplementPercent}%. בכל המקרים על ${SENIOR_RULES.areaCapSqm} המ״ר הראשונים של הדירה.`,
  },
  {
    question: 'האם ההנחה חלה על כל שטח הדירה?',
    answer: `לא. ההנחות לאזרחים ותיקים ניתנות על ${SENIOR_RULES.areaCapSqm} המ״ר הראשונים של דירת המגורים. על שאר השטח משלמים ארנונה מלאה.`,
  },
  {
    question: 'האם אפשר לקבל גם הנחת אזרח ותיק וגם הנחה לפי הכנסה?',
    answer:
      'לא. לפי משרד הפנים, מי שזכאי ליותר מהנחה אחת מקבל רק את ההנחה הגבוהה מביניהן.',
  },
  {
    question: 'האם ההנחה ניתנת אוטומטית?',
    answer:
      'לא בהכרח. לפי המדריך לאזרחים ותיקים, ההנחה של 30% ניתנת על סמך בקשה חתומה או הצהרה בכתב שמוגשת לרשות המקומית. ההנחות שבמסלול הרשות ניתנות לפי החלטת הרשות המקומית.',
  },
  {
    question: 'שני אזרחים ותיקים גרים באותה דירה. מה תקרת ההכנסה?',
    answer:
      'לפי המדריך לאזרחים ותיקים, כשבדירה מתגורר יותר מאזרח ותיק אחד, ההנחה של 30% ניתנת רק אם סך ההכנסות של כל המתגוררים בדירה, מכל מקור, אינו עולה על 150% מהשכר הממוצע. ההנחה ניתנת לאזרח ותיק אחד בדירה.',
  },
];

export default function ArnonaSeniorDiscountPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'נדל״ן', href: '/real-estate' },
        { label: 'הנחה בארנונה', href: '/real-estate/arnona-discount' },
        { label: 'אזרח ותיק' },
      ]}
      eyebrow="הנחות ארנונה"
      title="הנחה בארנונה לאזרח ותיק"
      lead="לאזרחים ותיקים יש כמה הנחות בארנונה, והן שונות זו מזו בשיעור ובתנאים. חלקן חובה על הרשות וחלקן בשיקול דעתה, ולכן השיעור בפועל משתנה מעיר לעיר."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            אזרח ותיק זכאי להנחה של {SENIOR_RULES.incomeTestPercent}% בארנונה אם סך הכנסותיו אינו עולה על
            השכר הממוצע, ולהנחה של {SENIOR_RULES.incomeSupplementPercent}% אם הוא מקבל קצבת זקנה עם השלמת
            הכנסה.
          </strong>{' '}
          למקבל קצבת זקנה בלי השלמת הכנסה הרשות רשאית לתת עד {SENIOR_RULES.pensionOnlyMaxPercent}%. כל
          ההנחות חלות על {SENIOR_RULES.areaCapSqm} המ״ר הראשונים של הדירה, וניתנת רק ההנחה הגבוהה
          מביניהן.
        </>
      }
      faqHeading="שאלות נפוצות על הנחת ארנונה לאזרחים ותיקים"
      faqs={faqs}
      sources={[
        { label: 'משרד הפנים — טבלת סוגי ההנחות בארנונה', href: INTERIOR_TABLE },
        { label: 'משרד הפנים — ארנונה, עמוד המידע (עודכן 9.9.2026)', href: INTERIOR_ARNONA },
        { label: 'המשרד לשוויון חברתי — מדריך לאזרחים ותיקים, פרק הרשויות המקומיות (עודכן 13.3.2024)', href: SENIORS_GUIDE },
      ]}
      related={[
        { label: 'הנחה בארנונה לפי הכנסה: טבלה ומחשבון', href: '/real-estate/arnona-discount' },
        { label: 'הנחה בארנונה לנכים', href: '/real-estate/arnona-discount/disability' },
        { label: 'מחשבון ארנונה לפי עיר', href: '/real-estate/arnona' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. השיעורים הארציים נלקחו ממסמכי משרד הפנים והמשרד לשוויון חברתי ולא מנוסח התקנות עצמן. ההנחה בפועל נקבעת בצו ובהחלטות של כל רשות מקומית, ויש לבדוק אותה מול מחלקת הגבייה."
    >
      <h2>ההנחות לאזרח ותיק</h2>
      <p>
        ב<a href={INTERIOR_TABLE} target="_blank" rel="noopener noreferrer">טבלת ההנחות של משרד הפנים</a>{' '}
        וב<a href={SENIORS_GUIDE} target="_blank" rel="noopener noreferrer">מדריך לאזרחים ותיקים</a> מופיעים
        ההנחות האלה לאזרח ותיק, כולן על {SENIOR_RULES.areaCapSqm} המ״ר הראשונים של דירת המגורים:
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>הנחות ארנונה לאזרחים ותיקים לפי מסמכי משרד הפנים</caption>
          <thead>
            <tr><th scope="col">מי</th><th scope="col">שיעור ההנחה</th><th scope="col">חובה או רשות</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">מקבל קצבת זקנה, בלי השלמת הכנסה</th>
              <td>עד {SENIOR_RULES.pensionOnlyMaxPercent}%</td>
              <td>בשיקול דעת הרשות</td>
            </tr>
            <tr>
              <th scope="row">אזרח ותיק שסך הכנסותיו אינו עולה על השכר הממוצע</th>
              <td>{SENIOR_RULES.incomeTestPercent}%</td>
              <td>הנחת חובה לפי חוק האזרחים הוותיקים, בהגשת בקשה</td>
            </tr>
            <tr>
              <th scope="row">מקבל קצבת זקנה עם השלמת הכנסה, או קצבת זקנה לנכה</th>
              <td>{SENIOR_RULES.incomeSupplementPercent}%</td>
              <td>הנחת חובה לפי חוק האזרחים הוותיקים; בטבלה יש גם שורת רשות של עד 100% לפי התקנות</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>מבחן ההכנסה להנחה של {SENIOR_RULES.incomeTestPercent}%</h2>
      <p>
        לפי המדריך לאזרחים ותיקים, ההנחה ניתנת לאזרח ותיק שסך כל הכנסותיו, מכל מקור, אינו עולה על השכר
        הממוצע במשק. אם בדירה גר יותר מאזרח ותיק אחד, ההנחה ניתנת רק אם סך ההכנסות של כל המתגוררים
        בדירה, מכל מקור, אינו עולה על 150% מהשכר הממוצע. ההנחה ניתנת על דירת מגורים אחת ולאזרח ותיק אחד
        בדירה, ומבקשים אותה בבקשה חתומה או בהצהרה בכתב לרשות המקומית. לפי המדריך, אותם תנאים חלים גם על
        הפטור המלא למקבלי השלמת הכנסה.
      </p>

      <h2>אזרח ותיק שמקבל גמלת סיעוד</h2>
      <p>
        לפי טבלת משרד הפנים, הרשות רשאית לתת למקבל גמלת סיעוד הנחה של עד {SENIOR_RULES.nursingMaxPercent}%.
        לגבי השטח יש הבדל בין המקורות: בטבלת משרד הפנים כתוב שאין מגבלת שטח, ואילו במדריך לאזרחים ותיקים
        נכתב שההנחה חלה על {SENIOR_RULES.areaCapSqm} המ״ר הראשונים. לכן בודקים את הנושא מול הרשות המקומית.
      </p>

      <h2>איך זה נראה בצווי הערים</h2>
      <p>
        ההנחות שבשיקול דעת אינן זהות בכל עיר. הטבלה מציגה את הנחות האזרח הוותיק כפי שנקראו בצו הארנונה או
        בדף ההנחות של כל עירייה שבמחשבון הארנונה של האתר. היא אינה רשימה מלאה: הנחת החובה של{' '}
        {SENIOR_RULES.incomeTestPercent}% לפי חוק האזרחים הוותיקים חלה בכל רשות, גם אם אינה מופיעה בשורות
        של עיר מסוימת, ובחלק מהצווים השיעור מנוסח כתקרה (״עד״).
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>הנחות לאזרחים ותיקים כפי שנקראו אצל העיריות שבמחשבון הארנונה</caption>
          <thead>
            <tr>
              <th scope="col">עיר</th>
              <th scope="col">ההנחה בצו</th>
              <th scope="col">שיעור</th>
              <th scope="col">שטח</th>
            </tr>
          </thead>
          <tbody>
            {CITY_ROWS.map((row) => (
              <tr key={`${row.city}-${row.discount.id}`}>
                <th scope="row">{row.city} ({row.year})</th>
                <td>{row.discount.label}</td>
                <td>{row.discount.percent}%</td>
                <td>{row.discount.maxSqm ? `עד ${row.discount.maxSqm} מ״ר` : 'ללא הגבלה בצו'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        את הארנונה אחרי ההנחה אפשר לחשב ב<Link href="/real-estate/arnona">מחשבון הארנונה</Link>: בוחרים
        עיר, אזור ושטח, ומסמנים את ההנחה.
      </p>

      <h2>רק הנחה אחת, והגבוהה מביניהן</h2>
      <p>
        לפי עמוד הארנונה של משרד הפנים, מי שזכאי לשתי הנחות או יותר מקבל הנחה אחת בלבד, הגבוהה מביניהן,
        וגם בדירה שבה גרים שני תושבים שזכאים להנחות שונות ניתנת הנחה אחת. לכן אזרח ותיק שהכנסת משק
        הבית שלו נמוכה יכול לבדוק גם את <Link href="/real-estate/arnona-discount">ההנחה לפי מבחן הכנסה</Link>,
        שעשויה להיות גבוהה יותר.
      </p>
    </GuideArticle>
  );
}
