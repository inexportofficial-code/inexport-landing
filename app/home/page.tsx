import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Beranda INEXPORT",
  description: "Halaman ini dialihkan ke beranda utama INEXPORT.",
  path: "/home",
  canonicalUrl: "https://www.inexport.id/",
  noIndex: true,
})

export default function LegacyHomePage() {
  redirect("/")
}
