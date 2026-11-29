import { CourseCTA } from '@/components/marketing/CourseCTA';
import { CourseAutoPlacement } from '@/components/marketing/CourseAutoPlacement';
import type { Metadata, Viewport } from "next";
import { Heebo, JetBrains_Mono, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";
import { Ticker } from "@/components/layout/Ticker";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccessibilityProvider } from "@/components/accessibility/AccessibilityProvider";
import { AccessibilityWidget } from "@/components/accessibility/AccessibilityWidget";
import { SkipToContent } from "@/components/accessibility/SkipToContent";
import { SEARCH_CONSOLE } from "@/lib/config/search-console";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-LQGTH0XT3M";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
});

// גופן ה-mono משמש רק לכותרות-גג קטנות (eyebrows), לא לתוכן ה-LCP.
// בלי preload הוא לא מתחרה על רוחב הפס עם ה-CSS והגופנים של הכותרת והטקסט
// בטעינה הראשונה; display: swap (ברירת המחדל) מציג בינתיים גופן מערכת.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

// כותרות serif בסגנון FinSchool האדיטוריאלי
const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-frank-ruhl",
  subsets: ["hebrew", "latin"],
});

// Canonical domain is the apex (matches GSC property, sitemap.ts, robots.txt, site-info.ts).
// Vercel must be configured so apex serves direct (no redirect) and www→apex redirects to it.
const SITE_URL = "https://cheshbonai.co.il";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102219",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "חשבונאי - מחשבונים ומדריכים פיננסיים בעברית",
    template: "%s | חשבונאי",
  },
  description:
    "מחשבונים ומדריכים פיננסיים בעברית: שכר ומסים, זכויות עובדים, משכנתא, השקעות וניהול כספים לעצמאים. מידע וכלים לשימוש בחינם.",
  keywords: [
    "מחשבון מס הכנסה",
    "מחשבון משכנתא",
    "החזר מס",
    "פיצויי פיטורין",
    "ביטוח לאומי לעצמאי",
    'מע"מ',
    "מס שבח",
    "מס רכישה",
    "ריבית דריבית",
    "FIRE ישראל",
    "תכנון פרישה",
    "אופטימייזר משכנתא",
    "מדרגות מס 2026",
  ],
  authors: [{ name: "חשבונאי" }],
  creator: "חשבונאי",
  publisher: "חשבונאי",
  // NOTE: alternates.canonical is intentionally NOT set here. In Next.js App Router,
  // any canonical declared at the root layout cascades to every child page that doesn't
  // explicitly override it — which causes Google to see "I'm the homepage" on every
  // sub-page and deindex all of them. Each page.tsx must declare its own canonical.
  // The site has one language. Do not inherit homepage hreflang URLs on
  // unrelated articles: language alternates must refer to equivalent pages.
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: SITE_URL,
    title: "חשבונאי - מחשבונים ומדריכים פיננסיים בעברית",
    description:
      "מחשבונים ומדריכים פיננסיים בעברית: שכר ומסים, זכויות עובדים, משכנתא, השקעות וניהול כספים לעצמאים.",
    siteName: "חשבונאי",
    // NOTE: images is intentionally NOT set here.
    // app/opengraph-image.tsx auto-generates the OG image and cascades to all child routes
    // that don't have their own opengraph-image file.
    // Explicitly setting images: ['/og-default.png'] would override the auto-generated image
    // with a file that doesn't exist, breaking social sharing for every page.
  },
  twitter: {
    card: "summary_large_image",
    title: "חשבונאי - מחשבונים ומדריכים פיננסיים בעברית",
    description: "כלים ומדריכים לשכר, מסים, משכנתא, השקעות, זכויות עובדים וניהול כספים לעצמאים",
    // NOTE: images is intentionally NOT set here — auto-cascades from app/opengraph-image.tsx
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // ימולא לאחר רישום ב-Google Search Console + Bing Webmaster Tools
    // ראה: lib/config/search-console.ts
    google: SEARCH_CONSOLE.google || undefined,
    other: SEARCH_CONSOLE.bing
      ? { "msvalidate.01": SEARCH_CONSOLE.bing }
      : undefined,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "חשבונאי",
  url: SITE_URL,
  description: "מחשבונים ומדריכים פיננסיים בעברית, עם מקורות ושנות מס מפורטות בכל כלי",
  inLanguage: "he-IL",
  areaServed: "IL",
  knowsAbout: [
    "מס הכנסה",
    "משכנתאות",
    "השקעות",
    "ביטוח לאומי",
    "פיצויי פיטורין",
    "תכנון פרישה",
  ],
  founder: {
    "@type": "Person",
    name: "אנדרי פלטונוב",
    jobTitle: "רואה חשבון מוסמך וסמנכ״ל כספים",
    url: `${SITE_URL}/about`,
    sameAs: ["https://www.linkedin.com/in/andreypl/", "https://profitmargin.co.il/%D7%90%D7%95%D7%93%D7%95%D7%AA/"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "חשבונאי",
  url: SITE_URL,
  description: "מחשבונים פיננסיים מקצועיים בעברית, מעודכנים 2026",
  inLanguage: "he-IL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${heebo.variable} ${jetbrainsMono.variable} ${frankRuhl.variable} h-full antialiased`}
    >
      <head>
        {/* GA4 יושב על שני מארחים שונים (טעינת הסקריפט מול שליחת ה-hits).
            בלי preconnect ה-handshake ל-google-analytics.com עולה ~300ms
            על הנתיב הקריטי במובייל. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* lazyOnload ולא afterInteractive: gtag.js הוא 167KB — המשאב הכבד באתר,
            22% ממשקל העמוד. ב-afterInteractive הוא מתחרה על ה-paint הראשון
            ודוחף את ה-LCP במובייל ל-6.2 שניות. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <AccessibilityProvider>
          <SkipToContent />
          <Ticker />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
            {/* באנר סיום לכל עמוד; מוסתר כשלעמוד יש באנר סיום משלו (globals.css). */}
            <div className="mx-auto w-full max-w-4xl px-4">
              <CourseCTA siteWide />
            </div>
          </main>
          <CourseAutoPlacement />
          <Footer />
          <AccessibilityWidget />
        </AccessibilityProvider>
        <Analytics />
      </body>
    </html>
  );
}
