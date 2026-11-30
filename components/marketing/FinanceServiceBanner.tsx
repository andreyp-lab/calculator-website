'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackCourseEvent } from '@/components/marketing/CourseCTA';
import { FINANCE_SERVICE_URL, withBannerUtm } from '@/lib/data/course-routing';

/**
 * באנר לשירות ניהול הכספים במיקור חוץ, בעמודי /business. שירות ולא קורס, ולכן
 * העיצוב והאירועים נפרדים מ-CourseCTA. כל טענה כאן מופיעה בדף השירות ב-profitmargin.co.il.
 */
export function FinanceServiceBanner() {
  const pathname = usePathname();
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = asideRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        trackCourseEvent('finance_service_cta_view', { source_path: pathname });
        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <aside
      ref={asideRef}
      aria-label="שירות ניהול כספים לעסקים"
      data-finance-service=""
      className="my-12 border-2 border-ink bg-paper p-6 text-ink sm:p-8"
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-gold">
        ניהול כספים במיקור חוץ · ProfitMargin
      </p>
      <p className="mb-3 font-serif text-xl leading-snug sm:text-2xl">
        צריכים סמנכ״ל כספים, אבל לא במשרה מלאה?
      </p>
      <p className="mb-5 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-base">
        מנהל כספים חיצוני בהיקף חלקי ומוגדר מראש: תזרים, תקציב ובקרה, דיווח להנהלה, תמחור
        ורווחיות ועבודה מול הבנקים. השירות אינו מחליף את הנהלת החשבונות או את רואה החשבון.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={withBannerUtm(FINANCE_SERVICE_URL, 'cfo-service', 'business')}
          target="_blank"
          rel="noopener"
          onClick={() => trackCourseEvent('finance_service_cta_click', { source_path: pathname })}
          className="inline-block bg-ink px-6 py-3 text-sm font-bold text-cream transition hover:bg-ink-deep"
        >
          לפרטי השירות ולשיחת היכרות ללא עלות ←
        </a>
        <span className="text-xs text-ink/60">העסק של רו״ח אנדרי פלטונוב, בוגר PwC</span>
      </div>
    </aside>
  );
}
