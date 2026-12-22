import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import { FuelCostCalculator } from '@/components/calculators/FuelCostCalculator';
import { FUEL_PRICES_2026 } from '@/lib/calculators/vehicles';
import { MACRO_DATA, formatHebrewMonthYear, formatShortDate } from '@/lib/data/macroeconomic-data';

const FUEL = MACRO_DATA.fuelPrices;
const FUEL_CHANGE_AGOROT = Math.round((FUEL.gasoline95 - FUEL.previousGasoline95) * 100);

export const metadata: Metadata = withPageSocialMetadata({
  title: 'מחשבון דלק — עלות נסיעה וצריכת דלק לק״מ ול־100 ק״מ (2026)',
  description: 'חשבו כמה עולה נסיעה ואיך מחשבים צריכת דלק: הזינו ק״מ, צריכה (ק״מ לליטר) ומחיר ליטר וקבלו עלות לנסיעה, לק״מ, לחודש ולשנה. בנזין, סולר וחשמל.',
  alternates: { canonical: '/vehicles/fuel-cost' },
});

export default function FuelCostPage() {
  return <CalculatorLayout
    pageUrl="/vehicles/fuel-cost"
    title="מחשבון דלק ועלות נסיעה"
    description="אומדן הוצאה לפי נסועה, צריכה ומחיר ליחידת אנרגיה."
    breadcrumbs={[
      { label: 'דף הבית', href: '/' },
      { label: 'רכב ותחבורה', href: '/vehicles' },
      { label: 'עלות נסיעה' },
    ]}
    lastUpdated={FUEL.lastUpdated}
    quickAnswer={<p>עלות חודשית משוערת = קילומטרים בחודש × צריכה ל־100 קילומטרים ÷ 100 × מחיר לליטר או לקוט״ש. המחירים הראשוניים במחשבון הם נקודת פתיחה: {FUEL_PRICES_2026.gasoline_95} ₪ לליטר בנזין 95 בשירות עצמי, לפי המחיר המרבי שנכנס לתוקף ב־{formatShortDate(FUEL.effectiveFrom)}; מחירי בנזין 98, סולר וחשמל הם הנחות דוגמה בלבד. המחיר המרבי מתעדכן בתחילת כל חודש. סמנו ״השתמש במחיר מותאם אישית״ והזינו את המחיר בפועל לפני הסתמכות על התוצאה.</p>}
    calculator={<FuelCostCalculator />}
    content={<>
      <h2>איך משתמשים במחשבון?</h2>
      <p>בדקו את הקילומטרים שנסעתם לאחרונה ואת צריכת הרכב בפועל. צריכת החשמל נמדדת בקוט״ש ל־100 ק״מ וצריכת דלק בליטרים ל־100 ק״מ. בעת השוואת טעינה ביתית או ציבורית, הזינו את המחיר שאתם משלמים בפועל; תנאי טעינה יכולים להוסיף עלויות.</p>
      <p>החישוב הוא אומדן להוצאות אנרגיה בלבד. הוא אינו כולל את מחיר הרכב, ביטוח, רישוי, טיפולים, מימון או ירידת ערך. נתוני צריכה של דגם הרכב עשויים להשתנות בנהיגה בפועל.</p>
      <h2>מחיר בנזין 95 ב{formatHebrewMonthYear(FUEL.effectiveFrom)}</h2>
      <p>המחיר המרבי לליטר בנזין 95 בשירות עצמי, כולל מע״מ, הוא {FUEL.gasoline95} ₪ החל ב־{formatShortDate(FUEL.effectiveFrom)}{FUEL_CHANGE_AGOROT !== 0 && <> — {FUEL_CHANGE_AGOROT < 0 ? 'ירידה' : 'עלייה'} של {Math.abs(FUEL_CHANGE_AGOROT)} אגורות לעומת העדכון הקודם ({FUEL.previousGasoline95} ₪)</>}. מקור: <a href={FUEL.sourceUrl} target="_blank" rel="noopener noreferrer">הודעת משרד האנרגיה והתשתיות</a>. המשרד מפרסם בסוף כל חודש את המחיר לחודש הבא, ולכן בעת התדלוק בדקו את המחיר במועד ובתחנה הרלוונטיים; בשירות מלא ובאילת המחיר שונה.</p>
      <p>להשוואת דרכי רכישה, קראו גם את <Link href="/vehicles/leasing-vs-buying">מדריך ליסינג מול קנייה</Link>.</p>
    </>}
  />;
}
