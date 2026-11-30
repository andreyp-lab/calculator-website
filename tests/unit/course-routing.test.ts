import { describe, expect, it } from 'vitest';
import {
  getCourseRouting,
  withBannerUtm,
  hasExistingCoursePromotion,
  normalizeCoursePath,
} from '@/lib/data/course-routing';

describe('course routing', () => {
  it('applies explicit business overrides before the self-employed prefix', () => {
    expect(getCourseRouting('/self-employed/business-finance')).toEqual({
      courseId: 'cfo',
      placement: 'self-employed',
    });
    expect(getCourseRouting('/self-employed/tax-advances')).toEqual({
      courseId: 'cpa',
      placement: 'self-employed',
    });
  });

  it('routes the exact section roots without matching lookalike prefixes', () => {
    expect(getCourseRouting('/self-employed')?.courseId).toBe('cpa');
    expect(getCourseRouting('/business')?.courseId).toBe('cfo');
    expect(getCourseRouting('/tools')?.courseId).toBe('cfo');
    expect(getCourseRouting('/self-employedness')?.courseId).toBe('ai');
    expect(getCourseRouting('/businesses')?.courseId).toBe('ai');
    expect(getCourseRouting('/toolbox')?.courseId).toBe('ai');
  });

  it('routes business tools to CFO and the VAT exception to CPA', () => {
    expect(getCourseRouting('/tools/cash-flow')).toEqual({
      courseId: 'cfo',
      placement: 'tool',
    });
    expect(getCourseRouting('/tools/vat-extract')).toEqual({
      courseId: 'cpa',
      placement: 'tool',
    });
  });

  it('routes only explicitly relevant blog, guide, and comparison content', () => {
    expect(getCourseRouting('/blog/cash-flow-forecast-business')?.courseId).toBe('cfo');
    expect(getCourseRouting('/blog/year-end-tax-planning-self-employed')?.courseId).toBe('cpa');
    expect(getCourseRouting('/guides/taxes-complete-guide-2026')?.courseId).toBe('cpa');
    expect(getCourseRouting('/compare/employee-vs-self-employed')?.courseId).toBe('cpa');
    expect(getCourseRouting('/compare/osek-patur-vs-murshe')?.courseId).toBe('cpa');
    expect(getCourseRouting('/compare/esek-zeir-vs-osek-patur')?.courseId).toBe('cpa');
    expect(getCourseRouting('/compare/company-vs-osek-murshe')?.courseId).toBe('cfo');
    expect(getCourseRouting('/blog/company-vs-self-employed-ultimate-guide')?.courseId).toBe(
      'cfo',
    );
  });

  it('does not pitch a course on unrelated employee, salary, housing, or investment content', () => {
    expect(getCourseRouting('/blog/salary-net-2026-complete-guide')?.courseId).toBe('ai');
    expect(getCourseRouting('/guides/employee-rights-complete-guide')?.courseId).toBe('ai');
    expect(getCourseRouting('/compare/rent-vs-buy')?.courseId).toBe('ai');
    expect(getCourseRouting('/investments/compound-interest')?.courseId).toBe('ai');
  });

  it('normalizes full URLs, query strings, hashes, and trailing slashes', () => {
    expect(
      normalizeCoursePath(
        'https://cheshbonai.co.il/blog/business-budget-planning-2026/?utm_source=test#cta',
      ),
    ).toBe('/blog/business-budget-planning-2026');
    expect(getCourseRouting('/tools/vat-extract/?source=footer#course')?.courseId).toBe('cpa');
  });

  it('identifies routes that already contain a course promotion', () => {
    expect(hasExistingCoursePromotion('/self-employed/net')).toBe(true);
    expect(hasExistingCoursePromotion('/business/restaurant')).toBe(true);
    expect(hasExistingCoursePromotion('/tools/break-even')).toBe(true);
    expect(hasExistingCoursePromotion('/tools/break-even/?source=test')).toBe(true);
    expect(hasExistingCoursePromotion('/tools/cash-flow')).toBe(false);
    expect(hasExistingCoursePromotion('/blog/cash-flow-forecast-business')).toBe(false);
  });
});

describe('כיסוי מלא', () => {
  it('כל עמוד ציבורי משויך לקורס', () => {
    for (const path of ['/', '/about', '/salaried/two-jobs', '/calc/bmi', '/privacy']) {
      expect(getCourseRouting(path)).not.toBeNull();
    }
    expect(getCourseRouting('/business-start/open-vat-file')?.courseId).toBe('cpa');
    expect(getCourseRouting('/loans')?.courseId).toBe('cfo');
  });
  it('עמוד הקורסים והווידג׳טים להטמעה נשארים בלי באנר', () => {
    expect(getCourseRouting('/course')).toBeNull();
    expect(getCourseRouting('/embed/vat')).toBeNull();
  });
});

describe('withBannerUtm', () => {
  it('tags the external Claude course link with the banner position', () => {
    const url = new URL(withBannerUtm('https://claudecourse.co.il/course', 'ai-course', 'middle'));
    expect(url.origin + url.pathname).toBe('https://claudecourse.co.il/course');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: 'cheshbonai',
      utm_medium: 'banner',
      utm_campaign: 'ai-course',
      utm_content: 'middle',
    });
  });
});
