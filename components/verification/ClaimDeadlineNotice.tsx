import { useId, type ReactNode } from 'react';
import { daysUntil, formatShortDate } from '@/lib/data/macroeconomic-data';
import { DaysLeft } from '@/components/verification/DaysLeft';

export interface ClaimDeadlineItem {
  /** למשל "שנת המס 2024" */
  label: string;
  /** מועד אחרון, YYYY-MM-DD */
  deadline: string;
}

interface ClaimDeadlineNoticeProps {
  heading: string;
  items: readonly ClaimDeadlineItem[];
  sourceUrl: string;
  sourceLabel: string;
  /** הבהרה שמוצגת מתחת לרשימה, למשל על איזה ערוץ הגשה חלים המועדים. */
  note?: ReactNode;
  /** אם הוגדר, מוצגים רק מועדים שנותרו עד אליהם לכל היותר מספר הימים הזה. */
  withinDays?: number;
  /** מתחת לסף הזה מוצגת ספירת הימים שנותרו. */
  urgentDays?: number;
}

/**
 * תיבת מועדים אחרונים שנגזרת מקבועים. מועד שעבר אינו מוצג, ואם לא נותר מועד פתוח
 * התיבה אינה מוצגת כלל. הסינון נעשה בזמן הרינדור, ולכן דף שמשתמש בה מגדיר
 * `export const revalidate`. התאריך המוחלט מרונדר בשרת; ספירת הימים והסימון
 * "המועד חלף" מחושבים בדפדפן (DaysLeft), כדי שעותק ישן מהמטמון לא יציג ספירה שגויה.
 */
export function ClaimDeadlineNotice({ heading, items, sourceUrl, sourceLabel, note, withinDays, urgentDays = 45 }: ClaimDeadlineNoticeProps) {
  const headingId = useId();
  const now = new Date();
  const open = items
    .map((item) => ({ ...item, days: daysUntil(item.deadline, now) }))
    .filter((item) => item.days >= 0 && (withinDays === undefined || item.days <= withinDays));
  if (open.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="not-prose my-8 border-2 border-gold bg-cream-2 p-5 text-ink">
      <h2 id={headingId} className="mb-3 text-xl font-bold">{heading}</h2>
      <ul className="space-y-2 leading-relaxed">
        {open.map((item) => (
          <li key={item.label}>
            {item.label}: עד <time dateTime={item.deadline} className="font-bold">{formatShortDate(item.deadline)}</time>
            <DaysLeft date={item.deadline} mode="deadline" urgentDays={urgentDays} prefix=" — " />
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 text-sm leading-relaxed">{note}</p>}
      <p className="mt-3 text-sm text-ink/75">
        מקור:{' '}
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{sourceLabel}</a>.
        המועד הקובע הוא זה שמופיע בשירות הרשמי.
      </p>
    </section>
  );
}
