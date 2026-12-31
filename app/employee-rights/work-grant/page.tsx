import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { OfficialBenefitPage } from '@/components/verification/OfficialBenefitPage';
import { BenefitsCalculator } from '@/components/calculators/BenefitsCalculator';
import { ClaimDeadlineNotice } from '@/components/verification/ClaimDeadlineNotice';
import { WORK_GRANT_CLAIM_DEADLINES, WORK_GRANT_CLAIM_SOURCE_URL } from '@/lib/constants/benefits-2026';

// תיבת המועדים נגזרת מהתאריך בזמן הרינדור; ISR של 6 שעות מסיר מועד שעבר בלי פריסה מחדש.
export const revalidate = 21600;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מענק עבודה — בדיקת זכאות וסימולטור רשמי (שנת המס 2025)',
  description: 'בדיקת זכאות למענק עבודה (מס הכנסה שלילי) לפי הכנסה, גיל וילדים, טווחי ההכנסה המזכים, מועדי ההגשה וקישור לסימולטור הרשמי של רשות המסים.',
  alternates: { canonical: '/employee-rights/work-grant' },
});

export default function WorkGrantPage() {
  return (
    <OfficialBenefitPage
      title="סימולטור מענק עבודה — בדיקה רשמית"
      description="מענק עבודה, המוכר גם בשם מס הכנסה שלילי, נקבע לפי שנת המס, הכנסה, מצב משפחתי ונתונים נוספים. הבדיקה כאן מבוססת על מדריך רשות המסים לשנת הזכאות 2025. אין באתר זה נוסחה מאומתת לחישוב מענק לשנת הזכאות 2026."
      notice={
        <ClaimDeadlineNotice
          heading="עד מתי אפשר להגיש בקשה מקוונת למענק עבודה?"
          note={<>המועדים מתייחסים להגשה מקוונת. להגשה בסניפי הדואר עשויים לחול תנאים ומועדים אחרים; בדקו אותם בשירות הרשמי או במוקד רשות המסים לפני שאתם מגיעים לסניף.</>}
          items={WORK_GRANT_CLAIM_DEADLINES}
          sourceUrl={WORK_GRANT_CLAIM_SOURCE_URL}
          sourceLabel="שירות הגשת הבקשה של רשות המסים"
        />
      }
      sourceUrl="https://www.gov.il/he/service/check-eligibility-for-job-grant"
      sourceLabel="לבדיקת זכאות וסכום ברשות המסים"
      details={[
        'בחרו את שנת המס שלגביה אתם מבקשים לבדוק זכאות.',
        'הכינו את פרטי ההכנסה מעבודה או מעסק ואת פרטי התא המשפחתי.',
        'בדקו את מועד ההגשה לשנה שבחרתם באתר רשות המסים.',
      ]}
      related={[
        { href: '/employee-rights/work-grant/eligibility', label: 'על בדיקת הזכאות' },
        { href: '/employee-rights/work-grant/retroactive', label: 'הגשה על שנים קודמות' },
        { href: '/employee-rights/work-grant/amount', label: 'איך נקבע סכום המענק' },
        { href: '/employee-rights/work-grant/application', label: 'איך מגישים בקשה' },
        { href: '/employee-rights/work-grant/status', label: 'בדיקת סטטוס הבקשה' },
        { href: '/employee-rights/work-grant/payment-dates', label: 'מועדי התשלום' },
        { href: '/employee-rights/work-grant/self-employed', label: 'מענק עבודה לעצמאים' },
        { href: '/employee-rights/work-grant/single-parent', label: 'מענק להורה יחיד' },
        { href: '/employee-rights/work-grant/couples', label: 'השפעת הכנסת בני זוג' },
      ]}
    >
      <BenefitsCalculator section="workgrant" />
      <h2 className="mb-4 mt-10 text-2xl font-bold">מס הכנסה שלילי ומענק עבודה — אותה הטבה</h2>
      <p className="leading-relaxed">
        ״מס הכנסה שלילי״ ו״מענק עבודה״ הם שני שמות לאותו מענק שרשות המסים משלמת לעובדים ולעצמאים בעלי
        הכנסה נמוכה. בשירותים הרשמיים הוא נקרא מענק עבודה. לכן גם מי שמחפש בדיקת זכאות, סימולטור או
        בירור סטטוס של מס הכנסה שלילי מגיע לאותם מקומות: בדיקת ההתאמה הראשונית בעמוד זה (שאינה שירות
        רשמי), הסימולטור של רשות המסים לחישוב הסכום, ו<Link href="/employee-rights/work-grant/status" className="text-gold underline underline-offset-4">בירור מצב הטיפול בבקשה</Link>.
      </p>
    </OfficialBenefitPage>
  );
}
