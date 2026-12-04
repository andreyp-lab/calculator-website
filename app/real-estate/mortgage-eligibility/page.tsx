import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import { FAQ } from '@/components/calculator/FAQ';
import { MortgageAffordabilityCalculator } from '@/components/calculators/MortgageAffordabilityCalculator';
import { LTV_LIMITS_2026 } from '@/lib/calculators/mortgage';
import {
  HIGH_RISK_REPAYMENT_RATIO,
  MAX_REPAYMENT_RATIO,
  MAX_TERM_YEARS,
} from '@/lib/calculators/mortgage-affordability';

const PATH = '/real-estate/mortgage-eligibility';
const directive = 'https://www.boi.org.il/18044?culture=he';
const first = LTV_LIMITS_2026['first-home'].maxPercentage;
const replacement = LTV_LIMITS_2026['home-replacement'].maxPercentage;
const investor = LTV_LIMITS_2026.investor.maxPercentage;

export const metadata: Metadata = withPageSocialMetadata({
  title: { absolute: 'מחשבון זכאות למשכנתא: כמה משכנתא אפשר לקבל' },
  description: 'כמה משכנתא ואיזה מחיר דירה מתאימים להכנסה ולהון העצמי שלכם, לפי מגבלות בנק ישראל על שיעור מימון, יחס החזר ותקופה.',
  alternates: { canonical: PATH },
});

export default function MortgageEligibilityPage() {
  return (
    <CalculatorLayout
      pageUrl={PATH}
      title="מחשבון זכאות למשכנתא: כמה משכנתא אפשר לקבל?"
      description="הזינו הכנסה, התחייבויות והון עצמי, וקבלו אומדן למשכנתא ולמחיר הדירה המרביים."
      breadcrumbs={[{ label: 'דף הבית', href: '/' }, { label: 'משכנתא ונדל״ן', href: '/real-estate' }, { label: 'זכאות למשכנתא' }]}
      lastUpdated="2026-12-01"
      quickAnswer={<p>שתי מגבלות קובעות כמה משכנתא אפשר לבקש. הראשונה היא שיעור המימון: עד {first}% משווי הדירה לדירה יחידה, {replacement}% לדירה חליפית ו-{investor}% לדירה להשקעה. השנייה היא יחס ההחזר: הבנק אינו רשאי לאשר הלוואה שההחזר עליה עולה על {MAX_REPAYMENT_RATIO}% מההכנסה הפנויה. התקופה המרבית היא {MAX_TERM_YEARS} שנה. הסכום הקטן מבין שתי המגבלות הוא התקרה, והבנק רשאי לאשר פחות.</p>}
      calculator={<MortgageAffordabilityCalculator />}
      content={<>
        <h2>איך מחושב הסכום?</h2>
        <p>מההכנסה נטו מפחיתים את ההתחייבויות הקבועות, ומקבלים את ההכנסה הפנויה. כופלים אותה ביחס ההחזר שבחרתם, ומקבלים את ההחזר החודשי המרבי. ממנו נגזר, לפי הריבית והתקופה, סכום ההלוואה שההכנסה מאפשרת. במקביל, שיעור המימון קובע כמה הון עצמי צריך מול מחיר הדירה. המחשבון מציג את המגבלה שמגיעה קודם.</p>
        <h2>תקרות המימון לפי סוג הדירה</h2>
        <ul>
          {Object.values(LTV_LIMITS_2026).map((limit) => <li key={limit.description}>{limit.description}</li>)}
        </ul>
        <p>השיעור נמדד מול שווי הנכס הנרכש. אם הערכת השמאי נמוכה ממחיר החוזה, ייתכן שתצטרכו הון עצמי נוסף. <Link href="/real-estate/mortgage/guide/financing-percentage">המדריך לשיעור מימון</Link> מפרט את הכללים.</p>
        <h2>איזה יחס החזר לבחור?</h2>
        <p>{MAX_REPAYMENT_RATIO}% הוא גבול רגולטורי ולא המלצה. מעל {HIGH_RISK_REPAYMENT_RATIO}% הבנק נדרש להקצות להלוואה משקל סיכון של 100%. בחרו יחס שמשאיר מקום להוצאות הבית, לשינוי בריבית או במדד ולירידה זמנית בהכנסה. עוד ב<Link href="/real-estate/mortgage/guide/repayment-ratio">מדריך ליחס ההחזר</Link>.</p>
        <h2>מה לא נכלל באומדן?</h2>
        <p>מס רכישה, שכר טרחת עורך דין, תיווך, שמאות ושיפוץ אינם חלק מהמשכנתא, ולכן יש להפחית אותם מההון העצמי לפני ההזנה. את המס אפשר להעריך ב<Link href="/real-estate/purchase-tax">מחשבון מס רכישה</Link>. החישוב מניח מסלול שפיצר בריבית קבועה; תמהיל עם מסלולים משתנים או צמודים ישנה את ההחזר.</p>
        <p>מחפשים את הלוואת הזכאות של המדינה? זה חישוב אחר, לפי ניקוד: <Link href="/real-estate/housing-assistance">מחשבון זכאות של משרד השיכון</Link>. להחזר על סכום ידוע השתמשו ב<Link href="/real-estate/mortgage">מחשבון המשכנתא</Link>.</p>
      </>}
      faq={<FAQ items={[
        { question: 'האם התוצאה היא אישור עקרוני?', answer: 'לא. אישור עקרוני ניתן על ידי בנק אחרי שמסרתם לו נתונים, והאישור הסופי כפוף לאימות מסמכים, לשמאות ולבדיקת אשראי.' },
        { question: 'האם מביאים בחשבון הלוואות קיימות?', answer: 'כן. התחייבויות קבועות מקטינות את ההכנסה הפנויה, ולכן גם את ההחזר ואת סכום המשכנתא האפשריים.' },
        { question: 'מה ההבדל בין המחשבון הזה לזכאות של משרד השיכון?', answer: 'המחשבון הזה מעריך כמה משכנתא בנקאית אפשר לבקש. זכאות משרד השיכון היא הלוואה ממשלתית לחסרי דירה, שהסכום שלה נקבע לפי ניקוד.' },
      ]} />}
      sources={<ul>
        <li><a href={directive} target="_blank" rel="noopener noreferrer">בנק ישראל — הוראה 329, מגבלות למתן הלוואות לדיור (גרסה מ-30.06.2026)</a></li>
      </ul>}
    />
  );
}
