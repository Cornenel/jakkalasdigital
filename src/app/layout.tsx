import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CookieProvider } from "@/components/cookies/cookie-provider";
import {
  CookieBanner,
  CookiePreferencesModal,
} from "@/components/cookies/cookie-banner";
import { ConsentBasedScripts } from "@/components/cookies/consent-scripts";
import { siteConfig } from "@/lib/site-config";
import {
  getLocalBusinessSchema,
  getOrganizationSchema,
  getServiceSchema,
  getFaqSchema,
  getBreadcrumbSchema,
} from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "web design South Africa",
    "website design South Africa",
    "SEO for service businesses",
    "website design for service businesses",
    "lead generation South African businesses",
    "SEO South Africa",
    "lead generation",
    "service business websites",
    "Google Business optimisation",
    "digital marketing South Africa",
    "Jakkallas Digital",
    "AI chatbots",
    "business automation",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemas = [
    getLocalBusinessSchema(),
    getOrganizationSchema(),
    getServiceSchema(),
    getFaqSchema(),
    getBreadcrumbSchema([{ name: "Home", url: siteConfig.url }]),
  ];

  return (
    <html lang="en-ZA" className="dark">
      <head>
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-nova-blue focus:text-nova-black focus:rounded-lg focus:font-medium focus:outline-none"
        >
          Skip to main content
        </a>
        <CookieProvider>
          <Header />
          <main id="main-content" className="min-h-screen" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <CookieBanner />
          <CookiePreferencesModal />
          <ConsentBasedScripts />
        </CookieProvider>
      </body>
    </html>
  );
}
