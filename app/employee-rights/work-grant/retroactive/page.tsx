import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import { OfficialBenefitPage } from '@/components/verification/OfficialBenefitPage';
import { ClaimDeadlineNotice } from '@/components/verification/ClaimDeadlineNotice';
import { WORK_GRANT_CLAIM_DEADLINES, WORK_GRANT_CLAIM_SOURCE_URL } from '@/lib/constants/benefits-2026';

// תיבת המועדים נגזרת מהתאריך בזמן הרינדור; ISR של 6 שעות מסיר מועד שעבר בלי פריסה מחדש.
export const revalidate = 21600;

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מענק עבודה לשנים קודמות — מועדי הגשה',
  description: 'אילו שנות מס פתוחות להגשת מענק עבודה (מס הכנסה שלילי) ומה המועד האחרון לכל שנה, לפי שירות ההגשה של רשות המסים.',
  alternates: { canonical: '/employee-rights/work-grant/retroactive' },
});

export default function RetroactiveWorkGrantPage() {
  return (
    <OfficialBenefitPage
      title="מענק עבודה לשנים קודמות"
      description="לכל שנת מס יש מועד אחרון משלו להגשת בקשה למענק עבודה (המוכר גם בשם מס הכנסה שלילי), והמועד תלוי גם באופן ההגשה. אל תסתמכו על טבלת סכומים משנים אחרות: בדקו איזו שנה פתוחה כעת והגישו בקשה נפרדת לכל שנת זכאות."
      notice={
        <ClaimDeadlineNotice
          heading="עד מתי אפשר להגיש בקשה מקוונת למענק עבודה?"
          note={<>המועדים מתייחסים להגשה מקוונת. להגשה בסניפי הדואר עשויים לחול תנאים ומועדים אחרים; בדקו אותם בשירות הרשמי או במוקד רשות המסים לפני שאתם מגיעים לסניף.</>}
          items={WORK_GRANT_CLAIM_DEADLINES}
          sourceUrl={WORK_GRANT_CLAIM_SOURCE_URL}
          sourceLabel="שירות הגשת הבקשה של רשות המסים"
        />
      }
      sourceUrl="https://www.gov.il/he/service/submitting-an-online-claim-for-job-grant"
      sourceLabel="למועדי ההגשה ולבקשה המקוונת"
      details={[
        'זהו את שנת המס שלגביה טרם הוגשה בקשה.',
        'בדקו את המועד העדכני להגשה עבור אותה שנה בשירות הרשמי.',
        'ודאו שפרטי חשבון הבנק וההכנסה תואמים לדיווחים שהוגשו.',
      ]}
      related={[{ href: '/employee-rights/work-grant', label: 'חזרה למענק עבודה' }]}
    />
  );
}
