'use client';

import type { ReactNode } from 'react';

const CONTROL = 'mt-1 block w-full border border-ink/25 bg-white px-3 py-2 text-base text-ink';

export function NumberField({ label, value, onChange, hint, min = 0, step = 1 }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: ReactNode;
  min?: number;
  step?: number;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <input
        className={CONTROL}
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint && <span className="mt-1 block text-xs font-normal text-ink/70">{hint}</span>}
    </label>
  );
}

export function SelectField<T extends string>({ label, value, onChange, options, hint }: {
  label: string;
  value: T | '';
  onChange: (value: T) => void;
  options: readonly (readonly [T, string])[];
  hint?: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <select className={CONTROL} value={value} onChange={(event) => onChange(event.target.value as T)}>
        {value === '' && <option value="">בחרו…</option>}
        {options.map(([key, text]) => (
          <option key={key} value={key}>{text}</option>
        ))}
      </select>
      {hint && <span className="mt-1 block text-xs font-normal text-ink/70">{hint}</span>}
    </label>
  );
}

export function CheckField({ label, checked, onChange }: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-3 text-sm text-ink">
      <input
        type="checkbox"
        className="mt-1 h-4 w-4 shrink-0 accent-gold"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export function ResultRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2">
      <dt className="text-sm text-ink/70">{label}</dt>
      <dd className="text-left font-bold text-ink">{value}</dd>
    </div>
  );
}

/** שדה ריק אינו אפס: הוא מבטל את החישוב עד שמזינים ערך. */
export function toNumber(value: string): number {
  return value.trim() === '' ? Number.NaN : Number(value);
}
