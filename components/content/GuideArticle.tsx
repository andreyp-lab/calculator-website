import type { ReactNode } from 'react';
import Link from 'next/link';
import { AuthorBox } from '@/components/calculator/AuthorBox';
import { Breadcrumbs } from '@/components/calculator/Breadcrumbs';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { FAQSchema } from '@/components/seo/FAQSchema';

export interface GuideCrumb {
  label: string;
  /** נתיב פנימי. האיבר האחרון (העמוד עצמו) בלי href. */
  href?: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideSource {
  label: string;
  href: string;
}

export interface GuideRelated {
  label: string;
  href: string;
}

interface GuideArticleProps {
  /** הנתיב הקנוני של העמוד, למשל /personal-tax/tax-refund/status */
  path: string;
  crumbs: GuideCrumb[];
  eyebrow: string;
  title: string;
  lead: ReactNode;
  /** תאריך הבדיקה מול המקורות, YYYY-MM-DD */
  updated: string;
  /** תיבת התשובה המהירה */
  answer: ReactNode;
  /** גוף המדריך: כותרות h2, פסקאות, רשימות וטבלאות */
  children: ReactNode;
  faqHeading: string;
  faqs: GuideFaq[];
  /** המקורות הרשמיים ששימשו בפועל לכתיבת העמוד */
  sources: GuideSource[];
  related?: GuideRelated[];
  disclaimer: string;
}

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${parseInt(day, 10)}.${parseInt(month, 10)}.${year}`;
}

/**
 * מדריך תוכן שעונה על שאלה אחת (עמוד־בן של אשכול): פירורי לחם, תשובה מהירה, גוף,
 * שאלות נפוצות עם סכימה, מקורות רשמיים, הבהרה ומחבר — לפי docs/content-source-policy.md.
 */
export function GuideArticle({
  path,
  crumbs,
  eyebrow,
  title,
  lead,
  updated,
  answer,
  children,
  faqHeading,
  faqs,
  sources,
  related = [],
  disclaimer,
}: GuideArticleProps) {
  return (
    <main className="min-h-screen bg-cream" dir="rtl">
      <BreadcrumbSchema
        items={crumbs.map((crumb) => ({ name: crumb.label, url: crumb.href ?? path }))}
      />
      <FAQSchema items={faqs} />
      <article className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6">
          <Breadcrumbs items={crumbs} />
        </div>

        <header className="mb-8 border-b border-ink/15 pb-6">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-gold">{'// '}{eyebrow} ✦</p>
          <h1 className="mb-4 text-3xl font-bold text-ink md:text-4xl">{title}</h1>
          <p className="text-lg leading-relaxed text-ink/75">{lead}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-gold">
            נבדק מול המקורות הרשמיים: <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
        </header>

        <section className="answer-box mb-10 border-r-4 border-gold bg-cream-2 p-5" aria-label="תשובה מהירה">
          <p className="leading-relaxed text-ink/85">{answer}</p>
        </section>

        <div className="prose prose-lg max-w-none text-ink leading-relaxed">
          {children}

          <h2>{faqHeading}</h2>
          {faqs.map((faq) => (
            <section key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </section>
          ))}

          <h2>מקורות רשמיים</h2>
          <ul>
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {related.length > 0 && (
          <nav aria-label="להמשך קריאה" className="my-10 border border-ink/15 bg-paper p-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-gold">להמשך קריאה</p>
            <ul className="space-y-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-semibold text-ink underline underline-offset-4 hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <aside className="my-10 border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-ink/80">
          {disclaimer}
        </aside>
        <AuthorBox />
      </article>
    </main>
  );
}
