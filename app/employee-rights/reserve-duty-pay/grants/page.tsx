import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';

const PAGE_PATH = '/employee-rights/reserve-duty-pay/grants';
const IDF_POLICY_2026 =
  'https://www.miluim.idf.il/articles-list/מדיניות-תגמולים-מענקים-והטבות-למשרתי-המילואים-שנת-2026/';
const GOV_DECISION_3812 =
  'https://www.gov.il/BlobFolder/pmopolicy/dec3812-2026a/he/Gov_Dec_dec3812250126.pdf';
const IDF_FIGHTER = 'https://www.miluim.idf.il/articles-list/כרטיס-fighter-הארנק-הדיגיטלי';
const IDF_CALLED_UP = 'https://www.miluim.idf.il/articles-list/מגוייסים-למילואים';
const IDF_REWARDS_2025 = 'https://www.miluim.idf.il/articles-list/תגמולים-2025/';
// משרד האוצר, הודעה מיום 9.4.2026: "תקציב המדינה לשנת 2026 אושר בכנסת". נקרא ב-1.1.2027.
const MOF_BUDGET_2026 = 'https://www.gov.il/he/pages/press_090426b';

/**
 * כל הסכומים בעמוד: החלטת ממשלה 3812 מיום 25.1.2026 ועמוד המדיניות לשנת 2026 באתר המילואים של צה״ל.
 * נקראו ב-1.1.2027 (עמוד צה״ל בדפדפן, ההחלטה בקריאה נפרדת). המדרגים לפי הסדר: א׳+, א׳, ב׳, ג׳, ד׳, ה׳.
 */
const TIERS = ['א׳+', 'א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳'] as const;

/** מענק הוצאות אישיות: ₪ ליום, מהיום ה-41 (סעיף 17 להחלטה). */
const PERSONAL_EXPENSES_PER_DAY = [46, 39, 31, 31, 18, 11] as const;
/** מענק משפחה מוגדל: ₪ ליום מהיום ה-41 (כולל), להורים לילד עד גיל 14 (סעיף 18). */
const FAMILY_PER_DAY = [83, 71, 60, 60, 33, 21] as const;
/** תגמול מיוחד: ₪ ליום, מהיום ה-61 כולל (סעיף 15). */
const SPECIAL_REWARD_PER_DAY = [133, 113, 86, 60, 40, 30] as const;

/** מענק כלכלת הבית המוגדל: חד־פעמי, למדרגים א׳+, א׳ ו-ב׳, 45 ימי שירות ב-2026 (סעיף 5). */
const HOUSEHOLD_GRANT = [1_250, 1_065, 815] as const;
const HOUSEHOLD_MIN_DAYS = 45;

/** הארנק הדיגיטלי (כרטיס Fighter): ₪ ליום לפי טווח הימים, ותקרה. מדרגים א׳+, א׳ ו-ב׳, 10 ימים לפחות ב-2026. */
const WALLET: readonly { tier: string; days1to30: number; days31to45: number; from46: number; cap: number }[] = [
  { tier: 'א׳+', days1to30: 45, days31to45: 120, from46: 70, cap: 5_000 },
  { tier: 'א׳', days1to30: 40, days31to45: 100, from46: 60, cap: 4_250 },
  { tier: 'ב׳', days1to30: 30, days31to45: 80, from46: 45, cap: 3_250 },
];
const WALLET_MIN_DAYS = 10;

/** שובר חופשה 2026: סכום ביום ה-45, תוספת ליום בימים 46–60 ותקרה; בלי ילדים ועם ילד עד גיל 14 (סעיף 8). */
const VOUCHER: readonly { tier: string; base: number; perDay: number; cap: number; baseChild: number; perDayChild: number; capChild: number }[] = [
  { tier: 'א׳+', base: 2_630, perDay: 58, cap: 3_500, baseChild: 3_375, perDayChild: 75, capChild: 4_500 },
  { tier: 'א׳', base: 2_200, perDay: 50, cap: 2_950, baseChild: 2_925, perDayChild: 65, capChild: 3_900 },
  { tier: 'ב׳', base: 1_700, perDay: 40, cap: 2_300, baseChild: 2_250, perDayChild: 50, capChild: 3_000 },
  { tier: 'ג׳ ו-ד׳', base: 780, perDay: 18, cap: 1_050, baseChild: 1_020, perDayChild: 22, capChild: 1_350 },
  { tier: 'ה׳', base: 605, perDay: 13, cap: 800, baseChild: 760, perDayChild: 16, capChild: 1_000 },
];
const VOUCHER_MIN_DAYS = 45;

const SPECIAL_FAMILY_GRANT = 2_000;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מענקים למשרתי מילואים 2026: מי מקבל מה ומתי',
  description:
    'המענקים שמשלם צה״ל למשרתי מילואים על שירות ב-2026, לפי החלטת הממשלה ואתר המילואים: מענק הוצאות אישיות, מענק משפחה, התגמול המיוחד, הארנק הדיגיטלי ושובר החופשה, לפי מדרג.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'אילו מענקים מקבלים משרתי מילואים על שירות ב-2026?',
    answer:
      'לפי החלטת ממשלה 3812 ואתר המילואים של צה״ל: מענק הוצאות אישיות, מענק משפחה מוגדל, תגמול מיוחד, מענק כלכלת הבית המוגדל, ארנק דיגיטלי ושובר חופשה. הסכומים תלויים במדרג הפעילות של היחידה ובמספר ימי השירות.',
  },
  {
    question: 'מה זה מדרג פעילות?',
    answer:
      'ההחלטה מחלקת את היחידות לשישה מדרגים, בסדר יורד: א׳+, א׳, ב׳, ג׳, ד׳ ו-ה׳. רוב המענקים גבוהים יותר במדרגים הגבוהים, וחלקם ניתנים רק במדרגים א׳+, א׳ ו-ב׳.',
  },
  {
    question: 'מתי משולם התגמול המיוחד על שירות ב-2026?',
    answer:
      'לפי אתר המילואים של צה״ל, התגמול המיוחד לשנת 2026 ישולם ב-1.5.2027, לחשבון הבנק.',
  },
  {
    question: 'האם המענקים האלה משולמים על ידי הביטוח הלאומי?',
    answer:
      'לא. הביטוח הלאומי משלם את תגמול המילואים הבסיסי. המענקים שבעמוד הזה ניתנים במסגרת מתווה הממשלה וצה״ל: התגמול המיוחד ומענק כלכלת הבית משולמים לחשבון הבנק, והארנק הדיגיטלי ושובר החופשה נטענים לכרטיס דיגיטלי.',
  },
  {
    question: 'מה המענקים על שירות ב-2027?',
    answer:
      'ב-1.1.2027 לא מצאנו באתר המילואים של צה״ל או באתר הממשלה מתווה מענקים לשירות משנת 2027. הסכומים בעמוד מתייחסים לשירות ב-2026 בלבד.',
  },
];

export default function ReserveDutyGrantsPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'זכויות עובדים', href: '/employee-rights' },
        { label: 'תגמולי מילואים', href: '/employee-rights/reserve-duty-pay' },
        { label: 'מענקים 2026' },
      ]}
      eyebrow="מענקי מילואים"
      title="מענקים למשרתי מילואים 2026: מי מקבל מה ומתי"
      lead="מעבר לתגמול מהביטוח הלאומי, צה״ל משלם מענקים לפי מספר ימי השירות ולפי מדרג הפעילות של היחידה. העמוד מרכז את מתווה 2026 כפי שפורסם, עם הסכומים לכל מדרג."
      updated="2027-01-01"
      answer={
        <>
          <strong>
            המענקים על שירות ב-2026 נקבעו בהחלטת ממשלה 3812, והם תלויים במדרג הפעילות ובמספר ימי השירות.
          </strong>{' '}
          שלושה מהם משולמים לפי יום: מענק הוצאות אישיות ומענק משפחה מהיום ה-41, ותגמול מיוחד מהיום ה-61.
          לצדם יש מענק חד־פעמי, ארנק דיגיטלי ושובר חופשה. למתווה לשירות ב-2027 לא מצאנו פרסום רשמי
          ב-1.1.2027.
        </>
      }
      faqHeading="שאלות נפוצות על מענקי מילואים"
      faqs={faqs}
      sources={[
        { label: 'צה״ל, אתר המילואים — מדיניות תגמולים, מענקים והטבות לשנת 2026', href: IDF_POLICY_2026 },
        { label: 'החלטת ממשלה 3812 מיום 25.1.2026 (PDF)', href: GOV_DECISION_3812 },
        { label: 'צה״ל, אתר המילואים — כרטיס Fighter, הארנק הדיגיטלי', href: IDF_FIGHTER },
        { label: 'צה״ל, אתר המילואים — מגויסים למילואים', href: IDF_CALLED_UP },
        { label: 'צה״ל, אתר המילואים — תגמולים 2025', href: IDF_REWARDS_2025 },
        { label: 'משרד האוצר — תקציב המדינה לשנת 2026 אושר בכנסת (9.4.2026)', href: MOF_BUDGET_2026 },
      ]}
      related={[
        { label: 'איך מחשבים תגמולי מילואים', href: '/employee-rights/reserve-duty-pay/calculation' },
        { label: 'נקודות זיכוי למשרתי מילואים לוחמים', href: '/employee-rights/reserve-duty-pay/credit-points' },
        { label: 'זכויות משרתי מילואים בעבודה', href: '/employee-rights/reserve-duty-pay/work-rights' },
        { label: 'מילואים לשכיר: מי משלם ומה המעסיק חייב', href: '/employee-rights/reserve-duty-pay/employee' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ. הזכאות האישית, המדרג וספירת הימים נקבעים בצה״ל. הסכומים לפי הפרסומים הרשמיים לשירות ב-2026. מתווה לשירות ב-2027 לא נמצא במועד הבדיקה."
    >
      <h2>איך המתווה בנוי</h2>
      <p>
        לפי <a href={IDF_POLICY_2026} target="_blank" rel="noopener noreferrer">עמוד המדיניות לשנת 2026 באתר המילואים</a>{' '}
        ולפי <a href={GOV_DECISION_3812} target="_blank" rel="noopener noreferrer">החלטת ממשלה 3812</a>,
        המענקים ניתנים על שירות מילואים שבוצע אחרי 1.1.2026. היחידות מחולקות לשישה מדרגי פעילות, בסדר
        יורד: {TIERS.join(', ')}. גם שירות בצו שגרה נספר לצורך הזכאות, ולא רק שירות בצו 8.
      </p>
      <p>
        את המדרג של היחידה ואת ספירת הימים קובע צה״ל. לפי עמוד המדיניות, את המדרג מבררים במוקד
        המילואים, בטלפון 1111 שלוחה 4 ואז שלוחה 1.
      </p>
      <p>
        ההחלטה הותנתה באישור חוק התקציב לשנת 2026. לפי{' '}
        <a href={MOF_BUDGET_2026} target="_blank" rel="noopener noreferrer">הודעת משרד האוצר מ-9.4.2026</a>,
        תקציב המדינה לשנת 2026 אושר בכנסת.
      </p>

      <h2>שלושת המענקים שמשולמים לפי יום</h2>
      <div className="overflow-x-auto">
        <table>
          <caption>מענקים יומיים על שירות ב-2026, בשקלים ליום, לפי מדרג</caption>
          <thead>
            <tr>
              <th scope="col">מדרג</th>
              <th scope="col">הוצאות אישיות (מהיום ה-41)</th>
              <th scope="col">משפחה מוגדל (מהיום ה-41)</th>
              <th scope="col">תגמול מיוחד (מהיום ה-61)</th>
            </tr>
          </thead>
          <tbody>
            {TIERS.map((tier, index) => (
              <tr key={tier}>
                <th scope="row">{tier}</th>
                <td>{formatCurrency(PERSONAL_EXPENSES_PER_DAY[index])}</td>
                <td>{formatCurrency(FAMILY_PER_DAY[index])}</td>
                <td>{formatCurrency(SPECIAL_REWARD_PER_DAY[index])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>מענק הוצאות אישיות:</strong> למי ששירת 40 ימים ב-2026, בכל סוג צו. לפי המתווה, ימי
          צו 8 מ-7.10.2023 עד 31.12.2025 נספרים לצורך 40 הימים. ההחלטה קובעת תשלום על כל יום שאחרי
          היום ה-40. בעמוד של צה״ל מופיע במקום אחד גם חישוב מהיום ה-31, והטבלה כאן לפי ההחלטה.
        </li>
        <li>
          <strong>מענק משפחה מוגדל:</strong> למי ששירת 40 ימים ב-2026 ויש לו ילד עד גיל 14.
        </li>
        <li>
          <strong>תגמול מיוחד:</strong> מהיום ה-61, כולל. ימי צו 8 מ-7.10.2023 עד 31.12.2025 נספרים
          לצורך 60 הימים. לפי אתר המילואים, התגמול המיוחד לשנת 2026 ישולם ב-1.5.2027 לחשבון הבנק.
        </li>
      </ul>
      <p>
        ימי צו 8 מהשנים הקודמות נספרים רק כדי להגיע לסף. לפי ההחלטה, התשלום עצמו הוא על ימי שירות
        שבוצעו ב-2026, מעבר לסף.
      </p>

      <h2>מענקים חד־פעמיים</h2>
      <ul>
        <li>
          <strong>מענק כלכלת הבית המוגדל:</strong> למדרגים א׳+, א׳ ו-ב׳, למי ששירת {HOUSEHOLD_MIN_DAYS}{' '}
          ימים ב-2026: {HOUSEHOLD_GRANT.map((amount) => formatCurrency(amount)).join(', ')} בהתאמה.
          לפי אתר המילואים המענק חד־פעמי, לשנת 2026 בלבד, והוא משולם בספטמבר לחשבון הבנק.
        </li>
        <li>
          <strong>מענק משפחה מיוחדת:</strong> {formatCurrency(SPECIAL_FAMILY_GRANT)}, חד־פעמי, למי
          ששירת {HOUSEHOLD_MIN_DAYS} ימים לפחות ב-2026 והוא הורה לתלמיד בחינוך המיוחד או לילד שזכאי
          לגמלת ילד נכה.
        </li>
      </ul>

      <h2>הארנק הדיגיטלי (כרטיס Fighter)</h2>
      <p>
        לפי <a href={IDF_FIGHTER} target="_blank" rel="noopener noreferrer">אתר המילואים</a>, הארנק ניתן
        למי ששירת לפחות {WALLET_MIN_DAYS} ימי מילואים ב-2026, בכל סוג צו, ביחידות במדרג א׳+, א׳ או ב׳.
        הסכום נצבר לפי יום, עד תקרה:
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>הארנק הדיגיטלי לשירות ב-2026: שקלים ליום ותקרה</caption>
          <thead>
            <tr>
              <th scope="col">מדרג</th>
              <th scope="col">ימים 1–30</th>
              <th scope="col">ימים 31–45</th>
              <th scope="col">מהיום ה-46</th>
              <th scope="col">תקרה</th>
            </tr>
          </thead>
          <tbody>
            {WALLET.map((row) => (
              <tr key={row.tier}>
                <th scope="row">{row.tier}</th>
                <td>{formatCurrency(row.days1to30)}</td>
                <td>{formatCurrency(row.days31to45)}</td>
                <td>{formatCurrency(row.from46)}</td>
                <td>{formatCurrency(row.cap)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        לפי אתר המילואים, הכרטיס מיועד לפנאי, לרווחה ולתשלום אגרות, בישראל בלבד ובלי משיכת מזומן,
        ואפשר לממש אותו עד 31.12.2028. הכרטיס דיגיטלי, והוא אינו משויך לחשבון הבנק הפרטי. הזכאות
        מחושבת לפי שירות שהסתיים לפחות חודשיים לפני מועד מתן הזכאות.
      </p>

      <h2>שובר חופשה</h2>
      <p>
        לפי המתווה, שובר החופשה ניתן למי ששירת לפחות {VOUCHER_MIN_DAYS} ימים בין 1.1.2026 ל-31.12.2026,
        בכל סוג צו. הזכאות חד־פעמית, והיא תינתן עד סוף 2028. השובר נטען לכרטיס הדיגיטלי. התוספת ליום
        שבטבלה היא סכום מעוגל, כפי שמופיע במתווה.
      </p>
      <div className="overflow-x-auto">
        <table>
          <caption>שובר חופשה 2026, בשקלים: סכום ביום ה-45, תוספת ליום בימים 46–60 ותקרה</caption>
          <thead>
            <tr>
              <th scope="col">מדרג</th>
              <th scope="col">בלי ילדים: בסיס / ליום / תקרה</th>
              <th scope="col">עם ילד מתחת לגיל 14: בסיס / ליום / תקרה</th>
            </tr>
          </thead>
          <tbody>
            {VOUCHER.map((row) => (
              <tr key={row.tier}>
                <th scope="row">{row.tier}</th>
                <td>{formatCurrency(row.base)} / {formatCurrency(row.perDay)} / {formatCurrency(row.cap)}</td>
                <td>{formatCurrency(row.baseChild)} / {formatCurrency(row.perDayChild)} / {formatCurrency(row.capChild)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>קרן הסיוע</h2>
      <p>
        בנוסף למענקים הקבועים, עמוד המדיניות לשנת 2026 מפרט מסלולים דרך קרן הסיוע למשרתי המילואים:
        השתתפות בקייטנות, מענק בחופשת לידה וסיוע במעבר דירה. למסלולים האלה יש תנאים ותקרות, ולפי
        אתר המילואים תקציב הקרן מוגבל והסכומים שבתקנון משוערים. הפרטים ומסלולים נוספים באתר המילואים.
      </p>

      <h2>איך הכסף מגיע</h2>
      <p>
        לפי אתר המילואים, התגמול המיוחד ומענק כלכלת הבית משולמים לחשבון הבנק, והארנק הדיגיטלי ושובר
        החופשה נטענים לכרטיס דיגיטלי. ב
        <a href={IDF_CALLED_UP} target="_blank" rel="noopener noreferrer">עמוד המגויסים בצו 8</a> נכתב
        שהתגמולים והמענקים משולמים לחשבון הבנק לפי הפרטים שמעודכנים במערכות צה״ל.
      </p>

      <h2>המענקים השנתיים שמשולמים במאי</h2>
      <p>
        לפי <a href={IDF_REWARDS_2025} target="_blank" rel="noopener noreferrer">עמוד התגמולים באתר המילואים</a>,
        בתחילת מאי משולמים תגמולים שנתיים בגין השירות בשנה הקלנדרית הקודמת: התגמול המיוחד, שאינו חייב
        בניכוי מס, והתגמול הנוסף, שמשולם באמצעות רשות המסים ומחושב אחרי ניכוי מס. העמוד מפרט את
        המדרגות בגין שירות ב-2025, ששולמו במאי 2026. טבלה מקבילה של התגמול הנוסף בגין שירות ב-2026 לא
        מצאנו במועד הבדיקה.
      </p>

      <h2>מה לא נכלל כאן</h2>
      <p>
        העמוד עוסק במענקים שמשלם צה״ל. התגמול הבסיסי מהביטוח הלאומי מוסבר בעמוד{' '}
        <Link href="/employee-rights/reserve-duty-pay/calculation">איך מחשבים תגמולי מילואים</Link>,
        והטבת המס ללוחמים בעמוד{' '}
        <Link href="/employee-rights/reserve-duty-pay/credit-points">נקודות זיכוי למשרתי מילואים לוחמים</Link>.
      </p>
    </GuideArticle>
  );
}
