import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Gabarito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const gabarito = Gabarito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'INEXPORT - Dari Nusantara untuk Dunia',
  description: 'INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, menemukan buyer global, membaca peluang pasar, dan mengelola proses ekspor secara digital.',
  keywords: ['export', 'Indonesia', 'UMKM', 'global trade', 'buyer matching', 'export education'],
  authors: [{ name: 'INEXPORT' }],
  openGraph: {
    title: 'INEXPORT - Dari Nusantara untuk Dunia',
    description: 'Ekosistem digital ekspor untuk produk Indonesia ke pasar global',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${beVietnamPro.variable} ${gabarito.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
