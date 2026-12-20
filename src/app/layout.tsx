import type { Metadata, Viewport } from "next";
import Script from "next/script";
import HeroBackground from "@/components/ui/HeroBackground";
import "./globals.css";

const GA_ID = "G-KPE1BEC56P";

const SITE_URL = "https://layla.wtf";
const TITLE = "Layla — Web push notifications, without the bloat.";
const DESCRIPTION =
  "Drop one line of JS on your site and start sending browser push notifications. No email, no trackers, no cookies. A 16-digit code is your entire account.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Layla",
  },
  description: DESCRIPTION,
  applicationName: "Layla",
  keywords: [
    "web push",
    "push notifications",
    "browser notifications",
    "notification API",
    "service worker",
    "VAPID",
    "no email signup",
    "privacy-first",
    "layla",
  ],
  authors: [{ name: "Layla" }],
  creator: "Layla",
  publisher: "Layla",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon/favicon-32.png",
    apple: "/favicon/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Layla",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/banner.png",
        width: 2556,
        height: 1012,
        alt: "Layla — Web push notifications, without the bloat.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/banner.png",
        alt: "Layla — Web push notifications, without the bloat.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Layla",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      founder: { "@id": `${SITE_URL}/#rishab` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: "Layla",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: "Layla",
      description: DESCRIPTION,
      url: SITE_URL,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: { "@id": `${SITE_URL}/#org` },
      author: { "@id": `${SITE_URL}/#rishab` },
      creator: { "@id": `${SITE_URL}/#rishab` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#rishab`,
      name: "Rishab Gautam",
      givenName: "Rishab",
      familyName: "Gautam",
      alternateName: ["rishabnotfound", "Rishab Delhi"],
      url: "https://www.rishab.cv/",
      mainEntityOfPage: `${SITE_URL}/rishab-gautam`,
      jobTitle: "Founder & Developer",
      birthDate: "2007-01-22",
      worksFor: [
        { "@id": `${SITE_URL}/#org` },
        { "@type": "Organization", name: "Nept Cloud", url: "https://nept.cloud" },
      ],
      nationality: { "@type": "Country", name: "India" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Delhi",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.rishab.cv/",
        "https://nept.cloud/rishab-gautam",
        "https://github.com/rishabnotfound",
        "https://www.linkedin.com/in/rishabnotfound/",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="darkreader-lock" />
      </head>
      <body className="min-h-screen bg-bg text-white">
        <HeroBackground />
        <div className="relative z-10">{children}</div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
