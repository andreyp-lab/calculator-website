import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { cityDiscountsByPrefix } from '@/lib/data/arnona-discount-groups';

const PAGE_PATH = '/real-estate/arnona-discount/disability';
const INTERIOR_TABLE =
  'https://www.gov.il/BlobFolder/guide/tax/he/Guides_arnona_arnona-extrainstructions-22-11-23.pdf';
const INTERIOR_ARNONA = 'https://www.gov.il/he/pages/tax';

// משרד הפנים, טבלת ההנחות בארנונה (מסמך מיום 20.11.2023, מקושר מעמוד הארנונה של המשרד). נקרא ב-31.12.2026.
const DISABILITY_RULES = {
  incapacity75MaxPercent: 80,
  medical90MaxPercent: 40,
  blindMaxPercent: 90,
} as const;

const CITY_ROWS = cityDiscountsByPrefix(['disabled', 'medical', 'blind']);

export const metadata: Metadata = withPageSocialMetadata({
  title: 'הנחה בארנונה לנכים: עד 80% לפי סוג הנכות',
  description:
    'הנחות הארנונה לנכים לפי טבלת משרד הפנים: עד 80% לאי־כושר השתכרות של 75% ומעלה, עד 40% לנכות רפואית של 90% ומעלה ועד 90% לבעלי תעודת עיוור, וההנחות בצווי הערים.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'כמה הנחה בארנונה מקבל נכה?',
    answer: `לפי טבלת משרד הפנים, הרשות רשאית לתת עד ${DISABILITY_RULES.incapacity75MaxPercent}% לנכה שדרגת אי־כושר ההשתכרות שלו 75% ומעלה ומקבל קצבת נכות מלאה, עד ${DISABILITY_RULES.medical90MaxPercent}% למי שנכותו הרפואית 90% ומעלה, ועד ${DISABILITY_RULES.blindMaxPercent}% לבעל תעודת עיוור.`,
  },
  {
    question: 'האם ההנחה לנכים היא חובה על העירייה?',
    answer:
      'לא. לפי טבלת משרד הפנים אלה הנחות שהרשות המקומית רשאית לתת, עד השיעור המרבי. מועצת הרשות קובעת אם לתת אותן ובאיזה שיעור.',
  },
  {
    question: 'האם ההנחה לנכים מוגבלת ל-100 מ״ר?',
    answer:
      'בטבלת משרד הפנים לא מופיעה הגבלת שטח להנחות אלה. הצו של כל רשות יכול לקבוע תנאים, ולכן בודקים מול העירייה.',
  },
  {
    question: 'האם אפשר לצבור הנחת נכות והנחה לפי הכנסה?',
    answer:
      'לא. לפי משרד הפנים, מי שזכאי ליותר מהנחה אחת מקבל רק את ההנחה הגבוהה מביניהן.',
  },
];

export default function ArnonaDisabilityDiscountPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'נדל״ן', href: '/real-estate' },
        { label: 'הנחה בארנונה', href: '/real-estate/arnona-discount' },
        { label: 'נכים' },
      ]}
      eyebrow="הנחות ארנונה"
      title="הנחה בארנונה לנכים"
      lead="הנחת הארנונה לנכים תלויה בסוג הנכות: אי־כושר השתכרות, נכות רפואית או עיוורון. בכל המקרים השיעור הארצי הוא תקרה, והרשות המקומית מחליטה כמה לתת בפועל."
      updated="2026-12-31"
      answer={
        <>
          <strong>
            הרשות המקומית רשאית לתת הנחה בארנונה של עד {DISABILITY_RULES.incapacity75MaxPercent}% לנכה
            שדרגת אי־כושר ההשתכרות שלו 75% ומעלה ומקבל קצבת נכות מלאה.
          </strong>{' '}
          לנכות רפואית של 90% ומעלה התקרה היא {DISABILITY_RULES.medical90MaxPercent}%, ולבעל תעודת עיוור{' '}
          {DISABILITY_RULES.blindMaxPercent}%. אלה שיעורים מרביים: השיעור בפועל נקבע בצו של כל עיר.
        </>
      }
      faqHeading="שאלות נפוצות על הנחת ארנונה לנכים"
      faqs={faqs}
      sources={[
        { label: 'משרד הפנים — טבלת ההנחות בארנונה (מסמך מיום 20.11.2023)', href: INTERIOR_TABLE },
        { label: 'משרד הפנים — ארנונה, עמוד המידע', href: INTERIOR_ARNONA },
      ]}
      related={[
        { label: 'הנחה בארנונה לפי הכנסה: טבלה ומחשבון', href: '/real-estate/arnona-discount' },
        { label: 'הנחה בארנונה לאזרח ותיק', href: '/real-estate/arnona-discount/senior-citizens' },
        { label: 'מחשבון ארנונה לפי עיר', href: '/real-estate/arnona' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. השיעורים הארציים נלקחו מטבלת משרד הפנים ולא מנוסח התקנות עצמן. הזכאות והשיעור בפועל נקבעים בצו ובהחלטות של כל רשות מקומית, לפי אישורי הביטוח הלאומי או הגורם המוסמך."
    >
      <h2>שלושה סוגי זכאות</h2>
      <p>
        ב<a href={INTERIOR_TABLE} target="_blank" rel="noopener noreferrer">טבלת ההנחות של משרד הפנים</a>{' '}
        מופיעות שלוש קבוצות, וכולן הנחות שבשיקול דעת הרשות:
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>הנחות ארנונה לנכים לפי טבלת משרד הפנים: שיעור מרבי</caption>
          <thead>
            <tr><th scope="col">מי</th><th scope="col">הנחה מרבית</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">דרגת אי־כושר השתכרות 75% ומעלה, עם קצבת נכות מלאה</th>
              <td>עד {DISABILITY_RULES.incapacity75MaxPercent}%</td>
            </tr>
            <tr>
              <th scope="row">נכות רפואית 90% ומעלה</th>
              <td>עד {DISABILITY_RULES.medical90MaxPercent}%</td>
            </tr>
            <tr>
              <th scope="row">בעל תעודת עיוור</th>
              <td>עד {DISABILITY_RULES.blindMaxPercent}%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        אי־כושר השתכרות ונכות רפואית הם שני מדדים שונים, ולכל אחד מהם שורה משלו בטבלה. מי שעומד ביותר
        מתנאי אחד מקבל את ההנחה הגבוהה בלבד.
      </p>

      <h2>איך זה נראה בצווי הערים</h2>
      <p>
        מכיוון שההנחות בשיקול דעת, יש ערים שנותנות את השיעור המרבי ויש שנותנות פחות או מוסיפות תנאים.
        הטבלה מציגה את ההנחות כפי שנקראו בצווי הערים שבמחשבון הארנונה של האתר:
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>הנחות לנכים בצווי הארנונה שאומתו באתר</caption>
          <thead>
            <tr>
              <th scope="col">עיר</th>
              <th scope="col">ההנחה בצו</th>
              <th scope="col">שיעור</th>
              <th scope="col">תנאי</th>
            </tr>
          </thead>
          <tbody>
            {CITY_ROWS.map((row) => (
              <tr key={`${row.city}-${row.discount.id}`}>
                <th scope="row">{row.city} ({row.year})</th>
                <td>{row.discount.label}</td>
                <td>{row.discount.percent}%</td>
                <td>{row.discount.conditions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        עיר שאינה מופיעה בטבלה אינה בהכרח עיר בלי הנחה: מוצגות רק הנחות שנקראו בבירור בצו. את הארנונה
        אחרי ההנחה אפשר לחשב ב<Link href="/real-estate/arnona">מחשבון הארנונה</Link>.
      </p>

      <h2>איך מבקשים</h2>
      <p>
        הבקשה מוגשת לרשות המקומית, לפי הנוהל והמסמכים שהיא קובעת. ההנחה אינה מצטברת עם הנחות אחרות:
        לפי משרד הפנים ניתנת ההנחה הגבוהה בלבד, ולכן אפשר לבדוק גם את{' '}
        <Link href="/real-estate/arnona-discount">ההנחה לפי מבחן הכנסה</Link>.
      </p>
    </GuideArticle>
  );
}
