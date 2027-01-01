import { describe, it, expect } from 'vitest';
import { calculateElectricityBill, calculateWaterBill, waterQuotaM3 } from '@/lib/calculators/utility-bills';
import { ELECTRICITY_HOUSEHOLD_2026, WATER_HOUSEHOLD_2026 } from '@/lib/constants/utilities-2026';

describe('constants match the official sources (electricity read on 2026-12-31 and 2027-01-01, water on 2026-11-20)', () => {
  it('electricity from 1.1.2027: 54.78 agorot ex VAT = 64.64 with 18% VAT', () => {
    expect(ELECTRICITY_HOUSEHOLD_2026.agorotPerKwh).toBe(54.78);
    expect(Math.round(ELECTRICITY_HOUSEHOLD_2026.agorotPerKwh * 1.18 * 100) / 100).toBe(64.64);
    // לוח 5.4: ₪ לחודש (לא לחשבון דו־חודשי)
    expect(ELECTRICITY_HOUSEHOLD_2026.fixedPerMonthSinglePhase).toBe(9.98 + 16.22);
    expect(ELECTRICITY_HOUSEHOLD_2026.fixedPerMonthThreePhase).toBe(11.57 + 16.15);
    expect(ELECTRICITY_HOUSEHOLD_2026.capacityPerKvaYear).toBe(7.27);
  });
  it('water: 7.21/13.24 ex VAT = 8.51/15.62 with VAT (as printed in the book)', () => {
    expect(Math.round(WATER_HOUSEHOLD_2026.quotaPricePerM3 * 1.18 * 100) / 100).toBe(8.51);
    expect(Math.round(WATER_HOUSEHOLD_2026.aboveQuotaPricePerM3 * 1.18 * 100) / 100).toBe(15.62);
  });
});

describe('calculateElectricityBill', () => {
  it('600 kWh, two months, single phase, no capacity: energy + fixed + VAT', () => {
    const r = calculateElectricityBill({ kwh: 600, billingMonths: 2, phase: 'single' })!;
    expect(r.energy).toBe(328.68); // 600 × 0.5478
    expect(r.fixed).toBe(52.4); // 26.20 ₪ לחודש × 2
    expect(r.beforeVat).toBe(381.08);
    expect(r.vat).toBe(68.59);
    expect(r.total).toBe(449.67);
    expect(r.effectivePerKwh).toBe(0.75);
  });

  it('three phase fixed charge', () => {
    const r = calculateElectricityBill({ kwh: 0, billingMonths: 2, phase: 'three' })!;
    // תואם לנספח 2 של רשות החשמל: 27.7 ₪ לחודש לצרכן ביתי 3×25
    expect(r.fixed).toBe(55.44); // 27.72 ₪ לחודש × 2
    expect(r.effectivePerKwh).toBe(0);
  });

  it('monthly billing charges one monthly fixed charge', () => {
    const r = calculateElectricityBill({ kwh: 300, billingMonths: 1, phase: 'single' })!;
    expect(r.fixed).toBe(26.2);
  });

  it('capacity charge scales with kVA and period', () => {
    const r = calculateElectricityBill({ kwh: 0, billingMonths: 2, phase: 'single', kva: 12 })!;
    expect(r.capacity).toBe(14.54); // 12 × 7.27 × 2 / 12
  });

  it('welfare discount is 50% on up to 400 kWh per month', () => {
    const r = calculateElectricityBill({ kwh: 1000, billingMonths: 2, phase: 'single', welfareDiscount: true })!;
    // 800 kWh מזכים: 800 × 0.5478 × 50% = 219.12
    expect(r.welfareDiscount).toBe(219.12);
    expect(r.energy).toBe(328.68); // 547.80 − 219.12
    const small = calculateElectricityBill({ kwh: 300, billingMonths: 2, phase: 'single', welfareDiscount: true })!;
    expect(small.welfareDiscount).toBe(82.17); // 300 × 0.5478 × 50%
  });

  it('rejects invalid input', () => {
    expect(calculateElectricityBill({ kwh: -1, billingMonths: 2, phase: 'single' })).toBeNull();
    expect(calculateElectricityBill({ kwh: 100, billingMonths: 3 as 1, phase: 'single' })).toBeNull();
    expect(calculateElectricityBill({ kwh: 100, billingMonths: 2, phase: 'single', kva: -1 })).toBeNull();
    expect(calculateElectricityBill({ kwh: NaN, billingMonths: 2, phase: 'single' })).toBeNull();
  });
});

describe('calculateWaterBill', () => {
  it('quota is 3.5 m3 per person per month, at least 7 m3 per month', () => {
    expect(waterQuotaM3(1, 1)).toBe(7);
    expect(waterQuotaM3(2, 1)).toBe(7);
    expect(waterQuotaM3(4, 1)).toBe(14);
    expect(waterQuotaM3(4, 2)).toBe(28);
  });

  it('within quota: all at the quota rate', () => {
    // 4 נפשות, חודשיים, 25 מ"ק (מכסה 28): 25 × 7.21 = 180.25; מע"מ 32.45
    const r = calculateWaterBill({ m3: 25, persons: 4, billingMonths: 2 })!;
    expect(r.aboveQuotaM3).toBe(0);
    expect(r.atQuotaCost).toBe(180.25);
    expect(r.vat).toBe(32.45);
    expect(r.total).toBe(212.7);
  });

  it('above quota: excess at the higher rate', () => {
    // 4 נפשות, חודשיים, 35 מ"ק: 28 × 7.21 + 7 × 13.24 = 201.88 + 92.68 = 294.56
    const r = calculateWaterBill({ m3: 35, persons: 4, billingMonths: 2 })!;
    expect(r.atQuotaM3).toBe(28);
    expect(r.aboveQuotaM3).toBe(7);
    expect(r.beforeVat).toBe(294.56);
    expect(r.total).toBe(347.58);
  });

  it('zero consumption → zero bill', () => {
    const r = calculateWaterBill({ m3: 0, persons: 3, billingMonths: 2 })!;
    expect(r.total).toBe(0);
    expect(r.effectivePerM3).toBe(0);
  });

  it('rejects invalid input', () => {
    expect(calculateWaterBill({ m3: -1, persons: 2, billingMonths: 2 })).toBeNull();
    expect(calculateWaterBill({ m3: 10, persons: 0, billingMonths: 2 })).toBeNull();
    expect(calculateWaterBill({ m3: 10, persons: 2.5, billingMonths: 2 })).toBeNull();
    expect(calculateWaterBill({ m3: 10, persons: 2, billingMonths: 3 as 1 })).toBeNull();
  });
});
