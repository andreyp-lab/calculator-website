/**
 * הנחות ארנונה לפי קבוצה, כפי שהן מופיעות בצווי הערים שכבר אומתו באתר (`ARNONA_CITIES`).
 * אין כאן מספרים חדשים: הטבלאות בעמודי ההנחות נגזרות מהנתונים המאומתים בלבד.
 */
import { ARNONA_CITIES, type ArnonaDiscountDef } from '@/lib/data/arnona-rates';

export interface CityDiscountRow {
  city: string;
  year: number;
  discount: ArnonaDiscountDef;
}

/** הנחות מצווים שבתוקף בלבד, שמזהה ההנחה שלהן מתחיל באחת הקידומות. */
export function cityDiscountsByPrefix(prefixes: readonly string[]): CityDiscountRow[] {
  return ARNONA_CITIES.filter((c) => c.status !== 'pending-approval').flatMap((c) =>
    (c.discounts ?? [])
      .filter((d) => prefixes.some((p) => d.id === p || d.id.startsWith(`${p}-`)))
      .map((discount) => ({ city: c.name, year: c.year, discount })),
  );
}
