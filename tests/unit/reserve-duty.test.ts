import { describe, it, expect } from 'vitest';
import {
  RESERVE_DUTY_2026,
  reserveDailyCompensation,
  reservePaidDays,
  reserveSupplementDays,
} from '@/lib/constants/reserve-duty-2026';

describe('reserve-duty constants (Bituach Leumi, from 1.1.2026)', () => {
  it('minimum and maximum as published', () => {
    expect(RESERVE_DUTY_2026.minPerDay).toBe(328.76);
    expect(RESERVE_DUTY_2026.maxPerDay).toBe(1730.33);
    expect(RESERVE_DUTY_2026.minPerMonth).toBe(9863);
    expect(RESERVE_DUTY_2026.maxPerMonth).toBe(51910);
    // המקסימום ליום הוא המקסימום לחודש חלקי 30
    expect(Math.round((RESERVE_DUTY_2026.maxPerMonth / 30) * 100) / 100).toBe(RESERVE_DUTY_2026.maxPerDay);
  });
});

describe('40% supplement by remainder of service days divided by 7', () => {
  it('follows the published rule for each remainder', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map((r) => reserveSupplementDays(7 + r))).toEqual([0, 0.4, 0.8, 1.2, 1.6, 2, 1]);
  });
  it('matches the rows of the published table', () => {
    // שורות מהטבלה של הביטוח הלאומי (ימי שירות → ימים לחישוב). שורת 120 הושמטה: היא סותרת את הכלל שבאותו עמוד.
    const rows: [number, number][] = [
      [7, 7], [20, 21], [21, 21], [22, 22.4], [28, 28], [29, 29.4], [33, 35], [42, 42], [44, 44.8], [56, 56],
      [60, 61.6], [65, 65.8], [70, 70], [75, 77], [80, 81.2], [90, 91], [100, 100.8], [140, 140], [160, 161],
    ];
    for (const [days, paid] of rows) expect(reservePaidDays(days), `days ${days}`).toBe(paid);
  });
  it('rejects non-integer or negative input', () => {
    expect(reserveSupplementDays(-1)).toBe(0);
    expect(reserveSupplementDays(2.5)).toBe(0);
  });
});

describe('daily compensation = gross of three months / 90, within the limits', () => {
  it('plain case', () => {
    expect(reserveDailyCompensation(36_000)).toBe(400);
  });
  it('clamps to the minimum and the maximum', () => {
    expect(reserveDailyCompensation(9_000)).toBe(RESERVE_DUTY_2026.minPerDay);
    expect(reserveDailyCompensation(300_000)).toBe(RESERVE_DUTY_2026.maxPerDay);
  });
});
