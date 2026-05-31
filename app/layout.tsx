import type { Metadata } from "next"
import { Be_Vietnam_Pro, Gabarito } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { ThemeProvider } from "next-themes"
import "./globals.css"

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-heading",
  display: "swap",
})

export const metadata: Metadata = {
  title: "INEXPORT - Dari Nusantara untuk Dunia",
  description:
    "INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, menemukan buyer global, membaca peluang pasar, dan mengelola proses ekspor secara digital.",
  keywords: [
    "export",
    "Indonesia",
    "UMKM",
    "global trade",
    "buyer matching",
    "export education",
  ],
  authors: [{ name: "INEXPORT" }],
  icons: {
    icon: "/logo-inexport.jpeg",
    apple: "/logo-inexport.jpeg",
  },
  openGraph: {
    title: "INEXPORT - Dari Nusantara untuk Dunia",
    description: "Ekosistem digital ekspor untuk produk Indonesia ke pasar global",
    type: "website",
    locale: "id_ID",
    url: "https://inexport.id",
    siteName: "INEXPORT",
    images: [
      {
        url: "https://inexport.id/logo-inexport.jpeg",
        width: 1200,
        height: 630,
        alt: "Logo INEXPORT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INEXPORT - Dari Nusantara untuk Dunia",
    description: "Ekosistem digital ekspor untuk produk Indonesia ke pasar global",
    images: ["https://inexport.id/logo-inexport.jpeg"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "INEXPORT",
  url: "https://inexport.id",
  logo: "https://inexport.id/logo-inexport.jpeg",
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
      className={`${beVietnamPro.variable} ${gabarito.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          {process.env.NODE_ENV === "production" && <Analytics />}
        </ThemeProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3ZTBYS0210"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3ZTBYS0210');
          `}
        </Script>
      </body>
    </html>
  )
}
