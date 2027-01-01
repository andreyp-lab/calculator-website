import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '@/components/content/GuideArticle';
import { formatCurrency } from '@/lib/utils/formatters';

const PAGE_PATH = '/personal-tax/tax-refund/life-insurance';
const REFUND_GUIDE = 'https://www.gov.il/he/pages/tax-return-application-guide';
const KNOW_YOUR_RIGHTS_2025 =
  'https://www.gov.il/BlobFolder/generalpage/income-tax-guide-knowyourright/he/Guides_IncomeTax_da-2025.pdf';
const MONTHLY_BOOKLET_2026 =
  'https://www.gov.il/BlobFolder/generalpage/income-tax-monthly-deductions-booklet/he/generalInformation_income-tax-monthly-deductions-booklet_monthly-deductions-booklet-2026.pdf';

// רשות המסים, "דע זכויותיך וחובותיך" 2025, סעיפים 73–76 (עמ' 68–69). נקרא ב-31.12.2026.
const LIFE_INSURANCE_2025 = {
  creditRate: 0.25,
  survivorsCreditRate: 0.35,
  workIncomeShare: 0.07,
  workIncomeCeiling: 116_400,
  otherIncomeShare: 0.05,
  otherIncomeCeiling: 164_400,
  alwaysAllowed: 2_268,
} as const;
// לוח הניכויים החודשי לשנת 2026 (עמ' 12): אותם סכומים בחישוב חודשי.
const MONTHLY_2026 = { workIncomeCeiling: 9_700, otherIncomeCeiling: 13_700, alwaysAllowed: 189 } as const;

const pct = (rate: number) => `${Math.round(rate * 1000) / 10}%`;
// הדוגמה מהמדריך הרשמי: 5% מהכנסה מזכה של 164,400 ₪, וזיכוי של 25% מהסכום.
const EXAMPLE_BASE = LIFE_INSURANCE_2025.otherIncomeCeiling * LIFE_INSURANCE_2025.otherIncomeShare;
const EXAMPLE_CREDIT = EXAMPLE_BASE * LIFE_INSURANCE_2025.creditRate;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'החזר מס על ביטוח חיים וביטוח משכנתא: מי זכאי וכמה',
  description:
    'זיכוי מס של 25% על פרמיות ביטוח חיים (רכיב הריסק), התקרות, המסמך שנדרש מחברת הביטוח, ומה הדין בביטוח אובדן כושר עבודה. לפי פרסומי רשות המסים.',
  alternates: { canonical: PAGE_PATH },
});

const faqs = [
  {
    question: 'כמה החזר מס מקבלים על ביטוח חיים?',
    answer: `לפי המדריך ״דע זכויותיך וחובותיך״ של רשות המסים, ניתן זיכוי מס בשיעור ${pct(LIFE_INSURANCE_2025.creditRate)} מפרמיות ביטוח החיים ששולמו, ללא רכיב החיסכון ובכפוף לתקרה. הזיכוי מקטין את המס, ולכן ההחזר בפועל תלוי גם במס ששולם באותה שנה.`,
  },
  {
    question: 'האם ביטוח חיים למשכנתא מזכה בהחזר מס?',
    answer:
      'פרסומי רשות המסים מדברים על פרמיות ביטוח חיים שמשלמים היחיד או בן זוגו לחברת ביטוח, ורק על רכיב הריסק. הפרקים שקראנו אינם מתייחסים במפורש לפוליסה שנרכשה לצורך משכנתא. הדרישה כפופה לאישור השנתי לצורכי מס שמנפיקה חברת הביטוח.',
  },
  {
    question: 'איזה מסמך צריך כדי לדרוש את הזיכוי?',
    answer:
      'המדריך להגשת בקשה להחזר מס דורש אישור לצורכי מס מחברת הביטוח לשנת המס הרלוונטית, גם לביטוח חיים וגם לביטוח אובדן כושר עבודה שנרכשו באופן עצמאי.',
  },
  {
    question: 'האם ביטוח אובדן כושר עבודה מזכה בהחזר מס?',
    answer:
      'כן, אבל בדרך אחרת. לפי המדריך של רשות המסים, שכיר שרכש ביטוח מפני אובדן כושר עבודה זכאי לניכוי מההכנסה, ולא לזיכוי מהמס, והחישוב נעשה בטופס 134.',
  },
  {
    question: 'אם הביטוח משולם דרך המשכורת, צריך לדרוש שוב?',
    answer:
      'המדריך להגשת בקשה להחזר מס מנחה לרשום בשדה ביטוח החיים את תשלומי הפרמיות, רכיב הריסק בלבד, כולל הסכומים שמפורטים בטופסי 106.',
  },
];

export default function LifeInsuranceRefundPage() {
  return (
    <GuideArticle
      path={PAGE_PATH}
      crumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'מיסוי אישי', href: '/personal-tax' },
        { label: 'החזר מס', href: '/personal-tax/tax-refund' },
        { label: 'ביטוח חיים ומשכנתא' },
      ]}
      eyebrow="זיכוי מס"
      title="החזר מס על ביטוח חיים וביטוח משכנתא"
      lead="מי שמשלם ביטוח חיים באופן פרטי, למשל פוליסת ריסק, עשוי להיות זכאי לזיכוי מס שהמעסיק אינו מחשב. העמוד מסביר את השיעור, התקרות והמסמך הנדרש, לפי פרסומי רשות המסים."
      updated="2027-01-01"
      answer={
        <>
          <strong>על פרמיות ביטוח חיים ניתן זיכוי מס של {pct(LIFE_INSURANCE_2025.creditRate)},</strong> בכפוף
          לתקרה ורק על רכיב הריסק, ללא רכיב החיסכון. כדי לדרוש אותו בבקשה להחזר מס מצרפים אישור לצורכי מס
          מחברת הביטוח לשנת המס. ביטוח אובדן כושר עבודה מזכה בניכוי מההכנסה, בחישוב נפרד. הפרקים שקראנו
          בפרסומי רשות המסים אינם מזכירים במפורש ביטוח חיים למשכנתא, ולכן בודקים לפי האישור השנתי של חברת
          הביטוח.
        </>
      }
      faqHeading="שאלות נפוצות על החזר מס בגין ביטוח חיים"
      faqs={faqs}
      sources={[
        { label: 'רשות המסים — דע זכויותיך וחובותיך 2025 (סעיפים 73–76, סעיף 50)', href: KNOW_YOUR_RIGHTS_2025 },
        { label: 'רשות המסים — מדריך להגשת בקשה להחזר מס', href: REFUND_GUIDE },
        { label: 'רשות המסים — לוח ניכויים חודשי לשנת 2026', href: MONTHLY_BOOKLET_2026 },
      ]}
      related={[
        { label: 'מחשבון החזר מס לשכירים לפי טופס 106', href: '/personal-tax/tax-refund' },
        { label: 'טופס 135: איך מגישים בקשה להחזר מס', href: '/personal-tax/tax-refund/form-135' },
        { label: 'בדיקת סטטוס החזר מס', href: '/personal-tax/tax-refund/status' },
      ]}
      disclaimer="המידע כללי ואינו ייעוץ מס או ייעוץ ביטוחי. הזכאות לזיכוי תלויה בסוג הפוליסה, בהכנסה ובהפקדות נוספות, ונקבעת בידי רשות המסים. לפני הגשה כדאי להתייעץ עם יועץ מס או רואה חשבון."
    >
      <h2>מה הדין: זיכוי של {pct(LIFE_INSURANCE_2025.creditRate)} על רכיב הריסק</h2>
      <p>
        ב<a href={KNOW_YOUR_RIGHTS_2025} target="_blank" rel="noopener noreferrer">מדריך ״דע זכויותיך וחובותיך״ לשנת 2025</a>{' '}
        נכתב שזיכוי מהמס בשיעור {pct(LIFE_INSURANCE_2025.creditRate)}, בכפוף לתקרה, ניתן בעד תשלומי פרמיות
        ששילם היחיד או בן זוגו לחברת ביטוח, לביטוח חיים שלו או של בן זוגו, ללא התשלום עבור רכיב החיסכון.
        על תשלומים לביטוח קצבת שאירים ולקופת גמל לקצבה השיעור הוא{' '}
        {pct(LIFE_INSURANCE_2025.survivorsCreditRate)}.
      </p>
      <p>
        זיכוי אינו ניכוי: הוא מופחת ישירות מהמס. מי שלא שילם מס באותה שנה לא יקבל בגינו החזר. את התמונה
        השנתית המלאה אפשר לבדוק ב<Link href="/personal-tax/tax-refund">מחשבון החזר המס</Link>, בשדה זיכויי
        המס הנוספים.
      </p>

      <h2>מה התקרה?</h2>
      <p>לפי המדריך לשנת 2025, למי שאינו ״עמית מוטב״:</p>
      <ul>
        <li>
          בהכנסת עבודה: זיכוי בשל תשלומים עד {pct(LIFE_INSURANCE_2025.workIncomeShare)} מההכנסה המזכה, שהיא
          משכורת עד {formatCurrency(LIFE_INSURANCE_2025.workIncomeCeiling)} בשנה.
        </li>
        <li>
          בהכנסה שאינה הכנסת עבודה: עד {pct(LIFE_INSURANCE_2025.otherIncomeShare)} מההכנסה החייבת, עד תקרה של{' '}
          {formatCurrency(LIFE_INSURANCE_2025.otherIncomeCeiling)}.
        </li>
        <li>
          תשלום של עד {formatCurrency(LIFE_INSURANCE_2025.alwaysAllowed)} בשנה מזכה גם אם הוא גבוה מהשיעורים
          האלה.
        </li>
      </ul>
      <p>
        המדריך מוסיף שלשכיר, הסכום הכולל שבשלו ניתן זיכוי בעד ביטוח חיים, ביטוח קצבת שאירים והכנסה שאינה
        מעבודה לא יעלה על {pct(LIFE_INSURANCE_2025.otherIncomeShare)} מההכנסה המזכה. ל״עמית מוטב״, כלומר מי
        שהופקדו בעדו לקופת גמל לקצבה סכומים מעל סף שנתי שנקבע, חל מסלול חישוב אחר.
      </p>
      <p>
        ב<a href={MONTHLY_BOOKLET_2026} target="_blank" rel="noopener noreferrer">לוח הניכויים החודשי לשנת 2026</a>{' '}
        מופיעים הסכומים בחישוב חודשי: {formatCurrency(MONTHLY_2026.workIncomeCeiling)},{' '}
        {formatCurrency(MONTHLY_2026.otherIncomeCeiling)} ו־{formatCurrency(MONTHLY_2026.alwaysAllowed)}. בחישוב
        שנתי אלה אותם סכומים של 2025.
      </p>

      <h2>דוגמה מהמדריך הרשמי</h2>
      <p>
        המדריך מביא דוגמה לשנת 2025: בעל הכנסה מעסק ששילם 8,000 ₪ לביטוח חיים, ובן זוגו שילם 1,800 ₪ נוספים. הוא זכאי לזיכוי של{' '}
        {pct(LIFE_INSURANCE_2025.creditRate)} מסכום של {formatCurrency(EXAMPLE_BASE)} בלבד, שהם{' '}
        {pct(LIFE_INSURANCE_2025.otherIncomeShare)} מהכנסה מזכה של{' '}
        {formatCurrency(LIFE_INSURANCE_2025.otherIncomeCeiling)}. הזיכוי בדוגמה הוא{' '}
        {formatCurrency(EXAMPLE_CREDIT)}. זו דוגמה של רשות המסים ולא כלל גורף: התוצאה האישית תלויה בהכנסה
        ובהפקדות אחרות.
      </p>

      <h2>ומה עם ביטוח חיים למשכנתא?</h2>
      <p>
        הפרקים שקראנו בפרסומי רשות המסים אינם מתייחסים בנפרד לביטוח חיים שנרכש לצורך משכנתא: הם קובעים
        שהזיכוי ניתן על פרמיות ביטוח חיים ששולמו לחברת ביטוח, על רכיב הריסק בלבד, ובכפוף לאישור לצורכי מס
        מחברת הביטוח לשנת המס. לכן אין לקבוע מראש שכל פוליסת משכנתא מזכה. האישור השנתי לצורכי מס הוא
        המסמך שרשות המסים דורשת לצרף.
      </p>

      <h2>איך דורשים את הזיכוי בבקשה להחזר מס?</h2>
      <p>
        ב<a href={REFUND_GUIDE} target="_blank" rel="noopener noreferrer">מדריך להגשת בקשה להחזר מס</a>{' '}
        ההנחיה היא לרשום את תשלומי הפרמיות לביטוח חיים, רכיב הריסק בלבד, כולל הסכומים שמפורטים בטופסי 106,
        ולצרף אישור לצורכי מס מחברת הביטוח לשנת המס. רשות המסים מונה תשלום עצמאי לביטוח חיים בין הסיבות
        הנפוצות להפרשי מס אצל שכירים. את סדר ההגשה תמצאו ב
        <Link href="/personal-tax/tax-refund/form-135">מדריך טופס 135</Link>.
      </p>

      <h2>ביטוח אובדן כושר עבודה: ניכוי ולא זיכוי</h2>
      <p>
        לפי המדריך ״דע זכויותיך וחובותיך״, שכיר שרכש ביטוח מפני אובדן כושר עבודה זכאי לניכוי בשיעור 3.5%
        מהכנסת העבודה, עד תקרה שנתית ובמגבלות. אם המעסיק מפקיד לקופת גמל, על חשבון רכיב התגמולים, בשיעור שעולה על 4% מהמשכורת,
        הניכוי קטן בהתאם, ואם הפקדות המעסיק עולות על 7.5% אין זכאות לניכוי. החישוב נעשה בטופס 134 שמצורף
        לבקשה, יחד עם אישור לצורכי מס מחברת הביטוח.
      </p>
    </GuideArticle>
  );
}
