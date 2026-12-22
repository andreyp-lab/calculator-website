'use client';

import { useState, useMemo } from 'react';
import {
  calculateFuelCost,
  FUEL_PRICES_2026,
  FUEL_LABELS,
  type FuelCostInput,
  type FuelType,
} from '@/lib/calculators/vehicles';
import { formatCurrency } from '@/lib/utils/formatters';
import { MACRO_DATA, formatShortDate } from '@/lib/data/macroeconomic-data';
import { ResultCard } from '@/components/calculator/ResultCard';
import { Breakdown } from '@/components/calculator/Breakdown';

const GASOLINE_95_FROM = formatShortDate(MACRO_DATA.fuelPrices.effectiveFrom);

const initialInput: FuelCostInput = {
  monthlyKm: 1500,
  fuelEfficiency: 7,
  fuelType: 'gasoline_95',
  customPrice: FUEL_PRICES_2026.gasoline_95,
  useCustomPrice: false,
};

export function FuelCostCalculator() {
  const [input, setInput] = useState<FuelCostInput>(initialInput);

  const result = useMemo(() => calculateFuelCost(input), [input]);

  function update<K extends keyof FuelCostInput>(field: K, value: FuelCostInput[K]) {
    setInput((prev) => ({ ...prev, [field]: value }));
  }

  function changeFuelType(fuelType: FuelType) {
    setInput((prev) => ({ ...prev, fuelType, customPrice: FUEL_PRICES_2026[fuelType] }));
  }

  const fuelUnit = input.fuelType === 'electric' ? 'קוט"ש' : 'ליטר';

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 bg-paper border border-ink/15 rounded-none p-6">
        <h2 className="text-xl font-bold text-ink mb-6">פרטי הרכב</h2>

        <div className="space-y-5">
          <div>
            <label htmlFor="fuelcostcalculator-5ddf7e" className="block text-sm font-medium text-ink/70 mb-2">
              קילומטראז&apos; חודשי (ק&quot;מ)
            </label>
            <input id="fuelcostcalculator-5ddf7e"
              type="number"
              min={0}
              step={100}
              value={input.monthlyKm}
              onChange={(e) => update('monthlyKm', Number(e.target.value))}
              className="w-full px-3 py-2 border border-ink/15 rounded-none focus:ring-2 focus:ring-gold text-lg"
            />
            <p className="text-xs text-ink/70 mt-1">הזינו את מספר הקילומטרים שאתם נוסעים בפועל.</p>
          </div>

          <div>
            <label htmlFor="fuel-type" className="block text-sm font-medium text-ink/70 mb-2">סוג דלק</label>
            <select
              id="fuel-type"
              value={input.fuelType}
              onChange={(e) => changeFuelType(e.target.value as FuelType)}
              className="w-full px-3 py-2 border border-ink/15 rounded-none focus:ring-2 focus:ring-gold"
            >
              {(Object.keys(FUEL_LABELS) as FuelType[]).map((type) => (
                <option key={type} value={type}>
                  {FUEL_LABELS[type]} ({FUEL_PRICES_2026[type]} ₪/{type === 'electric' ? 'קוט"ש' : 'ל'}{type === 'gasoline_95' ? `, מחיר מרבי מ־${GASOLINE_95_FROM}` : ', הנחת דוגמה'})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="fuel-efficiency" className="block text-sm font-medium text-ink/70 mb-2">
              צריכת דלק ({fuelUnit}/100 ק&quot;מ)
            </label>
            <input
              id="fuel-efficiency"
              type="number"
              min={0}
              max={50}
              step={0.1}
              value={input.fuelEfficiency}
              onChange={(e) => update('fuelEfficiency', Number(e.target.value))}
              className="w-full px-3 py-2 border border-ink/15 rounded-none focus:ring-2 focus:ring-gold"
            />
            <p className="text-xs text-ink/70 mt-1">
              בדקו את נתוני הצריכה של הדגם שלכם ואת הצריכה בנסיעה בפועל.
            </p>
          </div>

          <div className="bg-cream-2 border border-ink/15 rounded-none p-3">
            <label htmlFor="use-custom-fuel-price" className="flex items-center gap-2 cursor-pointer mb-2">
              <input
                id="use-custom-fuel-price"
                type="checkbox"
                checked={input.useCustomPrice}
                onChange={(e) => update('useCustomPrice', e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium">השתמש במחיר בפועל (מומלץ)</span>
            </label>
            {input.useCustomPrice && (
              <input
                aria-label={`מחיר בפועל ל-${fuelUnit}`}
                type="number"
                min={0}
                step={0.01}
                value={input.customPrice}
                onChange={(e) => update('customPrice', Number(e.target.value))}
                className="w-full px-3 py-2 border border-ink/15 rounded-none text-sm"
                placeholder={`מחיר ל-${fuelUnit}`}
              />
            )}
          </div>

          <div className="bg-cream-2 border border-ink/15 rounded-none p-3">
            <p className="text-xs text-ink/70 mb-2 font-medium">מחיר בנזין 95 המרבי מ־{GASOLINE_95_FROM}, ושאר ערכי דוגמה הניתנים לשינוי:</p>
            <div className="grid grid-cols-2 gap-1 text-xs">
              <div>בנזין 95: {FUEL_PRICES_2026.gasoline_95} ₪/ל׳ (מ־{GASOLINE_95_FROM})</div>
              <div>בנזין 98: {FUEL_PRICES_2026.gasoline_98} ₪/ל׳ (דוגמה)</div>
              <div>סולר: {FUEL_PRICES_2026.diesel} ₪/ל׳ (דוגמה)</div>
              <div>חשמל: {FUEL_PRICES_2026.electric} ₪/קוט״ש (דוגמה)</div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <ResultCard
          title="עלות חודשית"
          value={formatCurrency(result.monthlyCost)}
          subtitle={`${result.fuelPerMonth.toFixed(1)} ${fuelUnit} בחודש`}
          variant="primary"
        />

        <ResultCard
          title="עלות שנתית"
          value={formatCurrency(result.yearlyCost)}
          subtitle={`כ-${(result.fuelPerMonth * 12).toFixed(0)} ${fuelUnit} בשנה`}
          variant="warning"
        />

        <ResultCard
          title="עלות לק&quot;מ"
          value={formatCurrency(result.costPerKm) + '/ק"מ'}
          subtitle={`${input.monthlyKm.toLocaleString()} ק"מ בחודש`}
          variant="success"
        />

        <Breakdown
          title="פירוט"
          defaultOpen
          items={[
            { label: 'קילומטראז\' חודשי', value: `${input.monthlyKm.toLocaleString()} ק"מ` },
            { label: 'צריכת דלק', value: `${input.fuelEfficiency} ${fuelUnit}/100ק"מ` },
            {
              label: `מחיר ל-${fuelUnit}`,
              value: `${result.pricePerUnit} ₪`,
            },
            {
              label: `${fuelUnit} בחודש`,
              value: result.fuelPerMonth.toFixed(1),
            },
            { label: 'עלות חודשית', value: formatCurrency(result.monthlyCost), bold: true },
            { label: 'עלות שנתית', value: formatCurrency(result.yearlyCost), bold: true },
            { label: 'עלות 5 שנים', value: formatCurrency(result.yearlyCost * 5) },
          ]}
        />
      </div>
    </div>
  );
}
