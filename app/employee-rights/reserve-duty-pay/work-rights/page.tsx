import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';

const PAGE_PATH = '/employee-rights/reserve-duty-pay/work-rights';
const LABOR_ABSENCE = 'https://www.gov.il/he/pages/work-absence-due-to-reserve-service';
const LABOR_RIGHTS = 'https://www.gov.il/he/pages/reserves-rights1';
const LABOR_EXTENSION = 'https://www.gov.il/he/pages/reserve-protection2';
const EXTENSION_ORDER =
  'https://www.gov.il/BlobFolder/reports/reserve-protection2/he/workers-rights_order14498.pdf';
const IDF_LEGAL = 'https://www.miluim.idf.il/articles-list/ייצוג-משפטי';

// משרד העבודה, "היעדרות מעבודה עקב שירות מילואים" ו"הרחבת ההגנה על משרתי מילואים". נקרא ב-1.1.2027.
const PROTECTED_DAYS_AFTER_SERVICE = 30;
const EXTENDED_PROTECTION_UNTIL_DAY = 60;
const EXTENDED_MIN_CUMULATIVE_DAYS = 60;
const EXTENDED_MIN_CONSECUTIVE_DAYS = 7;

// צו ההרחבה, סעיף 12: ימי היעדרות בתשלום לבן או בת זוג, לפי ימי המילואים המצטברים של המשרת בשנה קלנדרית.
const SPOUSE_ABSENCE_DAYS: readonly (readonly [string, number])[] = [
  ['31–60', 2],
  ['61–90', 4],
  ['91–120', 6],
  ['121 ומעלה', 8],
];

export const metadata: Metadata = withPageSocialMetadata({
  title: 'זכויות משרתי מילואים בעבודה: פיטורים, היקף משרה ובני זוג',
  description:
    'ההגנה על משרתי מילואים בעבודה לפי משרד העבודה: איסור פיטורים בזמן השירות ו-30 יום אחריו, ההרחבה עד 60 יום, שמירת היקף המשרה, ותק ופנסיה, וזכויות בני הזוג.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'האם מותר לפטר עובד בזמן מילואים?',
    answer: `לפי משרד העבודה, אסור לפטר עובד בגלל שירות מילואים. בזמן השירות, וב-${PROTECTED_DAYS_AFTER_SERVICE} הימים שאחרי שירות של יותר מיומיים רצופים, אין לפטר אלא בהיתר של ועדת התעסוקה.`,
  },
  {
    question: 'כמה זמן אחרי המילואים העובד מוגן מפיטורים?',
    answer: `${PROTECTED_DAYS_AFTER_SERVICE} ימים אחרי שירות של יותר מיומיים רצופים. לפי משרד העבודה, צו הרחבה משנת 2026 מאריך את ההגנה מפיטורים עד היום ה-${EXTENDED_PROTECTION_UNTIL_DAY} למי שנעדר ${EXTENDED_MIN_CUMULATIVE_DAYS} ימי מילואים מצטברים או יותר בשנה קלנדרית ושירת לפחות ${EXTENDED_MIN_CONSECUTIVE_DAYS} ימים רצופים. הצו אינו חל על המגזר הציבורי, שיש לו הסכם קיבוצי נפרד.`,
  },
  {
    question: 'האם מותר לצמצם את היקף המשרה אחרי חזרה ממילואים?',
    answer: `לפי משרד העבודה, ב-${PROTECTED_DAYS_AFTER_SERVICE} הימים שאחרי השירות אין לצמצם את היקף המשרה או את ההכנסה בלי היתר. צו ההרחבה משנת 2026 אוסר לפגוע בתנאי העבודה גם ב-${PROTECTED_DAYS_AFTER_SERVICE} הימים שאחריהם.`,
  },
  {
    question: 'האם תקופת המילואים נחשבת לוותק?',
    answer:
      'כן. לפי משרד העבודה, תקופת השירות במילואים היא חלק מהוותק של העובד, והעובד והמעסיק ממשיכים לשלם לקרן הפנסיה ולקופת הגמל בעד התקופה.',
  },
  {
    question: 'אילו זכויות יש לבן או בת הזוג של משרת מילואים?',
    answer:
      'לפי משרד העבודה, אסור לפטר עובד בגלל שירות המילואים של בן או בת הזוג. צו ההרחבה מ-2026 מקנה גם ימי היעדרות בתשלום, לפי מספר ימי המילואים המצטברים של המשרת בשנה, בתנאים שמפורטים בצו.',
  },
];

export default function ReserveDutyWorkRightsPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'תגמולי מילואים', href: '/employee-rights/reserve-duty-pay' },
        { label: 'זכויות בעבודה' },
      ]}
      eyebrow="מילואים וזכויות בעבודה"
      title="זכויות משרתי מילואים בעבודה"
      lead="החוק מגן על מקום העבודה של מי שיוצא למילואים, ובחלק מהמקרים גם של בני הזוג. העמוד מרכז את ההגנות כפי שמשרד העבודה מפרסם אותן, ולמי פונים כשהן מופרות."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            אסור לפטר עובד בגלל שירות מילואים, ובזמן השירות וב-{PROTECTED_DAYS_AFTER_SERVICE} הימים
            שאחריו פיטורים מחייבים היתר של ועדת התעסוקה.
          </strong>{' '}
          ההגנה אחרי השירות חלה על שירות של יותר מיומיים רצופים. לפי משרד העבודה, צו הרחבה משנת 2026
          מאריך את ההגנה מפיטורים עד היום ה-{EXTENDED_PROTECTION_UNTIL_DAY} למי ששירת תקופות ארוכות,
          ומוסיף זכויות לבני הזוג.
        </>
      }
      faqHeading="שאלות נפוצות על מילואים ומקום העבודה"
      faqs={faqs}
      sources={[
        { label: 'משרד העבודה — היעדרות מעבודה עקב שירות מילואים', href: LABOR_ABSENCE },
        { label: 'משרד העבודה — זכויות משרתי מילואים ובני זוגם', href: LABOR_RIGHTS },
        { label: 'משרד העבודה — הרחבת ההגנה על משרתי מילואים', href: LABOR_EXTENSION },
        { label: 'צו ההרחבה בעניין זכויות משרתי מילואים (PDF)', href: EXTENSION_ORDER },
        { label: 'צה״ל, אתר המילואים — ייצוג משפטי', href: IDF_LEGAL },
      ]}
      related={[
        { label: 'מילואים לשכיר: מי משלם ומה המעסיק חייב', href: '/employee-rights/reserve-duty-pay/employee' },
        { label: 'איך מחשבים תגמולי מילואים', href: '/employee-rights/reserve-duty-pay/calculation' },
        { label: 'מענקים למשרתי מילואים 2026', href: '/employee-rights/reserve-duty-pay/grants' },
        { label: 'הודעה מוקדמת לפיטורים', href: '/employee-rights/notice-period' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ משפטי. לכל אחת מההגנות יש תנאים וחריגים שמפורטים במקורות הרשמיים, וההכרעה במקרה מסוים נתונה לוועדת התעסוקה, לוועדת הפיקוח ולבית הדין לעבודה."
    >
      <h2>איסור פיטורים בגלל מילואים</h2>
      <p>
        לפי <a href={LABOR_ABSENCE} target="_blank" rel="noopener noreferrer">משרד העבודה</a>, אין לפטר
        עובד בגלל שירות במילואים, קריאה לשירות או שירות צפוי. פיטורים מסיבות אלה בטלים.
      </p>

      <h2>בזמן השירות ו-{PROTECTED_DAYS_AFTER_SERVICE} יום אחריו</h2>
      <p>
        לפי משרד העבודה, במהלך שירות המילואים, וב-{PROTECTED_DAYS_AFTER_SERVICE} הימים שאחרי שירות
        שנמשך יותר מיומיים רצופים, אין לפטר עובד אלא בהיתר של ועדת התעסוקה שפועלת במשרד הביטחון. הימים
        האלה אינם נספרים בימי ההודעה המוקדמת לפיטורים.
      </p>
      <p>
        לפי <a href={LABOR_RIGHTS} target="_blank" rel="noopener noreferrer">עמוד הזכויות של משרד העבודה</a>,
        באותם {PROTECTED_DAYS_AFTER_SERVICE} ימים אין גם לצמצם את היקף המשרה או את ההכנסה של העובד בלי
        היתר, למעט חריגים שמפורטים שם. האיסור חל גם על המעסיק בפועל של עובד קבלן.
      </p>

      <h2>ההרחבה מ-2026: עד היום ה-{EXTENDED_PROTECTION_UNTIL_DAY}</h2>
      <p>
        <a href={LABOR_EXTENSION} target="_blank" rel="noopener noreferrer">משרד העבודה מפרסם</a> צו
        הרחבה שתקופתו מ-1.1.2026, לתקופה בלתי קצובה. לפי <a href={EXTENSION_ORDER} target="_blank" rel="noopener noreferrer">נוסח הצו</a>,
        הוא חל על כל העובדים והמעסיקים, חוץ מהמגזר הציבורי, שעליו חל הסכם קיבוצי נפרד מ-26.3.2026.
        בצו שלוש הגנות לימים 31 עד {EXTENDED_PROTECTION_UNTIL_DAY} שאחרי השירות:
      </p>
      <ul>
        <li>
          <strong>פיטורים:</strong> עובד שנעדר {EXTENDED_MIN_CUMULATIVE_DAYS} ימי מילואים מצטברים או
          יותר בשנה קלנדרית, ושירת לפחות {EXTENDED_MIN_CONSECUTIVE_DAYS} ימים רצופים, אינו מפוטר גם
          בימים האלה, אלא אם יש טעמים מיוחדים והפיטורים אינם בגלל שירות המילואים. לפי הצו, הסעיף הזה
          חל מיום פרסום הצו, 29.4.2026.
        </li>
        <li>
          <strong>חופשה ללא תשלום:</strong> מעסיק אינו מוציא לחל״ת עובד שנעדר בגלל שירות מילואים, גם
          בימים האלה, למעט החריגים שבצו.
        </li>
        <li>
          <strong>תנאי העבודה:</strong> אין לפגוע בתנאי העבודה של משרת המילואים, כולל העברה לתפקיד
          אחר והוספה או גריעה של מטלות. לפי משרד העבודה האיסור גורף, ולוועדת הפיקוח אין סמכות לאשר
          שינוי כזה. הצו מפרט מה אינו נחשב פגיעה.
        </li>
      </ul>
      <p>
        בקשות של מעסיקים לגבי ימים 31 עד {EXTENDED_PROTECTION_UNTIL_DAY} נדונות בוועדת פיקוח במשרד
        העבודה. לפי הצו הוועדה מחליטה בתוך 14 ימים, והפיטורים או החל״ת אינם נכנסים לתוקף עד להחלטה.
        ב-{PROTECTED_DAYS_AFTER_SERVICE} הימים הראשונים הכתובת היא ועדת התעסוקה במשרד הביטחון.
      </p>

      <h2>ותק ופנסיה</h2>
      <p>
        לפי משרד העבודה, תקופת השירות במילואים היא חלק מהוותק של העובד. העובד והמעסיק חייבים להמשיך
        לשלם בעד תקופת המילואים את התשלומים לקופת הגמל ולקרן הפנסיה.
      </p>

      <h2>בני ובנות הזוג של משרתי המילואים</h2>
      <ul>
        <li>
          <strong>איסור פיטורים:</strong> לפי משרד העבודה, אסור למעסיק לפטר עובד בגלל שירות המילואים של
          בן או בת הזוג, או של ההורה האחר של ילדו. ההגנה נוגעת להורים לילד עד גיל 14 או לתלמיד עם צרכים
          מיוחדים.
        </li>
        <li>
          <strong>שעה ביום:</strong> לפי משרד העבודה, עובד במשרה מלאה שבן או בת הזוג שלו משרתים
          במילואים חמישה ימים רצופים לפחות, והוא הורה לילד עד גיל 13, רשאי להיעדר שעה אחת ביום בלי
          ניכוי מהשכר. התנאים המלאים מפורטים בעמוד של משרד העבודה.
        </li>
        <li>
          <strong>ימי היעדרות בתשלום:</strong> צו ההרחבה מ-2026 מקנה לבן או בת הזוג ימי היעדרות בתשלום
          בזמן השירות הפעיל של המשרת, לפי ימי המילואים המצטברים שלו בשנה הקלנדרית. הצו מגדיר מי זכאי,
          למשל הורה לילד מתחת לגיל 14, ויש בו חלופות נוספות. לשורה הראשונה בטבלה נדרש שימי המילואים
          שנספרים יכללו 5 ימים רצופים לפחות. התנאים המלאים בצו.
        </li>
      </ul>
      <div className="overflow-x-auto">
        <table>
          <caption>ימי היעדרות בתשלום לבן או בת זוג, לפי צו ההרחבה</caption>
          <thead>
            <tr><th scope="col">ימי המילואים המצטברים של המשרת בשנה</th><th scope="col">ימי היעדרות בתשלום</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">עד 30</th><td>אין</td></tr>
            {SPOUSE_ABSENCE_DAYS.map(([range, days]) => (
              <tr key={range}><th scope="row">{range}</th><td>{days}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>למי פונים כשהזכויות מופרות</h2>
      <p>
        לפי <a href={IDF_LEGAL} target="_blank" rel="noopener noreferrer">אתר המילואים של צה״ל</a>, ועדת
        התעסוקה מוסמכת לפסוק פיצוי של עד 5 משכורות ולהורות על החזרה לעבודה. באותו עמוד מתואר סיוע
        משפטי במימון משרד הביטחון, שעשויים להיות זכאים לו משרתי מילואים ששירתו יותר מ-3 ימים רצופים
        ונפגעו בעבודה בזמן השירות או ב-{PROTECTED_DAYS_AFTER_SERVICE} הימים שאחריו.
      </p>

      <h2>ומה לגבי הכסף?</h2>
      <p>
        ההגנות בעמוד הזה נוגעות למקום העבודה. על התשלום בזמן השירות אפשר לקרוא בעמוד{' '}
        <Link href="/employee-rights/reserve-duty-pay/employee">מילואים לשכיר</Link>, ועל המענקים שמשלם
        צה״ל בעמוד <Link href="/employee-rights/reserve-duty-pay/grants">מענקים למשרתי מילואים 2026</Link>.
      </p>
    </GuideArticle>
  );
}
