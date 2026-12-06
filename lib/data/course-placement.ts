/**
 * בחירת מקום לבאנר לפי המיקום היחסי (0–1) של כותרות בעמוד.
 * covered: האזור שבו באנר קיים כבר ממלא את התפקיד. window: טווח מותר לבאנר חדש.
 */
const RULES = {
  start: { target: 0.12, covered: [0, 0.25], window: [0, 0.3] },
  middle: { target: 0.5, covered: [0.3, 0.72], window: [0.28, 0.72] },
} as const;

/** מרחק מזערי בין שני באנרים, כחלק מאורך העמוד. */
const MIN_GAP = 0.15;

export function pickHeadingIndex(
  slot: keyof typeof RULES,
  headings: readonly number[],
  existing: readonly number[],
  /** בעמוד קצר אין כותרת בטווח המועדף: בוחרים את הקרובה ביותר ליעד. */
  relaxed = false,
): number | null {
  const rule = RULES[slot];
  if (existing.some((at) => at >= rule.covered[0] && at <= rule.covered[1])) return null;

  let best: number | null = null;
  headings.forEach((at, index) => {
    if (!relaxed && (at < rule.window[0] || at > rule.window[1])) return;
    if (existing.some((other) => Math.abs(other - at) < MIN_GAP)) return;
    if (best === null || Math.abs(at - rule.target) < Math.abs(headings[best] - rule.target)) best = index;
  });
  return best;
}
