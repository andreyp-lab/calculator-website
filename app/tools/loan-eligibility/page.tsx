import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import { FAQ } from '@/components/calculator/FAQ';
import { LoanGuaranteeChecker } from '@/components/calculators/LoanGuaranteeChecker';

const fundUrl = 'https://govextra.gov.il/mof-gloans/homepage/';

export const metadata: Metadata = withPageSocialMetadata({
  title: { absolute: 'מחשבון זכאות להלוואה בערבות המדינה לעסקים' },
  description: 'בדקו איזה מסלול בקרן להלוואות בערבות המדינה מתאים לעסק, מה הסכום המרבי והביטחונות, ומה לבדוק לפני ההגשה.',
  alternates: { canonical: '/tools/loan-eligibility' },
});

export default function LoanEligibilityPage() {
  return (
    <CalculatorLayout
      title="מחשבון זכאות להלוואה בערבות המדינה"
      description="כמה שאלות על העסק, ותקבלו איזה מסלול כדאי לבדוק, מה הסכום המרבי ומה הביטחונות."
      calculator={<LoanGuaranteeChecker />}
      breadcrumbs={[{ label: 'דף הבית', href: '/' }, { label: 'כלים לבעלי עסקים', href: '/tools' }, { label: 'הלוואות בערבות המדינה' }]}
      lastUpdated="2026-12-01"
      pageUrl="/tools/loan-eligibility"
      quickAnswer={<p>במסלול הכללי אפשר לבקש עד 500,000 ₪ או עד 8% מהמחזור השנתי ללא מע״מ, לפי הגבוה, לתקופה של שנה עד 5 שנים, ונותן האשראי יכול לבקש בטוחה של עד 15% מסכום ההלוואה. תנאי הסף, סכומי ההלוואות, תקופות ההחזר ומועדי ההגשה משתנים לפי המסלול ועשויים להשתנות לאורך השנה. בחרו מסלול לפי מצב העסק ומטרת המימון, ואז בדקו את התנאים והמסמכים <a href={fundUrl} target="_blank" rel="noopener noreferrer">באתר הרשמי של הקרן בערבות המדינה</a>. בדיקה מקוונת כללית אינה אישור זכאות או התחייבות למתן הלוואה.</p>}
      content={<>
        <h2>מה לבדוק לפני הגשת בקשה?</h2>
        <ul>
          <li>שהמסלול מתאים לסוג העסק ולמטרת ההלוואה ושהגשת הבקשות אליו עדיין פתוחה.</li>
          <li>מחזור העסק, היסטוריית הפעילות, מצב ההתחייבויות ומסמכי הדיווח הנדרשים למסלול.</li>
          <li>סכום ההלוואה האפשרי, שיעור הביטחונות, תקופת ההחזר, הריבית והעמלות לפי תנאי המסלול והצעת נותן האשראי.</li>
          <li>יכולת החזר לפי תזרים צפוי, לרבות תרחיש שבו ההכנסות נמוכות מהמתוכנן.</li>
        </ul>
        <p>מסלולי סיוע ייעודיים עשויים להיפתח לתקופה מוגבלת. אין להסתמך על רשימת מסלולים או שיעורי ביטחונות ישנים בעת החלטה פיננסית.</p>
        <h2>איך עובד המחשבון?</h2>
        <p>קודם נבדקים תנאי הסף: הליכי חדלות פירעון או הוצאה לפועל, חוב מס פתוח וחשבון מוגבל או מעוקל. אחר כך נבחר מסלול לפי ותק העסק, הסטטוס, המטרה והמחזור. המחשבון מציג את המסלול הכללי, עסקים בהקמה ויצואנים, ומציין מתי כדאי לבדוק גם מסלול ייעודי. תנאי המסלולים נבדקו מול אתר הקרן ב-29.11.2026.</p>
        <p><a href={fundUrl} target="_blank" rel="noopener noreferrer">מעבר לאתר הקרן להלוואות בערבות המדינה — מסלולים, תנאים והגשת בקשה</a>.</p>
      </>}
      faq={<FAQ items={[
        { question: 'האם עמידה בתנאי סף מבטיחה קבלת הלוואה?', answer: 'לא. יש לבדוק את תנאי המסלול העדכניים; החלטת אשראי תלויה גם בבדיקת העסק ונותן האשראי.' },
        { question: 'האם כל מסלול סיוע פתוח לאורך השנה?', answer: 'לא בהכרח. חלק מהמסלולים מוגבלים במועדי הגשה או משתנים בהחלטת הקרן. בדקו באתר הרשמי בעת הגשת הבקשה.' },
      ]} />}
      sources={<ul>
        <li><a href={fundUrl} target="_blank" rel="noopener noreferrer">משרד האוצר — הקרן להלוואות בערבות המדינה</a></li>
        <li><a href="https://govextra.gov.il/mof-gloans/general-track/" target="_blank" rel="noopener noreferrer">אתר הקרן — תנאי המסלול הכללי</a></li>
        <li><a href="https://govextra.gov.il/newgloans/constructionbusiness-track/" target="_blank" rel="noopener noreferrer">אתר הקרן — מסלול עסקים בהקמה</a></li>
      </ul>}
    />
  );
}
