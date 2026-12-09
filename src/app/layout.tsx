import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO, withBasePath } from "@/data/portfolio";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05070e",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: "Nishant Sharma | Digital Marketing Executive & SEO Specialist",
  description:
    "Explore the portfolio of Nishant Sharma, a Digital Marketing Executive specializing in SEO, Google Ads, Meta Ads, website optimization, and performance marketing.",
  keywords: [
    "Nishant Sharma",
    "Digital Marketing Executive",
    "SEO Specialist",
    "Performance Marketing",
    "Google Ads",
    "Meta Ads",
    "Technical SEO",
    "GA4",
    "Google Search Console",
    "Ghaziabad",
    "Delhi NCR",
  ],
  authors: [{ name: "Nishant Sharma", url: PERSONAL_INFO.linkedin }],
  creator: "Nishant Sharma",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Nishant Sharma | Digital Marketing Executive & SEO Specialist",
    description:
      "Turning Digital Strategies Into Measurable Growth. Explore SEO case studies, Google & Meta Ads campaigns, and performance marketing results.",
    siteName: "Nishant Sharma Portfolio",
    images: [
      {
        url: withBasePath("/images/profile/nishant-sharma.jpg"),
        width: 768,
        height: 1024,
        alt: "Nishant Sharma - Digital Marketing Executive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishant Sharma | Digital Marketing Executive & SEO Specialist",
    description:
      "Digital Marketing Executive specializing in SEO, Google Ads, Meta Ads, website optimization, and performance marketing.",
    images: [withBasePath("/images/profile/nishant-sharma.jpg")],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  jobTitle: "Digital Marketing Executive",
  email: `mailto:${PERSONAL_INFO.email}`,
  telephone: PERSONAL_INFO.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [PERSONAL_INFO.linkedin],
  worksFor: {
    "@type": "Organization",
    name: "Neptune India Limited",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Hansraj College, University of Delhi",
    },
    {
      "@type": "EducationalOrganization",
      name: "Chaudhary Charan Singh University, Meerut",
    },
  ],
  knowsAbout: [
    "Search Engine Optimization",
    "Google Ads",
    "Meta Ads",
    "Google Analytics 4",
    "Google Search Console",
    "WordPress",
    "Performance Marketing",
    "Conversion Rate Optimization",
  ],
};

const themeInitScript = `
  try {
    var t = localStorage.getItem('ns-portfolio-theme');
    if (t === 'cyber' || t === 'solar' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.setAttribute('data-theme', 'cyber');
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="cyber"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#05070e] text-slate-100 antialiased selection:bg-blue-500/30 selection:text-cyan-200">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
