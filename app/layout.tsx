import type { Metadata } from "next"
import { Montserrat, Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { ThemeProvider } from "next-themes"

import { HomeEntranceMotion } from "@/components/home-entrance-motion"
import { PageLoader } from "@/components/page-loader"
import { SITE_NAME, SITE_URL } from "@/lib/seo"
import "./globals.css"
import "./site-chrome.css"
import "./shared-platform-widgets.css"
import "./page-loader.css"
import "./home-entrance-motion.css"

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
    default: "INEXPORT — Dari Nusantara untuk Dunia",
    template: "%s | INEXPORT",
  },
  description:
    "Platform export enablement yang menghubungkan readiness, sourcing B2B, negosiasi, dokumen, dan progres ekspor.",
  applicationName: SITE_NAME,
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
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
    siteName: SITE_NAME,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "INEXPORT — Dari Nusantara untuk Dunia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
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
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoader />
          <HomeEntranceMotion />
          {children}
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