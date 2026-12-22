import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import { OfficialBenefitPage } from '@/components/verification/OfficialBenefitPage';

export const metadata: Metadata = withPageSocialMetadata({
  title: 'זכאות למענק עבודה — בדיקה רשמית',
  description: 'בדיקת זכאות למענק עבודה (מס הכנסה שלילי): מה נבדק לפי שנת המס, הכנסה ומצב משפחתי, וקישור לבדיקה הרשמית ברשות המסים.',
  alternates: { canonical: '/employee-rights/work-grant/eligibility' },
});

export default function WorkGrantEligibilityPage() {
  return (
    <OfficialBenefitPage
      title="זכאות למענק עבודה"
      description="בדיקת זכאות למענק עבודה היא גם בדיקת הזכאות למס הכנסה שלילי — זו אותה הטבה בשני שמות. הזכאות אינה נקבעת לפי הכנסה בלבד. רשות המסים בודקת גם גיל, ילדים, מצב משפחתי, זכויות במקרקעין והכנסות נוספות לפי שנת המס. הסימולטור הרשמי הוא הדרך לבדוק את הסכום האישי."
      sourceUrl="https://www.gov.il/he/service/check-eligibility-for-job-grant"
      sourceLabel="לסימולטור רשות המסים"
      details={[
        'הכנסה מעבודה כשכיר או מעסק בשנת המס הרלוונטית.',
        'פרטי בן או בת הזוג והילדים, אם רלוונטי.',
        'פרטי זכויות במקרקעין ומידע נוסף שהסימולטור מבקש.',
      ]}
      related={[{ href: '/employee-rights/work-grant', label: 'חזרה למענק עבודה' }]}
    />
  );
}
