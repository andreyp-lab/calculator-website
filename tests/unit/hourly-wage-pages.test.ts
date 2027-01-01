import { describe, it, expect } from 'vitest';
import {
  FIRST_HOURLY_PAGE_RATE,
  HOURLY_FULL_TIME_MONTHLY_HOURS,
  HOURLY_PAGE_RATES,
  HOURLY_SCOPES,
  compareWithMinimumWage,
  getHourlyPageData,
  getNearbyRates,
  getScopeRows,
  isHourlyPageRate,
  monthlyGrossForRate,
  nearestSalaryPageAmount,
  overtimeHourValues,
} from '@/lib/data/hourly-wage-pages';
import { CREDIT_POINT_VARIANTS, SALARY_PAGE_AMOUNTS, calcSalary } from '@/lib/data/salary-pages';
import { MINIMUM_WAGE_2026 } from '@/lib/constants/tax-2026';
import { MONTHLY_HOURS_5_DAY_WEEK, OVERTIME_RATES } from '@/lib/calculators/overtime-pay';

describe('HOURLY_PAGE_RATES', () => {
  it('is sorted ascending and unique', () => {
    const sorted = [...HOURLY_PAGE_RATES].sort((a, b) => a - b);
    expect(HOURLY_PAGE_RATES).toEqual(sorted);
    expect(new Set(HOURLY_PAGE_RATES).size).toBe(HOURLY_PAGE_RATES.length);
  });

  it('holds only whole-shekel rates at or above the minimum hourly wage', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      expect(Number.isInteger(rate)).toBe(true);
      expect(rate).toBeGreaterThanOrEqual(MINIMUM_WAGE_2026.hourly182);
    }
  });

  it('starts at the first multiple of 5 above the minimum hourly wage', () => {
    expect(HOURLY_PAGE_RATES[0]).toBe(FIRST_HOURLY_PAGE_RATE);
    expect(FIRST_HOURLY_PAGE_RATE % 5).toBe(0);
    expect(FIRST_HOURLY_PAGE_RATE).toBeGreaterThan(MINIMUM_WAGE_2026.hourly182);
    expect(FIRST_HOURLY_PAGE_RATE - 5).toBeLessThanOrEqual(MINIMUM_WAGE_2026.hourly182);
  });

  it('steps by 5 up to 100 and then lists the higher round rates', () => {
    const stepped = HOURLY_PAGE_RATES.filter((rate) => rate <= 100);
    stepped.forEach((rate, i) => expect(rate).toBe(FIRST_HOURLY_PAGE_RATE + i * 5));
    expect(stepped[stepped.length - 1]).toBe(100);
    expect(HOURLY_PAGE_RATES.filter((rate) => rate > 100)).toEqual([110, 120, 130, 150, 200]);
  });

  it('isHourlyPageRate accepts listed rates only', () => {
    expect(isHourlyPageRate(HOURLY_PAGE_RATES[0])).toBe(true);
    expect(isHourlyPageRate(HOURLY_PAGE_RATES[0] + 1)).toBe(false);
    expect(isHourlyPageRate(0)).toBe(false);
  });

  it('getNearbyRates returns up to two neighbours on each side, without the rate itself', () => {
    const middle = HOURLY_PAGE_RATES[3];
    expect(getNearbyRates(middle)).toEqual([
      HOURLY_PAGE_RATES[1],
      HOURLY_PAGE_RATES[2],
      HOURLY_PAGE_RATES[4],
      HOURLY_PAGE_RATES[5],
    ]);
    expect(getNearbyRates(HOURLY_PAGE_RATES[0])).toEqual([HOURLY_PAGE_RATES[1], HOURLY_PAGE_RATES[2]]);
    expect(getNearbyRates(1)).toEqual([]);
  });
});

describe('monthly gross', () => {
  it('uses the full-time hours the site already defines', () => {
    expect(HOURLY_FULL_TIME_MONTHLY_HOURS).toBe(MONTHLY_HOURS_5_DAY_WEEK);
  });

  it('uses the same hours divisor as the salary-page engine input', () => {
    // calcSalary מחזיר hourlyRate = ברוטו ÷ השעות החודשיות של עמודי /salary.
    for (const rate of HOURLY_PAGE_RATES) {
      expect(calcSalary(monthlyGrossForRate(rate), 2.25, false).hourlyRate).toBeCloseTo(rate, 10);
    }
  });

  it('equals rate × full-time hours for every rate', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const data = getHourlyPageData(rate);
      expect(data.monthlyGross).toBe(rate * HOURLY_FULL_TIME_MONTHLY_HOURS);
      expect(data.fullTimeHours).toBe(HOURLY_FULL_TIME_MONTHLY_HOURS);
      expect(data.annualGross).toBe(data.monthlyGross * 12);
      expect(data.annualGross).toBe(data.salary.noPension.annualGross);
    }
  });
});

describe('part-time scopes', () => {
  it('lists full time first, then smaller shares', () => {
    expect(HOURLY_SCOPES[0].share).toBe(1);
    expect(HOURLY_SCOPES.map((s) => s.share)).toEqual([1, 0.75, 0.5]);
  });

  it('derives hours and gross from the full-time hours', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const rows = getScopeRows(rate);
      expect(rows).toHaveLength(HOURLY_SCOPES.length);
      rows.forEach((row, i) => {
        expect(row.share).toBe(HOURLY_SCOPES[i].share);
        expect(row.hours).toBe(HOURLY_FULL_TIME_MONTHLY_HOURS * HOURLY_SCOPES[i].share);
        expect(row.monthlyGross).toBeCloseTo(rate * row.hours, 10);
      });
      expect(rows[0].monthlyGross).toBe(monthlyGrossForRate(rate));
      expect(rows[2].monthlyGross * 2).toBeCloseTo(rows[0].monthlyGross, 10);
    }
  });
});

describe('net values', () => {
  it('equal what calcSalary returns for the same monthly gross', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const data = getHourlyPageData(rate);
      const gross = rate * HOURLY_FULL_TIME_MONTHLY_HOURS;
      expect(data.salary.amount).toBe(gross);
      expect(data.salary.noPension).toEqual(calcSalary(gross, 2.25, false));
      expect(data.salary.withPension).toEqual(calcSalary(gross, 2.25, true));
      expect(data.salary.variants.map((v) => v.creditPoints)).toEqual([...CREDIT_POINT_VARIANTS]);
      for (const variant of data.salary.variants) {
        expect(variant.noPensionNet).toBe(calcSalary(gross, variant.creditPoints, false).netSalary);
        expect(variant.withPensionNet).toBe(calcSalary(gross, variant.creditPoints, true).netSalary);
      }
    }
  });

  it('net per hour is the monthly net divided by the full-time hours', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const data = getHourlyPageData(rate);
      expect(data.netPerHour.noPension * HOURLY_FULL_TIME_MONTHLY_HOURS).toBeCloseTo(
        data.salary.noPension.netSalary,
        8,
      );
      expect(data.netPerHour.withPension * HOURLY_FULL_TIME_MONTHLY_HOURS).toBeCloseTo(
        data.salary.withPension.netSalary,
        8,
      );
      expect(data.netPerHour.withPension).toBeLessThan(data.netPerHour.noPension);
      expect(data.netPerHour.noPension).toBeLessThan(rate);
    }
  });

  it('net is gross minus the listed deductions', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const { noPension, withPension } = getHourlyPageData(rate).salary;
      expect(noPension.netSalary).toBeCloseTo(
        noPension.grossSalary - noPension.incomeTax - noPension.socialSecurity,
        6,
      );
      expect(withPension.netSalary).toBeCloseTo(
        withPension.grossSalary -
          withPension.incomeTax -
          withPension.socialSecurity -
          withPension.pensionDeduction,
        6,
      );
    }
  });
});

describe('minimum wage comparison', () => {
  it('reads the minimum from MINIMUM_WAGE_2026', () => {
    const cmp = compareWithMinimumWage(HOURLY_PAGE_RATES[0]);
    expect(cmp.hourlyMinimum).toBe(MINIMUM_WAGE_2026.hourly182);
    expect(cmp.monthlyMinimum).toBe(MINIMUM_WAGE_2026.monthly);
    expect(cmp.effectiveFrom).toBe(MINIMUM_WAGE_2026.effectiveFrom);
  });

  it('gives the difference and the ratio for every rate', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const cmp = compareWithMinimumWage(rate);
      expect(cmp.meets).toBe(true);
      expect(cmp.hourlyDifference).toBeCloseTo(rate - MINIMUM_WAGE_2026.hourly182, 2);
      expect(cmp.ratio).toBeCloseTo(rate / MINIMUM_WAGE_2026.hourly182, 10);
      expect(cmp.monthlyDifference).toBeCloseTo(
        rate * HOURLY_FULL_TIME_MONTHLY_HOURS - MINIMUM_WAGE_2026.monthly,
        2,
      );
    }
  });

  it('flags a rate below the minimum', () => {
    const cmp = compareWithMinimumWage(MINIMUM_WAGE_2026.hourly182 - 1);
    expect(cmp.meets).toBe(false);
    expect(cmp.hourlyDifference).toBeCloseTo(-1, 2);
  });
});

describe('overtime hour values', () => {
  it('multiply the rate by the engine rates', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const ot = overtimeHourValues(rate);
      expect(ot.firstTwoHoursRate).toBe(OVERTIME_RATES.firstTwoHours);
      expect(ot.afterTwoHoursRate).toBe(OVERTIME_RATES.afterTwoHours);
      expect(ot.firstTwoHoursPay).toBe(rate * OVERTIME_RATES.firstTwoHours);
      expect(ot.afterTwoHoursPay).toBe(rate * OVERTIME_RATES.afterTwoHours);
    }
  });
});

describe('links to monthly salary pages', () => {
  it('picks an existing /salary amount, the closest one', () => {
    for (const rate of HOURLY_PAGE_RATES) {
      const gross = monthlyGrossForRate(rate);
      const nearest = nearestSalaryPageAmount(gross);
      expect(nearest).not.toBeNull();
      expect(SALARY_PAGE_AMOUNTS).toContain(nearest);
      const bestDistance = Math.min(...SALARY_PAGE_AMOUNTS.map((a) => Math.abs(a - gross)));
      expect(Math.abs((nearest as number) - gross)).toBe(bestDistance);
      expect(getHourlyPageData(rate).nearestSalaryAmount).toBe(nearest);
    }
  });

  it('returns the amount itself when the gross is a listed amount', () => {
    expect(nearestSalaryPageAmount(SALARY_PAGE_AMOUNTS[4])).toBe(SALARY_PAGE_AMOUNTS[4]);
  });
});
