'use client';

import { useSyncExternalStore } from 'react';
import { daysUntil, remainingDaysLabel, upcomingDayLabel } from '@/lib/data/macroeconomic-data';

interface DaysLeftProps {
  /** תאריך היעד, YYYY-MM-DD */
  date: string;
  /** deadline: "נותרו N ימים" / "המועד חלף". upcoming: "היום" / "מחר" / "בעוד N ימים". */
  mode: 'deadline' | 'upcoming';
  /** במצב deadline: ספירת הימים מוצגת רק כשנותרו לכל היותר מספר הימים הזה. */
  urgentDays?: number;
  /** טקסט שמוצג לפני התווית, למשל " — ". */
  prefix?: string;
}

const subscribe = () => () => {};

/**
 * ספירת ימים יחסית שמחושבת בדפדפן, לפי התאריך בישראל ברגע הצפייה. ה-HTML של הדפים
 * נשמר במטמון (ISR), ולכן ספירה שמחושבת בשרת עלולה להישאר מיושנת ביום או יותר —
 * כאן השרת אינו מרנדר דבר והתווית מופיעה רק אחרי הטעינה.
 */
export function DaysLeft({ date, mode, urgentDays = 45, prefix = '' }: DaysLeftProps) {
  const days = useSyncExternalStore<number | null>(subscribe, () => daysUntil(date), () => null);
  if (days === null) return null;

  if (mode === 'upcoming') {
    const label = upcomingDayLabel(days);
    return label ? <strong>{prefix}{label}</strong> : null;
  }
  if (days < 0) return <span className="text-ink/75">{prefix}המועד חלף</span>;
  if (days > urgentDays) return null;
  return <strong className="text-red-700">{prefix}{remainingDaysLabel(days)}</strong>;
}
