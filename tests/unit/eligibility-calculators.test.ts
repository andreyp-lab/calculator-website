import { describe, expect, it } from 'vitest';
import { checkGuaranteeLoan, type GuaranteeLoanInput } from '@/lib/calculators/loan-guarantee-eligibility';
import { calculateAffordability, type AffordabilityInput } from '@/lib/calculators/mortgage-affordability';
import {
  calculateHousingAssistance,
  childrenPoints,
  marriageYearsPoints,
  siblingPoints,
  singleAgePoints,
  type HousingInput,
} from '@/lib/calculators/housing-assistance';

const business: GuaranteeLoanInput = {
  businessType: 'general', businessAge: 'over3', legalStatus: 'company', purpose: 'workingCapital',
  annualRevenue: 10_000_000, hasInsolvencyOrEnforcement: false, hasOverdueTaxDebt: false,
  hasRestrictedAccount: false, isExporter: false, isIndustry: false, isInTkuma: false,
};
const check = (patch: Partial<GuaranteeLoanInput>, today = '2026-12-01') =>
  checkGuaranteeLoan({ ...business, ...patch }, today);

describe('state-guaranteed business loan check', () => {
  it('uses the higher of 500K and 8% of revenue, or 12% for exporters', () => {
    expect(check({})).toMatchObject({ eligible: true, route: 'מסלול כללי', maxAmount: 800_000, maxCollateralPct: 15 });
    expect(check({ annualRevenue: 1_000_000 })).toMatchObject({ maxAmount: 500_000 });
    expect(check({ isExporter: true })).toMatchObject({ route: 'מסלול יצואנים', maxAmount: 1_200_000 });
  });

  it('applies the threshold disqualifiers before any route', () => {
    for (const key of ['hasInsolvencyOrEnforcement', 'hasOverdueTaxDebt', 'hasRestrictedAccount'] as const) {
      expect(check({ [key]: true, businessAge: 'new' }).eligible).toBe(false);
    }
    expect(check({ annualRevenue: 100_000_001 }).eligible).toBe(false);
    expect(check({ annualRevenue: 100_000_000 }).eligible).toBe(true);
  });

  it('sends exempt dealers and new businesses to the startup route', () => {
    for (const patch of [{ legalStatus: 'exempt' }, { businessAge: 'new' }, { purpose: 'newBusiness' }] as const) {
      expect(check(patch)).toMatchObject({ route: 'מסלול עסקים בהקמה', maxAmount: 500_000 });
    }
  });

  it('stops mentioning the Tkuma track after it closes', () => {
    const notes = (today: string) => {
      const result = check({ isInTkuma: true }, today);
      return result.eligible ? result.notes.join(' ') : '';
    };
    expect(notes('2027-06-30')).toContain('תקומה');
    expect(notes('2027-07-01')).not.toContain('תקומה');
  });
});

const buyer: AffordabilityInput = {
  buyerType: 'first-home', monthlyNetIncome: 20_000, monthlyFixedDebts: 2_000, equity: 500_000,
  repaymentRatio: 35, annualRate: 5, termYears: 25, propertyPrice: 0,
};

describe('mortgage affordability', () => {
  it('limits the payment to the chosen share of disposable income', () => {
    const result = calculateAffordability(buyer)!;
    expect(result.maxMonthlyPayment).toBeCloseTo(6_300);
    expect(result.limitedBy).toBe('income');
    expect(result.maxLoanPayment).toBeCloseTo(6_300, 0);
    expect(result.maxPrice).toBeCloseTo(buyer.equity + result.loanByIncome, 0);
  });

  it('is limited by equity at each regulatory financing ceiling', () => {
    const rich = { ...buyer, monthlyNetIncome: 200_000 };
    expect(calculateAffordability(rich)!.maxPrice).toBeCloseTo(2_000_000, 0);
    expect(calculateAffordability({ ...rich, buyerType: 'home-replacement' })!.maxPrice).toBeCloseTo(500_000 / 0.3, 0);
    expect(calculateAffordability({ ...rich, buyerType: 'investor' })!.maxPrice).toBeCloseTo(1_000_000, 0);
    expect(calculateAffordability(rich)!.limitedBy).toBe('equity');
  });

  it('reports the equity gap for a specific property', () => {
    const result = calculateAffordability({ ...buyer, monthlyNetIncome: 200_000, propertyPrice: 2_400_000 })!;
    expect(result.property).toMatchObject({ feasible: false, loanNeeded: 1_900_000 });
    expect(result.property!.equityShortfall).toBeCloseTo(100_000, 0);
    expect(calculateAffordability({ ...buyer, propertyPrice: 800_000 })!.property!.feasible).toBe(true);
  });

  it('rejects ratios above the regulatory maximum and terms above 30 years', () => {
    expect(calculateAffordability({ ...buyer, repaymentRatio: 51 })).toBeNull();
    expect(calculateAffordability({ ...buyer, termYears: 31 })).toBeNull();
    expect(calculateAffordability({ ...buyer, monthlyNetIncome: 0 })).toBeNull();
  });
});

const couple: Extract<HousingInput, { kind: 'couple' }> = {
  kind: 'couple', fullMarriageYears: 3, children: 2, siblingsA: 2, siblingsB: 4,
  serviceMonthsA: 0, serviceMonthsB: 0, disability: 'none', priorityAreaA: false,
};
const single: Extract<HousingInput, { kind: 'single' }> = {
  kind: 'single', age: 35, siblings: 2, serviceMonths: 0, disability: 'none',
};

describe('Ministry of Housing assistance points', () => {
  it('matches the published point tables', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 8].map(marriageYearsPoints)).toEqual([30, 250, 300, 350, 400, 450, 500, 600]);
    expect([0, 1, 2, 3, 4, 5, 6, 8].map(childrenPoints)).toEqual([0, 350, 500, 650, 800, 900, 1000, 1200]);
    expect([0, 1, 2, 3, 4, 5, 6, 8].map(siblingPoints)).toEqual([0, 50, 100, 150, 400, 600, 650, 750]);
    expect([25, 30, 31, 32, 40, 45, 46, 47, 48, 60].map(singleAgePoints)).toEqual(
      [30, 30, 250, 300, 700, 950, 1200, 1250, 1300, 1300],
    );
  });

  it('counts each partner’s siblings separately and picks the loan band', () => {
    expect(calculateHousingAssistance(couple)).toMatchObject({ points: 1350, baseLoan: 62_400, totalLoan: 62_400 });
  });

  it('adds military service per month and caps it', () => {
    expect(calculateHousingAssistance({ ...couple, serviceMonthsA: 32, serviceMonthsB: 24 })).toMatchObject({
      serviceAddition: 56 * 624, serviceCapped: false,
    });
    expect(calculateHousingAssistance({ ...single, serviceMonths: 60 })).toMatchObject({
      points: 550, baseLoan: 0, serviceAddition: 0,
    });
    expect(calculateHousingAssistance({ ...single, age: 40, serviceMonths: 60 })).toMatchObject({
      baseLoan: 54_240, serviceAddition: Math.round(54_240 * 0.46), serviceCapped: true,
    });
  });

  it('applies the floors for disability and priority area A', () => {
    expect(calculateHousingAssistance({ ...couple, disability: 'gradeA' })!.points).toBe(1600);
    expect(calculateHousingAssistance({ ...couple, disability: 'both' })!.points).toBe(2200);
    expect(calculateHousingAssistance({ ...couple, priorityAreaA: true })!.points).toBe(1500);
    expect(calculateHousingAssistance({ ...single, disability: 'gradeA' })!.points).toBe(1500);
    expect(calculateHousingAssistance({ ...single, disability: 'gradeB' })!.points).toBe(2000);
    expect(calculateHousingAssistance({ ...single, age: 50, siblings: 6 })!.points).toBe(1690);
  });

  it('handles age limits for singles', () => {
    expect(calculateHousingAssistance({ ...single, age: 20 })!.blocker).toContain('21');
    expect(calculateHousingAssistance({ ...single, age: 25 })!.blocker).not.toBeNull();
    expect(calculateHousingAssistance({ ...single, age: 25, serviceMonths: 32 })!.blocker).toBeNull();
    expect(calculateHousingAssistance({ ...single, age: 17 })).toBeNull();
  });
});
