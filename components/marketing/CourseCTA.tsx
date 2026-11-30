'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  COURSE_DESTINATIONS,
  getCourseRouting,
  hasExistingCoursePromotion,
  normalizeCoursePath,
  withBannerUtm,
  type CourseId,
  type CoursePlacement,
} from '@/lib/data/course-routing';

/**
 * באנר קידום קורסי FinSchool — מוצג רק בתוכן שהמיפוי המרכזי מסווג כרלוונטי.
 *
 * מיפוי:
 * - עמודי בעלי עסקים (חברה, דיבידנד, עלות מעסיק) וכלי ניהול עסקיים
 *   (/tools, /business) → קורס "מנהל הכספים" (CFO)
 * - שאר עמודי /self-employed, תוכן מס לעצמאים וכלי חילוץ מע״מ → קורס
 *   "הכסף של העסק בידיים שלך" (CPA)
 * - בכל עמוד אחר הרכיב לא מרונדר כלל.
 *
 * עקרון מסר (לפי קו הקרייטיבים של FinSchool): eyebrow → headline → support → CTA.
 */

const COURSES = {
  cpa: {
    // דף המכירה המשולב באתר (1:1) — לא הפניה חיצונית
    url: COURSE_DESTINATIONS.cpa,
    eyebrow: 'קורס דיגיטלי לעצמאים · בהדרכת רו״ח',
    headline: 'למד לנהל את כספי העסק, מהדיווח ועד התכנון.',
    support:
      'מע״מ, מס הכנסה וביטוח לאומי — הסברים וכלים שיעזרו להבין את חובות העסק ולבדוק את התשלומים שלו.',
    cta: 'לפרטי הקורס',
  },
  cfo: {
    url: COURSE_DESTINATIONS.cfo,
    eyebrow: 'קורס דיגיטלי לבעלי עסקים · בהדרכת רו״ח',
    headline: 'למד לנהל את כספי העסק.',
    support:
      'תזרים מזומנים, תקציב שנתי, הון חוזר והתנהלות מול הבנק — שיעורים ותכני עזר לניהול כספי העסק.',
    cta: 'לפרטי הקורס',
  },
  ai: {
    url: COURSE_DESTINATIONS.ai,
    eyebrow: 'קורס Claude בעברית · מלמד רו״ח',
    headline: 'ללמוד לעבוד עם Claude, ולדעת לבדוק את התוצאה.',
    support:
      '13 מודולים ו-20 שעות בעברית: Excel, Word ו-PowerPoint, ובניית כלים עם Claude Code. מתאים גם בלי ידע קודם בתכנות.',
    cta: 'לפרטי הקורס',
  },
} as const;

interface CourseCopy {
  headline: string;
  support: string;
}

/** מיקום הבאנר בטקסט ארוך. לכל מיקום מסר ועיצוב שונים; ברירת המחדל היא באנר הסיום. */
export type CourseSlot = 'start' | 'middle' | 'end';

/**
 * מסרי ההתחלה והאמצע. כל טענה כאן מופיעה בדף המכירה של הקורס (/lp/cpa.html, /lp/cfo.html):
 * שיעורים מוקלטים בקצב אישי, שיעור ניסיון חינם, נושאי הסילבוס. בלי מחיר והבטחות תוצאה.
 */
const SLOT_COPY = {
  ai: {
    start: {
      eyebrow: 'קורס Claude בעברית · שיעור לדוגמה',
      headline: 'עדיין עושים את הכול ידנית ב-Excel?',
      support: 'קורס דיגיטלי ל-Claude בעברית, בהדרכת רו״ח. אפשר לצפות בשיעור לדוגמה בלי הרשמה.',
      cta: 'לשיעור הדוגמה ולפרטים',
    },
    middle: {
      eyebrow: 'מתוך תוכן קורס Claude',
      headline: 'רוצים ש-AI יעזור בעבודה, ולא רק יענה על שאלות?',
      support: 'לימוד בקצב אישי, ובין הנושאים:',
      topics: [
        'Excel, Word, PowerPoint ו-Google Workspace',
        'בדיקת תשובות: איך מזהים טעות לפני שמשתמשים בתוצאה',
        'Claude Code: אתר, דף נחיתה ודשבורד',
      ],
      cta: 'לתוכנית הלימודים',
    },
  },
  cpa: {
    start: {
      eyebrow: 'לעצמאים · שיעור ניסיון חינם',
      headline: 'מע״מ, מס הכנסה וביטוח לאומי מבלבלים?',
      support: 'יש קורס דיגיטלי לעצמאים בהדרכת רו״ח. אפשר לצפות בשיעור לדוגמה לפני שמחליטים.',
      cta: 'לשיעור הניסיון ולפרטים',
    },
    middle: {
      eyebrow: 'מתוך תוכן הקורס לעצמאים',
      headline: 'מעדיפים ללמוד את זה לפי הסדר?',
      support: 'שיעורים מוקלטים בקצב אישי, ובין הנושאים:',
      topics: [
        'פתיחת עסק מול הרשויות, ועוסק פטור מול מורשה',
        'מע״מ, מקדמות מס והוצאות מוכרות',
        'ביטוח לאומי, פנסיה וקרן השתלמות',
      ],
      cta: 'לתוכן הקורס המלא',
    },
  },
  cfo: {
    start: {
      eyebrow: 'לבעלי עסקים · שיעור ניסיון חינם',
      headline: 'יש רווח על הנייר, אבל הכסף בבנק לא מסתדר?',
      support: 'יש קורס דיגיטלי לניהול כספי העסק בהדרכת רו״ח. אפשר לצפות בשיעור לדוגמה לפני שמחליטים.',
      cta: 'לשיעור הניסיון ולפרטים',
    },
    middle: {
      eyebrow: 'מתוך תוכן קורס CFO',
      headline: 'רוצים להפוך את החומר לשגרת ניהול?',
      support: 'שיעורים מוקלטים בקצב אישי וכלי Excel, ובין הנושאים:',
      topics: [
        'רווח מול תזרים, וקריאת דוחות כספיים',
        'תקציב שנתי, הון חוזר וגבייה',
        'עבודה מול הבנק, מסגרות אשראי ובקרה חודשית',
      ],
      cta: 'לתוכן הקורס המלא',
    },
  },
} as const;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function trackCourseEvent(eventName: string, params: Record<string, string>) {
  const analytics = window as AnalyticsWindow;
  analytics.dataLayer = analytics.dataLayer || [];
  analytics.gtag = analytics.gtag || function gtag(...args: unknown[]) {
    analytics.dataLayer?.push(args);
  };
  analytics.gtag('event', eventName, params);
}

/**
 * מתאים את המסר לשאלה שהביאה את הקורא לעמוד. הקורס עצמו לא משתנה — רק
 * החיבור בין הערך שקיבל בעמוד לבין הצעד הבא הרלוונטי עבורו.
 */
function getContextualCopy(path: string, courseId: CourseId): CourseCopy {
  const normalizedPath = normalizeCoursePath(path);

  if (courseId === 'ai') {
    if (/^\/(savings|pension|investments|real-estate|vehicles|insurance)(\/|$)/.test(normalizedPath)) {
      return {
        headline: 'רוצים לבנות לעצמכם מעקב ב-Excel, ולבדוק שהוא נכון?',
        support:
          'בקורס Claude לומדים לנתח קבצים, לבנות נוסחאות ודוחות ולאמת את התוצאה מול המקור. 13 מודולים בעברית, בקצב אישי.',
      };
    }
  }

  if (courseId === 'cpa') {
    if (
      normalizedPath.includes('opening-business') ||
      normalizedPath.includes('business-setup-cost') ||
      normalizedPath.includes('osek-patur') ||
      normalizedPath.includes('esek-zeir') ||
      normalizedPath.includes('first-90-days')
    ) {
      return {
        headline: 'פתחתם עסק? עכשיו בונים שגרת ניהול מסודרת.',
        support:
          'הקורס מחבר בין פתיחת התיק לבין העבודה השוטפת: מסמכים, מע״מ, מס הכנסה וביטוח לאומי — בשפה ברורה ובהדרכת רו״ח.',
      };
    }

    if (
      normalizedPath.includes('/invoices') ||
      normalizedPath.includes('/vat') ||
      normalizedPath.includes('allowed-expenses')
    ) {
      return {
        headline: 'להבין מה מוציאים, מה שומרים ומה מדווחים.',
        support:
          'בקורס לעצמאים לומדים לחבר בין חשבוניות, מע״מ, הוצאות מוכרות והתשלומים לרשויות — בלי להסתמך על ניחושים.',
      };
    }

    if (
      normalizedPath.includes('tax-advances') ||
      normalizedPath.includes('social-security') ||
      normalizedPath.includes('/net') ||
      normalizedPath.includes('year-end')
    ) {
      return {
        headline: 'רוצים להבין מה עומד מאחורי החיובים של העסק?',
        support:
          'הקורס מסביר כיצד מע״מ, מס הכנסה וביטוח לאומי מתחברים לאורך השנה, ואילו נתונים כדאי לבדוק לפני שפונים לאיש מקצוע.',
      };
    }
  }

  if (courseId === 'cfo') {
    if (
      normalizedPath.includes('cash-flow') ||
      normalizedPath.includes('cashflow') ||
      normalizedPath.includes('/budget') ||
      normalizedPath.includes('/forecast')
    ) {
      return {
        headline: 'הופכים תקציב ותזרים לשגרת ניהול של העסק.',
        support:
          'בקורס CFO לומדים לעבוד באופן שוטף עם תזרים, תקציב ותרחישים — כדי לקבל החלטות על בסיס המספרים ולא רק בדיעבד.',
      };
    }

    if (
      normalizedPath.includes('credit') ||
      normalizedPath.includes('loan-eligibility') ||
      normalizedPath.includes('working-capital')
    ) {
      return {
        headline: 'מתכוננים לשיחת אשראי עם תמונה פיננסית מסודרת.',
        support:
          'קורס CFO מחבר בין תזרים, הון חוזר, תקציב והתנהלות מול הבנק — בלי להבטיח אישור ובלי להחליף בדיקה מקצועית.',
      };
    }

    if (
      normalizedPath.includes('profit-and-loss') ||
      normalizedPath.includes('financial-analysis') ||
      normalizedPath.includes('business-finance')
    ) {
      return {
        headline: 'קוראים את המספרים — ומשתמשים בהם כדי לנהל.',
        support:
          'בקורס CFO לומדים לחבר בין דוח רווח והפסד, תזרים מזומנים ותקציב, ולתרגם את הנתונים לשגרת ניהול מעשית.',
      };
    }
  }

  return COURSES[courseId];
}

interface CourseCTAProps {
  /** נתיב מפורש מאפשר רינדור יציב גם כשהרכיב משובץ בדף ייעודי. */
  path?: string;
  /** עקיפה ידנית למקרים שבהם הקורס נקבע על ידי הקשר תוכן שאינו URL. */
  courseId?: CourseId;
  placement?: CoursePlacement;
  slot?: CourseSlot;
  /** באנר הסיום הכללי של האתר: מוסתר ב-CSS כשלעמוד יש באנר סיום משלו. */
  siteWide?: boolean;
  /** מיועד לפריסה משותפת: מונע CTA נוסף בעמוד שכבר מקדם קורס. */
  suppressIfPromoted?: boolean;
  className?: string;
}

export function CourseCTA({
  path,
  courseId,
  placement,
  slot = 'end',
  siteWide = false,
  suppressIfPromoted = false,
  className,
}: CourseCTAProps = {}) {
  const pathname = usePathname();
  const sourcePath = path ?? pathname;
  const asideRef = useRef<HTMLElement>(null);
  const trackedViewRef = useRef<string | null>(null);
  const route = sourcePath ? getCourseRouting(sourcePath) : null;
  const resolvedCourseId = courseId ?? route?.courseId;
  const resolvedPlacement = placement ?? route?.placement ?? 'calculator';
  const shouldSuppress = Boolean(
    sourcePath && suppressIfPromoted && hasExistingCoursePromotion(sourcePath),
  );

  useEffect(() => {
    if (!sourcePath || !resolvedCourseId || shouldSuppress || !asideRef.current) return;

    const trackingKey = `${resolvedCourseId}:${resolvedPlacement}:${slot}:${sourcePath}`;
    const node = asideRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || trackedViewRef.current === trackingKey) return;
        trackedViewRef.current = trackingKey;
        trackCourseEvent('course_cta_view', {
          course_id: resolvedCourseId,
          placement: resolvedPlacement,
          slot,
          source_path: sourcePath,
        });
        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [resolvedCourseId, resolvedPlacement, shouldSuppress, slot, sourcePath]);

  if (!sourcePath || !resolvedCourseId || shouldSuppress) return null;

  const course = COURSES[resolvedCourseId];
  // קורס Claude נמכר בדומיין נפרד, ולכן רק הקישור אליו מקבל UTM.
  const href =
    resolvedCourseId === 'ai' ? withBannerUtm(course.url, 'ai-course', slot) : course.url;
  const copy = getContextualCopy(sourcePath, resolvedCourseId);

  const trackClick = () => {
    trackCourseEvent('course_cta_click', {
      course_id: resolvedCourseId,
      placement: resolvedPlacement,
      slot,
      source_path: sourcePath,
    });
  };

  if (slot === 'start') {
    const message = SLOT_COPY[resolvedCourseId].start;
    return (
      <aside
        ref={asideRef}
        aria-label="קורס דיגיטלי מומלץ"
        data-course-slot="start"
        className={cn(
          'not-prose my-8 flex flex-col gap-3 border-r-4 border-gold bg-paper p-4 text-ink sm:flex-row sm:items-center sm:justify-between sm:gap-6',
          className,
        )}
      >
        <div>
          <p className="!m-0 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">{message.eyebrow}</p>
          <p className="!mb-1 !mt-1 text-base font-bold leading-snug text-ink">{message.headline}</p>
          <p className="!m-0 text-sm leading-relaxed text-ink/70">{message.support}</p>
        </div>
        <Link
          href={href}
          onClick={trackClick}
          className="inline-block shrink-0 border border-gold px-5 py-2.5 text-center text-sm font-bold !text-ink !no-underline transition hover:bg-gold hover:!text-paper"
        >
          {message.cta} ←
        </Link>
      </aside>
    );
  }

  if (slot === 'middle') {
    const message = SLOT_COPY[resolvedCourseId].middle;
    return (
      <aside
        ref={asideRef}
        aria-label="קורס דיגיטלי מומלץ"
        data-course-slot="middle"
        className={cn('not-prose my-10 border-2 border-gold/60 bg-cream-2 p-5 text-ink sm:p-7', className)}
      >
        <p className="!m-0 font-mono text-xs uppercase tracking-[0.12em] text-gold">{message.eyebrow}</p>
        <p className="!mb-2 !mt-2 font-serif text-xl leading-snug text-ink sm:text-2xl">{message.headline}</p>
        <p className="!mb-3 !mt-0 text-sm text-ink/70">{message.support}</p>
        <ul className="!mb-5 !mt-0 list-none space-y-2 !p-0 text-sm text-ink">
          {message.topics.map((topic) => (
            <li key={topic} className="!m-0 flex items-start gap-2 !p-0">
              <span aria-hidden="true" className="font-bold text-gold">✓</span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
        <Link
          href={href}
          onClick={trackClick}
          className="inline-block bg-ink px-6 py-3 text-sm font-bold !text-cream !no-underline transition hover:bg-ink-deep"
        >
          {message.cta} ←
        </Link>
      </aside>
    );
  }

  return (
    <aside
      ref={asideRef}
      aria-label="קורס דיגיטלי מומלץ"
      data-course-slot="end"
      data-course-global={siteWide ? '' : undefined}
      className={cn(
        'not-prose my-12 border border-gold-light/30 bg-ink p-6 text-cream sm:p-8',
        className,
      )}
    >
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-light mb-3">
        {'// '}{course.eyebrow}
      </p>
      <p className="font-serif text-xl sm:text-2xl mb-3 leading-snug text-cream">{copy.headline}</p>
      <p className="text-sm sm:text-base text-cream/70 leading-relaxed mb-5 max-w-2xl">
        {copy.support}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href={href}
          onClick={trackClick}
          className="inline-block bg-gold px-8 py-3.5 text-sm font-bold text-paper transition hover:bg-gold-2"
        >
          {course.cta} ←
        </Link>
        <span className="text-xs text-cream/50">
          FinSchool · רו״ח אנדרי פלטונוב, בוגר PwC
        </span>
      </div>
    </aside>
  );
}
