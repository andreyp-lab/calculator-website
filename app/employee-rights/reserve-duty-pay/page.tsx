import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { OfficialBenefitPage } from '@/components/verification/OfficialBenefitPage';
import { RESERVE_DUTY_2026 } from '@/lib/constants/reserve-duty-2026';

export const metadata: Metadata = withPageSocialMetadata({
  title: 'תגמולי מילואים — חישוב, מענקים וזכויות',
  description:
    'תגמולי מילואים מהביטוח הלאומי: המינימום והמקסימום ליום, המחשבון הרשמי, ומדריכים לשכירים, לעצמאים, למענקי צה״ל, לנקודות הזיכוי ולזכויות בעבודה.',
  alternates: { canonical: '/employee-rights/reserve-duty-pay' },
});

const money2 = (value: number) =>
  `${value.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₪`;

const GUIDES: readonly { href: string; label: string; summary: string }[] = [
  {
    href: '/employee-rights/reserve-duty-pay/calculation',
    label: 'איך מחשבים תגמולי מילואים',
    summary: 'הנוסחה, תוספת הימים, המינימום והמקסימום ומה מנוכה.',
  },
  {
    href: '/employee-rights/reserve-duty-pay/employee',
    label: 'מילואים לשכיר',
    summary: 'מי משלם, מה המעסיק חייב, עובד שעתי, כמה מעסיקים ותביעה אישית.',
  },
  {
    href: '/employee-rights/reserve-duty-pay/self-employed',
    label: 'תגמולי מילואים לעצמאי',
    summary: 'חישוב לפי מקדמות, התחשבנות אחרי השומה והפיצוי הנוסף.',
  },
  {
    href: '/employee-rights/reserve-duty-pay/grants',
    label: 'מענקים למשרתי מילואים 2026',
    summary: 'המענקים שמשלם צה״ל לפי מדרג וימי שירות, הארנק הדיגיטלי ושובר החופשה.',
  },
  {
    href: '/employee-rights/reserve-duty-pay/credit-points',
    label: 'נקודות זיכוי למשרתי מילואים לוחמים',
    summary: 'טבלת הנקודות לפי ימי שירות לשנות המס 2026 ו-2027.',
  },
  {
    href: '/employee-rights/reserve-duty-pay/work-rights',
    label: 'זכויות משרתי מילואים בעבודה',
    summary: 'איסור פיטורים, שמירת היקף המשרה, ותק ופנסיה, וזכויות בני הזוג.',
  },
];

export default function ReserveDutyPayPage() {
  return (
    <OfficialBenefitPage
      title="תגמולי מילואים — כמה מגיע לכם?"
      description={`התגמול הבסיסי תלוי בהכנסה ובימי השירות המוכרים לתשלום. לפי הביטוח הלאומי, מ-1.1.2026 המינימום הוא ${money2(RESERVE_DUTY_2026.minPerDay)} ליום והמקסימום ${money2(RESERVE_DUTY_2026.maxPerDay)} ליום, וסכומי 2027 טרם פורסמו ב-1.1.2027. ימי תוספת מחושבים לפי אורך השירות. מענקים והטבות אחרים תלויים במסלול ובתקופה, ואינם מתווספים אוטומטית לכל משרת.`}
      sourceUrl="https://www.btl.gov.il/benefits/Reserve_Service/Pages/Calculator.aspx"
      sourceLabel="למחשבון תגמולי המילואים של הביטוח הלאומי"
      details={[
        'תאריכי השירות כפי שדווחו לביטוח הלאומי.',
        'הכנסה חייבת בדמי ביטוח בשלושת החודשים שלפני השירות, או נתוני המקדמות לעצמאי.',
        'בדקו בנפרד מענקים והטבות לפי מסלול השירות והתנאים החלים עליכם.',
      ]}
    >
      <h2 className="mb-4 mt-10 text-2xl font-bold">מדריכים לפי נושא</h2>
      <ul className="space-y-3 leading-relaxed">
        {GUIDES.map((guide) => (
          <li key={guide.href}>
            <Link href={guide.href} className="font-semibold text-gold underline underline-offset-4">
              {guide.label}
            </Link>
            : {guide.summary}
          </li>
        ))}
      </ul>
    </OfficialBenefitPage>
  );
}
