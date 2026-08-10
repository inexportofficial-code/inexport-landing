import type { Metadata } from "next"
import { Montserrat, Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { ThemeProvider } from "next-themes"

import { HomeEntranceMotion } from "@/components/home-entrance-motion"
import { CampaignPopup } from "@/components/campaign-popup"
import { PageLoader } from "@/components/page-loader"
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/seo"
import { SOCIAL_SAME_AS } from "@/lib/social-links"
import "./globals.css"
import "./site-chrome.css"
import "./shared-platform-widgets.css"
import "./page-loader.css"
import "./home-entrance-motion.css"
import "./campaign-popup.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | INEXPORT",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "platform ekspor Indonesia",
    "platform ekspor untuk UMKM",
    "kesiapan ekspor",
    "supplier Indonesia",
    "buyer luar negeri",
    "B2B sourcing Indonesia",
    "RFQ ekspor",
    "negosiasi ekspor",
    "dokumen ekspor",
    "progres ekspor",
  ],
  category: "business",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "id-ID": `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  icons: {
    icon: [
      {
        url: "/inexport-favicon.png?v=2",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    shortcut: "/inexport-favicon.png?v=2",
    apple: "/inexport-apple-icon.png?v=2",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} – Platform Ekspor Indonesia | ${SITE_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
}

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: [
    `${SITE_NAME} – ${SITE_TAGLINE}`,
    "Platform Ekspor Indonesia",
  ],
  inLanguage: ["id-ID", "en"],
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: `${SITE_NAME} – ${SITE_TAGLINE}`,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/inexportlogo.png`,
  },
  slogan: SITE_TAGLINE,
  description: DEFAULT_DESCRIPTION,
  sameAs: SOCIAL_SAME_AS,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "contact@inexport.id",
      telephone: "+62-851-1055-0616",
      availableLanguage: ["id", "en"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta",
    addressCountry: "ID",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${outfit.variable} ${montserrat.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoader />
          <HomeEntranceMotion />
          {children}
          <CampaignPopup />
          {process.env.NODE_ENV === "production" ? <Analytics /> : null}
        </ThemeProvider>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3ZTBYS0210"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-3ZTBYS0210');`}
        </Script>
      </body>
    </html>
  )
}
