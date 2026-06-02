import type { Metadata } from "next"
import HomePage from "./home/page"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  metadataBase: new URL("https://inexport.id"),
  title: "INEXPORT | Bawa Produk Indonesia ke Pasar Global",
  description:
    "INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, memahami peluang pasar, melihat gambaran kurs, dan membangun kesiapan bisnis menuju pasar global.",
  keywords: [
    "INEXPORT",
    "platform ekspor Indonesia",
    "belajar ekspor",
    "ekspor UMKM",
    "ekspor Indonesia",
    "kurs ekspor",
    "buyer internasional",
    "ekspor produk Indonesia",
    "pelatihan ekspor",
    "ekosistem ekspor digital",
  ],
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "INEXPORT | Bawa Produk Indonesia ke Pasar Global",
    description:
      "Mulai perjalanan ekspor dari sini: belajar ekspor, pahami pasar, cek gambaran kurs, dan terhubung dengan ekosistem pendukung.",
    url: "https://inexport.id",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://inexport.id/logo-inexport.jpeg",
        width: 1200,
        height: 630,
        alt: "INEXPORT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INEXPORT | Bawa Produk Indonesia ke Pasar Global",
    description:
      "Platform ekspor digital untuk membantu bisnis Indonesia masuk pasar global.",
    images: ["https://inexport.id/logo-inexport.jpeg"],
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

export default function Page() {
  return <HomePage />
}
