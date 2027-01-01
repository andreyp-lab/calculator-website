import type { Metadata } from 'next';
import { withPageSocialMetadata } from '@/lib/config/site-info';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FAQ } from '@/components/calculator/FAQ';
import { Breadcrumbs } from '@/components/calculator/Breadcrumbs';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { AuthorBox } from '@/components/calculator/AuthorBox';
import { ArrowLeft } from 'lucide-react';
import { monthlyCreditAmount } from '@/lib/data/salary-pages';
import {
  HOURLY_PAGE_RATES,
  HOURLY_PAGES_TAX_YEAR,
  HOURLY_PAGES_UPDATED,
  getHourlyPageData,
} from '@/lib/data/hourly-wage-pages';

interface PageProps {
  params: Promise<{ rate: string }>;
}

// רק התעריפים מהרשימה — כל URL אחר יחזיר 404
export const dynamicParams = false;

export function generateStaticParams() {
  return HOURLY_PAGE_RATES.map((r) => ({ rate: String(r) }));
}

const YEAR = HOURLY_PAGES_TAX_YEAR;

/** סכום בשקלים שלמים */
const fmt = (n: number) => Math.round(n).toLocaleString('he-IL');
/** סכום עם אגורות */
const fmt2 = (n: number) =>
  n.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** סכום מדויק: שלם בלי אגורות, לא שלם עם אגורות (למשל 6,142.50) */
const fmtExact = (n: number) => (Number.isInteger(n) ? fmt(n) : fmt2(n));
/** מספר שעות (136.5 נשאר 136.5) */
const fmtHours = (n: number) => n.toLocaleString('he-IL', { maximumFractionDigits: 2 });
const pct = (rate: number) => `${Math.round(rate * 100)}%`;

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${parseInt(day, 10)}.${parseInt(month, 10)}.${year}`;
}

function parseRate(raw: string): number | null {
  const n = Number(raw);
  return Number.isInteger(n) && HOURLY_PAGE_RATES.includes(n) ? n : null;
}

/** "13% יותר" כשהפער קטן מפי 2, אחרת "פי 2.8" */
function aboveMinimumText(ratio: number): string {
  return ratio < 2 ? `${Math.round((ratio - 1) * 100)}% יותר` : `פי ${ratio.toFixed(1)}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { rate: raw } = await params;
  const rate = parseRate(raw);
  if (rate === null) return { title: 'לא נמצא' };

  const data = getHourlyPageData(rate);
  const title = `${rate} ₪ לשעה: כמה זה בחודש? ברוטו ונטו`;
  const description = `${rate} ₪ לשעה הם ${fmt(data.monthlyGross)} ₪ ברוטו בחודש במשרה מלאה (${fmtHours(
    data.fullTimeHours,
  )} שעות), כ-${fmt(data.salary.withPension.netSalary)} ₪ נטו עם פנסיה 6% או כ-${fmt(
    data.salary.noPension.netSalary,
  )} ₪ בלי פנסיה (תושב עם 2.25 נקודות זיכוי). אומדן לפי ערכי מס וביטוח לאומי ${YEAR}.`;

  return withPageSocialMetadata({
    title,
    description,
    alternates: { canonical: `/salary/hourly/${rate}` },
    // OG image לא מתפשט מ-app/opengraph-image.tsx לדפים שמגדירים openGraph משלהם.
    openGraph: {
      title,
      description,
      url: `/salary/hourly/${rate}`,
      type: 'article',
      locale: 'he_IL',
      images: ['/opengraph-image'],
    },
  });
}

export default async function HourlyRatePage({ params }: PageProps) {
  const { rate: raw } = await params;
  const rate = parseRate(raw);
  if (rate === null) notFound();

  const data = getHourlyPageData(rate);
  const { noPension, withPension } = data.salary;
  const { minimumWage, overtime } = data;
  const credit = monthlyCreditAmount(2.25);
  const hours = fmtHours(data.fullTimeHours);
  const gross = fmt(data.monthlyGross);
  const [, threeQuarters, half] = data.scopes;
  const minimumFrom = formatDate(minimumWage.effectiveFrom);

  const faqItems = [
    {
      question: `${rate} ₪ לשעה, כמה זה בחודש?`,
      answer: `במשרה מלאה של ${hours} שעות בחודש: ${gross} ₪ ברוטו. ב-75% משרה (${fmtHours(
        threeQuarters.hours,
      )} שעות): ${fmtExact(threeQuarters.monthlyGross)} ₪, ובחצי משרה (${fmtHours(half.hours)} שעות): ${fmtExact(
        half.monthlyGross,
      )} ₪. עובד שעתי מקבל שכר לפי השעות שעבד בפועל, ולכן הסכום משתנה מחודש לחודש.`,
    },
    {
      question: `כמה נטו יוצא מ-${rate} ₪ לשעה?`,
      answer: `במשרה מלאה (${gross} ₪ ברוטו), לתושב עם 2.25 נקודות זיכוי: כ-${fmt(
        noPension.netSalary,
      )} ₪ נטו ללא הפרשה לפנסיה, וכ-${fmt(
        withPension.netSalary,
      )} ₪ נטו עם הפרשת עובד לפנסיה של 6%, לפי ערכי ${YEAR}. לשעת עבודה זה כ-${fmt2(
        data.netPerHour.noPension,
      )} ₪ נטו ללא פנסיה וכ-${fmt2(
        data.netPerHour.withPension,
      )} ₪ עם פנסיה. זהו אומדן שאינו כולל זיכוי מס אפשרי על הפקדת העובד לפנסיה.`,
    },
    {
      question: `כמה מס הכנסה וביטוח לאומי יורדים מ-${rate} ₪ לשעה במשרה מלאה?`,
      answer: `מ-${gross} ₪ ברוטו יורדים כ-${fmt(noPension.incomeTax)} ₪ מס הכנסה בחודש, אחרי זיכוי של ${fmt(
        credit,
      )} ₪ בגין 2.25 נקודות זיכוי, וכ-${fmt(
        noPension.socialSecurity,
      )} ₪ ביטוח לאומי ודמי בריאות. המדרגה השולית היא ${noPension.marginalBracketInfo.currentBracketLabel}.`,
    },
    {
      question: `האם ${rate} ₪ לשעה זה מעל שכר המינימום?`,
      answer: `${minimumWage.meets ? 'כן' : 'לא'}. שכר המינימום לשעה הוא ${fmt2(
        minimumWage.hourlyMinimum,
      )} ₪ (לפי ${hours} שעות בחודש, בתוקף מ-${minimumFrom}), ו-${rate} ₪ לשעה ${
        minimumWage.meets ? 'גבוה' : 'נמוך'
      } ממנו ב-${fmt2(Math.abs(minimumWage.hourlyDifference))} ₪.`,
    },
    {
      question: `כמה שווה שעה נוספת בשכר של ${rate} ₪ לשעה?`,
      answer: `לפי שיעורי המינימום שבחוק שעות עבודה ומנוחה: לפחות ${fmtExact(
        overtime.firstTwoHoursPay,
      )} ₪ (${pct(overtime.firstTwoHoursRate)}) על כל אחת משתי השעות הנוספות הראשונות באותו יום, ולפחות ${fmtExact(
        overtime.afterTwoHoursPay,
      )} ₪ (${pct(
        overtime.afterTwoHoursRate,
      )}) על כל שעה נוספת אחריהן. אילו שעות נחשבות נוספות תלוי ביום ובשבוע העבודה שחלים עליכם, והחישוב בעמוד אינו כולל שעות נוספות.`,
    },
  ];

  const relatedLinks = [
    ...(data.nearestSalaryAmount !== null
      ? [
          {
            href: `/salary/${data.nearestSalaryAmount}`,
            label: `שכר חודשי קרוב: ${fmt(data.nearestSalaryAmount)} ₪ ברוטו כמה נטו`,
          },
        ]
      : []),
    { href: '/personal-tax/salary-net-gross', label: 'מחשבון שכר נטו/ברוטו מלא' },
    { href: '/employee-rights/minimum-wage', label: 'שכר מינימום: חודשי, יומי ושעתי' },
    { href: '/employee-rights/overtime', label: 'שעות נוספות: איך מחשבים' },
    { href: '/personal-tax/tax-credits', label: 'בדיקת נקודות זיכוי' },
    { href: '/salaried/payslip-guide', label: 'מדריך קריאת תלוש שכר' },
  ];

  return (
    <div className="min-h-screen bg-cream" dir="rtl">
      <BreadcrumbSchema
        items={[
          { name: 'דף הבית', url: '/' },
          { name: 'ברוטו נטו לפי שכר', url: '/salary' },
          { name: 'שכר לפי שעה', url: '/salary/hourly' },
          { name: `${rate} ₪ לשעה`, url: `/salary/hourly/${rate}` },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: 'דף הבית', href: '/' },
              { label: 'ברוטו נטו לפי שכר', href: '/salary' },
              { label: 'שכר לפי שעה', href: '/salary/hourly' },
              { label: `${rate} ₪ לשעה` },
            ]}
          />
        </div>

        <header className="mb-8 pb-6 border-b border-ink/15">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">
            ✦ שכר לפי שעה · שנת המס {YEAR}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-ink mb-3">
            {rate} ₪ לשעה: כמה זה בחודש?
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold mt-4">
            עודכן: <time dateTime={HOURLY_PAGES_UPDATED}>{formatDate(HOURLY_PAGES_UPDATED)}</time> · מס הכנסה
            וביטוח לאומי לפי ערכי {YEAR}
          </p>
        </header>

        {/* Quick answer */}
        <section className="answer-box bg-cream-2 border-r-4 border-gold p-5 mb-8" aria-label="תשובה מהירה">
          <p className="text-lg text-ink leading-relaxed">
            שכר של <strong>{rate} ₪ לשעה</strong> שווה <strong>{gross} ₪ ברוטו בחודש</strong> במשרה מלאה (
            {hours} שעות בחודש). לתושב עם 2.25 נקודות זיכוי נשארים מזה{' '}
            <strong>כ-{fmt(withPension.netSalary)} ₪ נטו</strong> עם הפרשת עובד לפנסיה של 6%, או{' '}
            <strong>כ-{fmt(noPension.netSalary)} ₪ נטו</strong> ללא הפרשה לפנסיה, לפי מדרגות המס וביטוח
            לאומי {YEAR}. בחצי משרה ({fmtHours(half.hours)} שעות) הברוטו הוא {fmtExact(half.monthlyGross)} ₪.
          </p>
        </section>

        {/* Scopes table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-ink mb-4">{rate} ₪ לשעה לפי היקף משרה</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-paper border border-ink/15 text-ink">
              <thead>
                <tr className="bg-cream-2 border-b border-ink/15">
                  <th className="p-3 text-right font-bold">היקף משרה</th>
                  <th className="p-3 text-left font-bold">שעות בחודש</th>
                  <th className="p-3 text-left font-bold">ברוטו בחודש</th>
                </tr>
              </thead>
              <tbody>
                {data.scopes.map((scope) => (
                  <tr key={scope.share} className="border-b border-ink/10">
                    <td className="p-3">{scope.label}</td>
                    <td className="p-3 text-left font-mono">{fmtHours(scope.hours)}</td>
                    <td className="p-3 text-left font-mono">{fmtExact(scope.monthlyGross)} ₪</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink/70">
            משרה מלאה מחושבת לפי {hours} שעות בחודש, המחלק שבו הביטוח הלאומי מפרסם את שכר המינימום
            לשעה. בשנה של 12 חודשי משרה מלאה זה {fmt(data.annualGross)} ₪ ברוטו. עובד שעתי מקבל שכר לפי
            השעות שעבד בפועל, ולכן הסכום משתנה מחודש לחודש; בחוזה שלכם מספר השעות למשרה מלאה עשוי
            להיות אחר.
          </p>
        </section>

        {/* Net breakdown — אותה טבלה כמו בעמודי /salary/[amount] */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-ink mb-4">
            כמה נטו נשאר מ-{rate} ₪ לשעה במשרה מלאה?
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-paper border border-ink/15 text-ink">
              <thead>
                <tr className="bg-cream-2 border-b border-ink/15">
                  <th className="p-3 text-right font-bold">רכיב</th>
                  <th className="p-3 text-left font-bold">ללא פנסיה</th>
                  <th className="p-3 text-left font-bold">עם פנסיה 6%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ink/10">
                  <td className="p-3">
                    שכר ברוטו ({rate} ₪ × {hours} שעות)
                  </td>
                  <td className="p-3 text-left font-mono">{gross} ₪</td>
                  <td className="p-3 text-left font-mono">{gross} ₪</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="p-3">מס הכנסה (אחרי 2.25 נ״ז)</td>
                  <td className="p-3 text-left font-mono">−{fmt(noPension.incomeTax)} ₪</td>
                  <td className="p-3 text-left font-mono">−{fmt(withPension.incomeTax)} ₪</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="p-3">ביטוח לאומי ודמי בריאות</td>
                  <td className="p-3 text-left font-mono">−{fmt(noPension.socialSecurity)} ₪</td>
                  <td className="p-3 text-left font-mono">−{fmt(withPension.socialSecurity)} ₪</td>
                </tr>
                <tr className="border-b border-ink/10">
                  <td className="p-3">פנסיה (עובד 6%)</td>
                  <td className="p-3 text-left font-mono">—</td>
                  <td className="p-3 text-left font-mono">−{fmt(withPension.pensionDeduction)} ₪</td>
                </tr>
                <tr className="bg-cream-2 font-bold border-b border-ink/10">
                  <td className="p-3">נטו בחודש</td>
                  <td className="p-3 text-left font-mono">{fmt(noPension.netSalary)} ₪</td>
                  <td className="p-3 text-left font-mono">{fmt(withPension.netSalary)} ₪</td>
                </tr>
                <tr>
                  <td className="p-3">נטו לשעת עבודה</td>
                  <td className="p-3 text-left font-mono">{fmt2(data.netPerHour.noPension)} ₪</td>
                  <td className="p-3 text-left font-mono">{fmt2(data.netPerHour.withPension)} ₪</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink/70">
            תושב עם 2.25 נקודות זיכוי, ללא קרן השתלמות וביטוח אובדן כושר עבודה. הונח שכל הברוטו
            מבוטח לפנסיה; זיכוי מס אפשרי על הפקדת העובד לפנסיה אינו כלול, ולכן זהו אומדן בלבד. נטו
            לשעת עבודה הוא הנטו החודשי חלקי {hours} שעות.
          </p>
        </section>

        {/* Credit point variants */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-ink mb-4">נטו לפי נקודות זיכוי</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-paper border border-ink/15 text-ink">
              <thead>
                <tr className="bg-cream-2 border-b border-ink/15">
                  <th className="p-3 text-right font-bold">נקודות זיכוי</th>
                  <th className="p-3 text-left font-bold">נטו ללא פנסיה</th>
                  <th className="p-3 text-left font-bold">נטו עם פנסיה 6%</th>
                </tr>
              </thead>
              <tbody>
                {data.salary.variants.map((v) => (
                  <tr key={v.creditPoints} className="border-b border-ink/10">
                    <td className="p-3">
                      {v.creditPoints}
                      {v.creditPoints === 2.25 && ' (תרחיש בסיס 1)'}
                      {v.creditPoints === 2.75 && ' (תרחיש בסיס 2)'}
                    </td>
                    <td className="p-3 text-left font-mono">{fmt(v.noPensionNet)} ₪</td>
                    <td className="p-3 text-left font-mono">{fmt(v.withPensionNet)} ₪</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink/70">
            הסכומים לחודש של משרה מלאה ({gross} ₪ ברוטו). לא בטוחים כמה נקודות זיכוי יש לכם? יש הבדל
            לפי מגדר, ילדים, תואר ועוד —{' '}
            <Link href="/personal-tax/tax-credits" className="text-gold hover:text-gold-2 font-medium">
              מחשבון נקודות זיכוי
            </Link>
            .
          </p>
        </section>

        {/* Minimum wage comparison */}
        <section className="mb-10 border-r-4 border-gold bg-cream-2 p-5" aria-label="השוואה לשכר המינימום">
          <h2 className="text-2xl font-bold text-ink mb-3">{rate} ₪ לשעה מול שכר המינימום</h2>
          <p className="leading-relaxed text-ink/85">
            שכר המינימום לשעה הוא {fmt2(minimumWage.hourlyMinimum)} ₪ (לפי {hours} שעות בחודש), ושכר
            המינימום החודשי למשרה מלאה הוא {fmt2(minimumWage.monthlyMinimum)} ₪, בתוקף מ-{minimumFrom}{' '}
            לפי פרסום הביטוח הלאומי. {rate} ₪ לשעה {minimumWage.meets ? 'גבוה' : 'נמוך'} משכר המינימום
            לשעה ב-{fmt2(Math.abs(minimumWage.hourlyDifference))} ₪
            {minimumWage.meets && <> ({aboveMinimumText(minimumWage.ratio)})</>}. במשרה מלאה זה{' '}
            {fmt2(Math.abs(minimumWage.monthlyDifference))} ₪{' '}
            {minimumWage.monthlyDifference >= 0 ? 'יותר' : 'פחות'} משכר המינימום החודשי.
          </p>
          <p className="mt-3 text-sm text-ink/75">
            <Link href="/employee-rights/minimum-wage" className="font-bold text-gold underline">
              שכר המינימום החודשי, היומי והשעתי
            </Link>{' '}
            ·{' '}
            <a
              className="text-gold underline"
              href="https://www.btl.gov.il/Mediniyut/GeneralData/Pages/%D7%A9%D7%9B%D7%A8%20%D7%9E%D7%99%D7%A0%D7%99%D7%9E%D7%95%D7%9D.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              המקור: שכר מינימום באתר הביטוח הלאומי
            </a>
          </p>
        </section>

        {/* How it is calculated */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-ink mb-4">איך החישוב נעשה</h2>
          <ol className="list-decimal pr-6 space-y-2 text-ink/85 leading-relaxed">
            <li>
              מכפילים את השכר לשעה במספר השעות בחודש: {rate} × {hours} = {gross} ₪ ברוטו.
            </li>
            <li>
              מהברוטו מחשבים מס הכנסה לפי מדרגות {YEAR} ומפחיתים זיכוי של {fmt(credit)} ₪ בחודש בגין
              2.25 נקודות זיכוי. התוצאה: כ-{fmt(noPension.incomeTax)} ₪ מס, והמדרגה השולית היא{' '}
              {noPension.marginalBracketInfo.currentBracketLabel}.
            </li>
            <li>
              מנכים ביטוח לאומי ודמי בריאות, כ-{fmt(noPension.socialSecurity)} ₪: בשיעור מופחת על חלק
              השכר הנמוך ובשיעור מלא על היתרה.
            </li>
            <li>
              בתרחיש עם פנסיה מנכים גם הפקדת עובד של 6%, {fmt(withPension.pensionDeduction)} ₪.
            </li>
          </ol>
          <p className="mt-4 text-ink/85 leading-relaxed">
            זה אותו חישוב, באותו מנוע, כמו ב
            <Link href="/salary" className="text-gold hover:text-gold-2 font-medium">
              עמודי ברוטו נטו לפי שכר חודשי
            </Link>{' '}
            וב
            <Link href="/personal-tax/salary-net-gross" className="text-gold hover:text-gold-2 font-medium">
              מחשבון השכר המלא
            </Link>
            .
          </p>

          <h3 className="text-xl font-bold text-ink mt-6 mb-3">מה לא כלול בחישוב</h3>
          <ul className="list-disc pr-6 space-y-2 text-ink/85 leading-relaxed">
            <li>זיכוי מס אפשרי על הפקדת העובד לפנסיה, ולכן הנטו עם פנסיה הוא אומדן.</li>
            <li>קרן השתלמות וביטוח אובדן כושר עבודה.</li>
            <li>
              שעות נוספות. לפי שיעורי המינימום שבחוק שעות עבודה ומנוחה, שעה נוספת בשכר של {rate} ₪ שווה
              לפחות {fmtExact(overtime.firstTwoHoursPay)} ₪ ({pct(overtime.firstTwoHoursRate)}) בשתי
              השעות הנוספות הראשונות ביום, ולפחות {fmtExact(overtime.afterTwoHoursPay)} ₪ (
              {pct(overtime.afterTwoHoursRate)}) בכל שעה אחריהן. פירוט ב
              <Link href="/employee-rights/overtime" className="text-gold hover:text-gold-2 font-medium">
                מדריך שעות נוספות
              </Link>
              .
            </li>
            <li>רכיבי שכר שאינם שכר השעה עצמו, למשל החזר נסיעות, דמי הבראה ותוספות.</li>
            <li>נקודות זיכוי והטבות מס אישיות מעבר לתרחישים שבטבלה.</li>
          </ul>
        </section>

        {/* CTA to full calculator */}
        <section className="mb-10 bg-ink p-6 text-cream">
          <p className="font-serif text-xl mb-3 leading-snug">
            עובדים מספר שעות אחר, או שיש לכם נקודות זיכוי והפרשות אחרות?
          </p>
          <Link
            href="/personal-tax/salary-net-gross"
            className="inline-block bg-gold px-8 py-3.5 text-sm font-bold text-paper transition hover:bg-gold-2"
          >
            למחשבון שכר נטו/ברוטו המלא ←
          </Link>
        </section>

        {/* FAQ (כולל FAQPage JSON-LD מתוך הקומפוננטה) */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-ink mb-6">שאלות נפוצות — {rate} ₪ לשעה</h2>
          <FAQ items={faqItems} />
        </section>

        {/* Nearby rates */}
        <section className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">✦ תעריפים קרובים</p>
          <ul className="flex flex-wrap gap-2">
            {data.nearbyRates.map((r) => (
              <li key={r}>
                <Link
                  href={`/salary/hourly/${r}`}
                  className="inline-block bg-paper border border-ink/15 hover:border-gold px-3 py-2 text-sm text-ink transition"
                >
                  {r} ₪ לשעה כמה זה בחודש
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/salary/hourly"
                className="inline-block bg-paper border border-ink/15 hover:border-gold px-3 py-2 text-sm text-gold font-medium transition"
              >
                כל התעריפים לפי שעה
              </Link>
            </li>
          </ul>
        </section>

        {/* Related links */}
        <section className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-3">✦ כלים רלוונטיים</p>
          <ul className="grid sm:grid-cols-2 gap-3">
            {relatedLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between gap-2 bg-paper border border-ink/15 hover:bg-paper-hover p-4 transition"
                >
                  <span className="text-ink font-medium">{l.label}</span>
                  <ArrowLeft className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Disclaimer + sources */}
        <section className="mb-8 bg-cream-2 border border-ink/15 p-4">
          <p className="text-sm text-ink/75 leading-relaxed">
            החישוב משוער ומבוסס על מדרגות המס, נקודות הזיכוי וביטוח לאומי לשנת {YEAR}, בהנחות המפורטות
            בעמוד. חישוב הנטו עם פנסיה אינו כולל זיכוי מס אפשרי בגין הפקדת העובד לפנסיה. הנטו בפועל
            תלוי במספר השעות שעבדתם, בנתונים האישיים ובהרכב התלוש. אין לראות בתוכן ייעוץ מס — הוא אינו
            תחליף לייעוץ מקצועי אישי.
          </p>
          <p className="mt-3 text-sm text-ink/75">
            מקורות:{' '}
            <a
              className="text-gold underline"
              href="https://www.gov.il/BlobFolder/generalpage/income-tax-monthly-deductions-booklet/he/generalInformation_income-tax-monthly-deductions-booklet_monthly-deductions-booklet-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              לוח ניכויים 2026 של רשות המסים
            </a>
            ,{' '}
            <a
              className="text-gold underline"
              href="https://www.btl.gov.il/Insurance/Rates/Pages/%D7%9C%D7%A2%D7%95%D7%91%D7%93%D7%99%D7%9D%20%D7%A9%D7%9B%D7%99%D7%A8%D7%99%D7%9D.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              שיעורי דמי ביטוח לשכיר
            </a>
            ,{' '}
            <a
              className="text-gold underline"
              href="https://www.btl.gov.il/Mediniyut/GeneralData/Pages/%D7%A9%D7%9B%D7%A8%20%D7%9E%D7%99%D7%A0%D7%99%D7%9E%D7%95%D7%9D.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              שכר מינימום והמחלק של {hours} שעות (הביטוח הלאומי)
            </a>
            ,{' '}
            <a
              className="text-gold underline"
              href="https://he.wikisource.org/wiki/חוק_שעות_עבודה_ומנוחה"
              target="_blank"
              rel="noopener noreferrer"
            >
              חוק שעות עבודה ומנוחה, תשי״א־1951 (סעיף 16)
            </a>
            .
          </p>
        </section>

        <section className="mb-8">
          <AuthorBox />
        </section>
      </div>
    </div>
  );
}
