import { describe, expect, it } from 'vitest';
import {
  MACRO_DATA,
  daysUntil,
  daysUntilNextDecision,
  formatHebrewDate,
  formatHebrewMonthYear,
  formatShortDate,
  getNextScheduledDecision,
  remainingDaysLabel,
  todayInIsrael,
  upcomingDayLabel,
} from '@/lib/data/macroeconomic-data';
import { WORK_GRANT_2025, WORK_GRANT_CLAIM_DEADLINES } from '@/lib/constants/benefits-2026';

describe('macro data dates', () => {
  it('formats dates for display', () => {
    expect(formatShortDate('2026-12-01')).toBe('1.12.2026');
    expect(formatHebrewDate('2027-01-04')).toBe('4 בינואר 2027');
    expect(formatHebrewMonthYear('2026-12-01')).toBe('דצמבר 2026');
  });

  it('uses the Israel calendar day, not UTC', () => {
    // 22:30 UTC on 31.12 is already 1.1 in Israel (UTC+2 in winter)
    expect(todayInIsrael(new Date('2026-12-31T22:30:00Z'))).toBe('2027-01-01');
    expect(todayInIsrael(new Date('2026-12-31T21:30:00Z'))).toBe('2026-12-31');
  });

  it('counts days until a date and goes negative once it has passed', () => {
    expect(daysUntil('2026-12-31', new Date('2026-12-22T10:00:00Z'))).toBe(9);
    expect(daysUntil('2026-12-31', new Date('2026-12-31T10:00:00Z'))).toBe(0);
    expect(daysUntil('2026-12-31', new Date('2027-01-01T10:00:00Z'))).toBe(-1);
  });

  it('never returns a rate decision that has already passed', () => {
    expect(getNextScheduledDecision(new Date('2026-12-22T10:00:00Z'))).toBe('2027-01-04');
    expect(daysUntilNextDecision(new Date('2026-12-22T10:00:00Z'))).toBe(13);
    // on the announcement day itself the date is still shown
    expect(getNextScheduledDecision(new Date('2027-01-04T10:00:00Z'))).toBe('2027-01-04');
    expect(getNextScheduledDecision(new Date('2027-01-05T10:00:00Z'))).toBe('2027-02-22');
    // past the end of the published calendar there is no next date
    expect(getNextScheduledDecision(new Date('2028-06-01T10:00:00Z'))).toBeNull();
    expect(daysUntilNextDecision(new Date('2028-06-01T10:00:00Z'))).toBeNull();
  });

  it('labels remaining days with correct Hebrew number forms', () => {
    expect(remainingDaysLabel(0)).toBe('היום המועד האחרון');
    expect(remainingDaysLabel(1)).toBe('נותר יום אחד');
    expect(remainingDaysLabel(2)).toBe('נותרו יומיים');
    expect(remainingDaysLabel(9)).toBe('נותרו 9 ימים');
    expect(upcomingDayLabel(-1)).toBe('');
    expect(upcomingDayLabel(0)).toBe('היום');
    expect(upcomingDayLabel(1)).toBe('מחר');
    expect(upcomingDayLabel(2)).toBe('בעוד יומיים');
    expect(upcomingDayLabel(13)).toBe('בעוד 13 ימים');
  });

  it('keeps the decision calendar sorted so the first future entry is the next one', () => {
    const dates = [...MACRO_DATA.primeRate.scheduledDecisions];
    expect(dates).toEqual([...dates].sort());
  });

  it('prime rate equals the Bank of Israel rate plus the fixed spread', () => {
    const { value, boiBaseRate, bankSpread } = MACRO_DATA.primeRate;
    expect(value).toBeCloseTo(boiBaseRate + bankSpread, 10);
  });

  it('work-grant deadlines match the engine constant for tax year 2025', () => {
    expect(WORK_GRANT_CLAIM_DEADLINES.map((d) => d.deadline)).toEqual(['2026-12-31', WORK_GRANT_2025.claimDeadline]);
  });
});
