import { withPageSocialMetadata } from '@/lib/config/site-info';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorLayout } from '@/components/calculator/CalculatorLayout';
import { FAQ } from '@/components/calculator/FAQ';
import { HousingAssistanceCalculator } from '@/components/calculators/HousingAssistanceCalculator';
import {
  childrenPoints,
  LOAN_BANDS,
  marriageYearsPoints,
  MIN_POINTS_FOR_LOAN,
  SERVICE_CAP_PCT,
  siblingPoints,
  SINGLE_MAX_POINTS,
} from '@/lib/calculators/housing-assistance';

const PATH = '/real-estate/housing-assistance';
const SOURCES = [
  ['https://www.gov.il/he/pages/old_and_new_family_mortgage', 'משרד הבינוי והשיכון — סיוע במשכנתא למשפחות ותיקות ולזוגות צעירים (עודכן 30.03.2026)'],
  ['https://www.gov.il/he/pages/mortgage_help_individuals', 'משרד הבינוי והשיכון — סיוע במשכנתא ליחידים ותיקים'],
  ['https://www.gov.il/he/pages/mortgage_security_service', 'משרד הבינוי והשיכון — תוספת משכנתא בגין שירות'],
  ['https://www.gov.il/he/pages/handicapped_mortgage', 'משרד הבינוי והשיכון — תוספת ניקוד לזכאים עם נכות'],
  ['https://www.gov.il/he/pages/mortgage_guide', 'משרד הבינוי והשיכון — המדריך לקבלת משכנתא'],
] as const;
const num = (value: number) => value.toLocaleString('he-IL');

export const metadata: Metadata = withPageSocialMetadata({
  title: { absolute: 'מחשבון זכאות למשכנתא של משרד השיכון — ניקוד' },
  description: 'חשבו ניקוד זכאות וסכום הלוואה ממשרד הבינוי והשיכון לזוגות וליחידים: נישואין, ילדים, אחים, שירות צבאי ונכות.',
  alternates: { canonical: PATH },
});

export default function HousingAssistancePage() {
  return (
    <CalculatorLayout
      pageUrl={PATH}
      title="מחשבון זכאות למשכנתא של משרד השיכון"
      description="חשבו את ניקוד הזכאות ואת סכום ההלוואה הממשלתית לוותיקים חסרי דירה."
      breadcrumbs={[{ label: 'דף הבית', href: '/' }, { label: 'משכנתא ונדל״ן', href: '/real-estate' }, { label: 'זכאות משרד השיכון' }]}
      lastUpdated="2026-12-01"
      quickAnswer={<p>משרד הבינוי והשיכון נותן לחסרי דירה הלוואה שסכומה נקבע לפי ניקוד. לזוגות הניקוד מורכב משנות נישואין, ילדים ואחים ואחיות של כל אחד מבני הזוג, וליחידים מגיל ואחים. ההלוואה הבסיסית נעה בין {num(LOAN_BANDS[0].base)} ₪ ל-{num(LOAN_BANDS[LOAN_BANDS.length - 1].base)} ₪, ושירות צבאי או לאומי מוסיף לה. את תעודת הזכאות מוציאים בבנק למשכנתאות.</p>}
      calculator={<HousingAssistanceCalculator />}
      content={<>
        <h2>ניקוד לזוגות</h2>
        <ul>
          <li>שנות נישואין מלאות: בלי שנה מלאה {marriageYearsPoints(0)} נקודות, שנה {marriageYearsPoints(1)}, 5 שנים {marriageYearsPoints(5)}, וכל שנה נוספת {marriageYearsPoints(6) - marriageYearsPoints(5)}.</li>
          <li>ילדים: {[1, 2, 3, 4, 5, 6].map((n) => `${n}: ${num(childrenPoints(n))}`).join(' · ')}, וכל ילד נוסף {childrenPoints(7) - childrenPoints(6)}.</li>
          <li>אחים ואחיות, בנפרד לכל בן זוג: {[1, 2, 3, 4, 5, 6].map((n) => `${n}: ${siblingPoints(n)}`).join(' · ')}, וכל אח נוסף {siblingPoints(7) - siblingPoints(6)}.</li>
        </ul>
        <p>אצל יחידים הניקוד נקבע לפי גיל ומספר אחים, עד {num(SINGLE_MAX_POINTS)} נקודות, למעט כללים מיוחדים לזכאים עם נכות.</p>

        <h2>סכום ההלוואה לפי ניקוד</h2>
        <div className="overflow-x-auto">
          <table>
            <thead><tr><th scope="col">ניקוד</th><th scope="col">משכנתא בסיסית</th><th scope="col">תוספת לכל חודש שירות</th></tr></thead>
            <tbody>
              {LOAN_BANDS.map((band) => (
                <tr key={band.min}>
                  <td>{Number.isFinite(band.max) ? `${num(band.min)}–${num(band.max)}` : `${num(band.min)} ויותר`}</td>
                  <td>{num(band.base)} ₪</td>
                  <td>{num(band.perServiceMonth)} ₪</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>מתחת ל-{MIN_POINTS_FOR_LOAN} נקודות אין משכנתא לפי ניקוד. תוספת השירות מוגבלת ל-{SERVICE_CAP_PCT.couple}% מהמשכנתא הבסיסית לזוגות ול-{SERVICE_CAP_PCT.single}% ליחידים.</p>

        <h2>תנאי ההלוואה ומימוש הזכאות</h2>
        <p>לפי מדריך משרד השיכון, הריבית נמוכה ב-0.5% מהריבית הממוצעת על משכנתאות צמודות מדד שמפרסם בנק ישראל, ולא יותר מ-3%. ההלוואה צמודה למדד, לתקופה של עד 30 שנה. בדירה מקבלן הסיוע ניתן אם לא חלפו 36 חודשים מחתימת החוזה, ובדירה יד שנייה אם לא חלפה שנה, ובשני המקרים לפני שהתמורה שולמה במלואה. הבנק בודק גם הון עצמי, יכולת החזר ובטוחות.</p>

        <h2>מה המחשבון לא כולל?</h2>
        <ul>
          <li>בדיקה אם אתם עומדים בהגדרת ״חסרי דירה״.</li>
          <li>עולים חדשים, שלהם טבלאות ניקוד נפרדות, והורים יחידים.</li>
          <li>תוספת למשרתי מילואים פעילים.</li>
          <li>תוספות ומענקים לפי יישוב, למשל בנגב, בקו העימות ובאזורי עדיפות לאומית. המחשבון מביא בחשבון רק את סף הניקוד באזור עדיפות א׳ לזוגות.</li>
        </ul>
        <p>לאומדן המשכנתא הבנקאית לפי הכנסה והון עצמי עברו ל<Link href="/real-estate/mortgage-eligibility">מחשבון זכאות למשכנתא</Link>.</p>
      </>}
      faq={<FAQ items={[
        { question: 'האם תעודת זכאות היא אישור למשכנתא?', answer: 'לא. הסיוע ניתן בכפוף לבדיקת הבנק את ההון העצמי, יכולת ההחזר והבטוחות לדירה.' },
        { question: 'איפה מוציאים תעודת זכאות?', answer: 'בבנק למשכנתאות. הזכאות והתנאים המחייבים הם אלה שמופיעים בתעודה. את הסיוע אפשר לממש בכל בנק למשכנתאות, לאו דווקא בזה שהנפיק את התעודה.' },
        { question: 'איך נספרים אחים ואחיות?', answer: 'אחים ואחיות שהם אזרחי ישראל ותושבי הארץ. אצל זוגות מחשבים את הניקוד בנפרד לכל אחד מבני הזוג ומחברים.' },
      ]} />}
      sources={<ul>
        {SOURCES.map(([href, label]) => (
          <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
        ))}
      </ul>}
    />
  );
}
