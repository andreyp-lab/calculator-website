import { describe, expect, it } from 'vitest';
import { pickHeadingIndex } from '@/lib/data/course-placement';

describe('בחירת מקום לבאנר', () => {
  const headings = [0.1, 0.35, 0.52, 0.8];
  it('התחלה: הכותרת הקרובה ל-12%', () => expect(pickHeadingIndex('start', headings, [])).toBe(0));
  it('אמצע: הכותרת הקרובה לחצי', () => expect(pickHeadingIndex('middle', headings, [])).toBe(2));
  it('באנר קיים באזור מונע כפילות', () => {
    expect(pickHeadingIndex('start', headings, [0.08])).toBeNull();
    expect(pickHeadingIndex('middle', headings, [0.45])).toBeNull();
  });
  it('באנר סיום בתחתית אינו חוסם', () => expect(pickHeadingIndex('middle', headings, [0.95])).toBe(2));
  it('בלי כותרת מתאימה לא מוסיפים', () => expect(pickHeadingIndex('middle', [0.05, 0.9], [])).toBeNull());
});
