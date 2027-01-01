import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import {
  HOURLY_FULL_TIME_MONTHLY_HOURS,
  HOURLY_PAGE_RATES,
  HOURLY_PAGES_TAX_YEAR,
  HOURLY_PAGES_UPDATED,
  compareWithMinimumWage,
  monthlyGrossForRate,
} from '@/lib/data/hourly-wage-pages';

const YEAR = HOURLY_PAGES_TAX_YEAR;
const HOURS = HOURLY_FULL_TIME_MONTHLY_HOURS;
const FIRST_RATE = HOURLY_PAGE_RATES[0];
const LAST_RATE = HOURLY_PAGE_RATES[HOURLY_PAGE_RATES.length - 1];
const MINIMUM = compareWithMinimumWage(FIRST_RATE);

const fmt = (n: number) => Math.round(n).toLocaleString('he-IL');
const fmt2 = (n: number) =>
  n.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const metadata: Metadata = withPageSocialMetadata({
  title: `שכר לפי שעה: כמה זה בחודש? טבלה מ-${FIRST_RATE} עד ${LAST_RATE} ₪ לשעה`,
  description: `כמה יוצא בחודש משכר לפי שעה: ברוטו חודשי למשרה מלאה של ${HOURS} שעות לכל תעריף, ובכל עמוד גם חלקיות משרה ואומדן נטו לפי ערכי מס וביטוח לאומי ${YEAR}.`,
  alternates: { canonical: '/salary/hourly' },
});

export default function HourlyWageIndexPage() {
  return (
    <CalculatorLayout
      title="שכר לפי שעה: כמה זה בחודש?"
      description="בחרו שכר לשעה כדי לראות כמה זה בחודש, ברוטו ונטו, במשרה מלאה ובמשרה חלקית."
      breadcrumbs={[
        { label: 'דף הבית', href: '/' },
        { label: 'מיסוי אישי', href: '/personal-tax' },
        { label: 'ברוטו נטו לפי שכר', href: '/salary' },
        { label: 'שכר לפי שעה' },
      ]}
      pageUrl="/salary/hourly"
      lastUpdated={HOURLY_PAGES_UPDATED}
      quickAnswer={
        <p>
          כדי להפוך שכר לשעה לשכר חודשי מכפילים אותו במספר שעות העבודה בחודש. במשרה מלאה העמודים כאן
          מחשבים לפי {HOURS} שעות בחודש: למשל, {FIRST_RATE} ₪ לשעה הם{' '}
          {fmt(monthlyGrossForRate(FIRST_RATE))} ₪ ברוטו בחודש. בכל עמוד מופיעים גם הברוטו ב-75% ובחצי
          משרה, ואומדן הנטו אחרי מס הכנסה, ביטוח לאומי ופנסיה לפי ערכי {YEAR}.
        </p>
      }
      content={
        <>
          <h2>בחרו שכר לשעה</h2>
          <p>
            ליד כל תעריף מופיע הברוטו החודשי במשרה מלאה ({HOURS} שעות). הסכומים מחושבים בזמן בניית
            האתר, והנטו בכל עמוד מחושב באותו מנוע של{' '}
            <Link href="/personal-tax/salary-net-gross">מחשבון ברוטו נטו המלא</Link>.
          </p>
          <div className="not-prose my-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {HOURLY_PAGE_RATES.map((rate) => (
              <Link
                key={rate}
                href={`/salary/hourly/${rate}`}
                className="min-h-16 flex flex-col justify-center border border-ink/20 bg-paper px-4 py-3 text-ink hover:border-gold hover:text-gold transition"
              >
                <span className="font-bold">{rate} ₪ לשעה</span>
                <span className="text-sm text-ink/70">
                  {fmt(monthlyGrossForRate(rate))} ₪ ברוטו בחודש במשרה מלאה
                </span>
              </Link>
            ))}
          </div>
          <h2>מאיפה מתחילה הרשימה?</h2>
          <p>
            שכר המינימום לשעה הוא {fmt2(MINIMUM.hourlyMinimum)} ₪ (לפי {HOURS} שעות בחודש), ולכן הרשימה
            מתחילה ב-{FIRST_RATE} ₪, הסכום העגול הראשון שמעליו. פירוט בעמוד{' '}
            <Link href="/employee-rights/minimum-wage">שכר המינימום</Link>.
          </p>
          <h2>מה האומדן כולל?</h2>
          <p>
            עמודי התעריפים מציגים ברוטו חודשי לפי היקף משרה, מס הכנסה לפי מדרגות {YEAR}, נקודות
            זיכוי בסיסיות, דמי ביטוח לאומי ובריאות ותרחיש עם הפקדת עובד לפנסיה. הם אינם כוללים שעות
            נוספות, החזר נסיעות או רכיבי שכר אחרים, ואינם תלוש אישי. עובד שעתי מקבל שכר לפי השעות
            שעבד בפועל, ולכן הסכום משתנה מחודש לחודש. מחפשים לפי שכר חודשי? ראו{' '}
            <Link href="/salary">ברוטו נטו לפי סכום שכר</Link>.
          </p>
        </>
      }
    />
  );
}
