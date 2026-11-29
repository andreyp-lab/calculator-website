import { Children, cloneElement, Fragment, isValidElement, ReactNode } from 'react';
import { Breadcrumbs, Breadcrumb } from './Breadcrumbs';
import { DisclaimerBox } from './DisclaimerBox';
import { AuthorBox } from './AuthorBox';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { CalculatorSchemaClient } from '@/components/seo/CalculatorSchemaClient';
import { RelatedCalculators } from './RelatedCalculators';
import { CourseCTA } from '@/components/marketing/CourseCTA';

interface CalculatorLayoutProps {
  title: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  lastUpdated?: string;
  calculator?: ReactNode;
  content?: ReactNode;
  faq?: ReactNode;
  sources?: ReactNode;
  /** URL עמוד המחשבון (נתיב יחסי כגון /personal-tax/income-tax). אם לא סופק – נגזר מ-breadcrumbs. */
  pageUrl?: string;
  /**
   * "תשובה מהירה" — פסקה של 80-120 מילים שעונה ישירות על שאלת החיפוש עם המספרים המרכזיים.
   * מוצגת מיד אחרי הכותרת (Featured Snippets + ציטוט ב-AI Overviews/Perplexity).
   * class="answer-box" משמש גם כ-selector ל-Speakable schema.
   */
  quickAnswer?: ReactNode;
  /** בלוק "הטמע באתר שלך" (EmbedCodeBox) — מוצג אחרי המחשבונים הקשורים */
  embed?: ReactNode;
  /** כתב ויתור ייעודי למחשבון רגיש; ללא ערך מוצג הנוסח הכללי. */
  disclaimerText?: string;
  /** טקסט ארוך: שלושה באנרים לקורס (התחלה, אמצע התוכן, סוף). ברירת המחדל נקבעת לפי אורך התוכן. */
  longRead?: boolean;
}

const LONG_CONTENT_WORDS = 600;

/** ספירת מילים של הטקסט הכתוב ישירות ב-JSX (בלי טקסט שרכיבים פנימיים מייצרים). */
function countWords(node: ReactNode): number {
  if (typeof node === 'string' || typeof node === 'number') return String(node).split(/\s+/).filter(Boolean).length;
  if (Array.isArray(node)) return node.reduce<number>((sum, child) => sum + countWords(child), 0);
  return isValidElement<{ children?: ReactNode }>(node) ? countWords(node.props.children) : 0;
}

/**
 * מפצל תוכן (Fragment או div עוטף) לפני ה-h2 הקרוב ביותר לאמצע, לפי אורך הטקסט.
 * אם אין מבנה כזה, התוכן נשאר שלם ולא נוסף באנר אמצע.
 */
function splitAtMiddleHeading(content: ReactNode): [ReactNode, ReactNode] {
  if (
    !isValidElement<{ children?: ReactNode }>(content) ||
    (content.type !== Fragment && content.type !== 'div')
  ) {
    return [content, null];
  }
  const nodes = Children.toArray(content.props.children);
  const textLength = (node: ReactNode): number => {
    if (typeof node === 'string' || typeof node === 'number') return String(node).length;
    if (Array.isArray(node)) return node.reduce<number>((sum, child) => sum + textLength(child), 0);
    return isValidElement<{ children?: ReactNode }>(node) ? textLength(node.props.children) : 0;
  };
  const lengths = nodes.map(textLength);
  const half = lengths.reduce((sum, length) => sum + length, 0) / 2;
  let before = 0;
  let splitAt = -1;
  let bestDistance = Infinity;
  nodes.forEach((node, index) => {
    if (index > 0 && isValidElement(node) && node.type === 'h2' && Math.abs(before - half) < bestDistance) {
      bestDistance = Math.abs(before - half);
      splitAt = index;
    }
    before += lengths[index];
  });
  if (splitAt <= 0) return [content, null];
  // כל חצי נשאר בתוך אותו עוטף, כדי לשמור על העיצוב שלו.
  return [
    cloneElement(content, { key: 'content-start' }, ...nodes.slice(0, splitAt)),
    cloneElement(content, { key: 'content-rest' }, ...nodes.slice(splitAt)),
  ];
}

export function CalculatorLayout({
  title,
  description,
  breadcrumbs,
  lastUpdated,
  calculator,
  content,
  faq,
  sources,
  pageUrl,
  quickAnswer,
  embed,
  disclaimerText,
  longRead: longReadProp,
}: CalculatorLayoutProps) {
  const longRead = longReadProp ?? countWords(content) >= LONG_CONTENT_WORDS;
  const [contentStart, contentRest] = longRead ? splitAtMiddleHeading(content) : [content, null];
  // בנה BreadcrumbList items מה-breadcrumbs הקיימים.
  // ל-breadcrumb האחרון (הדף הנוכחי) אין href, ולכן נשתמש ב-pageUrl;
  // בלעדיו נשמיט את item לגמרי – schema.org מתיר זאת לאיבר האחרון,
  // וזה עדיף על נפילה לכתובת האתר שמצביעה שגויות על דף הבית.
  const breadcrumbSchemaItems = breadcrumbs.map((b, i) => ({
    name: b.label,
    url: b.href ?? (i === breadcrumbs.length - 1 ? pageUrl : undefined),
  }));

  // נתיב הדף הנוכחי לצורך "מחשבונים קשורים": pageUrl, או ה-href האחרון ב-breadcrumbs
  const currentPath =
    pageUrl ?? [...breadcrumbs].reverse().find((b) => b.href)?.href ?? undefined;

  return (
    <article className="bg-cream">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        {/* Header */}
        <header className="mb-8 pb-6 border-b border-ink/15">
          <h1 className="text-3xl md:text-4xl font-bold text-ink mb-3">{title}</h1>
          <p className="text-lg text-ink/65 leading-relaxed">{description}</p>
          {lastUpdated && (
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold mt-4">
              עודכן לאחרונה: <time dateTime={lastUpdated}>{lastUpdated}</time>
            </p>
          )}
        </header>

        {/* תשובה מהירה — snippet ל-Google ול-AI engines */}
        {quickAnswer && (
          <section
            className="answer-box bg-cream-2 border-r-4 border-gold p-5 mb-8"
            aria-label="תשובה מהירה"
          >
            {quickAnswer}
          </section>
        )}

        {/* Calculator (above the fold) */}
        {calculator && <section className="mb-12">{calculator}</section>}

        {/* Disclaimer */}
        <div className="mb-8">
          <DisclaimerBox text={disclaimerText} />
        </div>

        {/* קידום קורסי FinSchool — מיד אחרי התוצאה והדיסקליימר, לפני התוכן */}
        <CourseCTA slot={longRead ? 'start' : 'end'} />

        {/* Content */}
        {content && (
          <section className={`prose guide-copy min-w-0 text-ink ${contentRest ? '' : 'mb-12'}`}>
            {contentStart}
          </section>
        )}
        {contentRest && (
          <>
            <CourseCTA slot="middle" />
            <section className="prose guide-copy min-w-0 mb-12 text-ink">{contentRest}</section>
          </>
        )}

        {/* FAQ */}
        {faq && (
          <section className="mb-12">
            <h2 className="text-2xl text-ink mb-6">שאלות נפוצות</h2>
            {faq}
          </section>
        )}

        {/* Sources */}
        {sources && (
          <section className="mb-12">
            <h2 className="text-2xl text-ink mb-4">מקורות וקישורים רשמיים</h2>
            {sources}
          </section>
        )}

        {longRead && <CourseCTA slot="end" />}

        {/* Related calculators — internal linking */}
        <RelatedCalculators currentPath={currentPath} />

        {/* Embed-this-calculator (backlink engine) */}
        {embed && <div className="mb-8">{embed}</div>}

        {/* Author */}
        <section className="mb-8">
          <AuthorBox />
        </section>
      </div>

      {/* SEO Schemas – BreadcrumbList + SoftwareApplication */}
      <BreadcrumbSchema items={breadcrumbSchemaItems} />
      {calculator && (
        <CalculatorSchemaClient
          name={title}
          description={description}
          urlOverride={pageUrl}
          lastUpdated={lastUpdated}
        />
      )}
    </article>
  );
}
