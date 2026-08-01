import type { Metadata } from "next"
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { ContentSection } from "@/components/content-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({ title: "Contact", description: "Hubungi INEXPORT untuk konsultasi ekspor, kemitraan, media, atau bantuan penggunaan platform.", path: "/contact" })

const contactItems = [
  { icon: Mail, label: "Email", value: "inexport.official@gmail.com", href: "mailto:inexport.official@gmail.com" },
  { icon: Phone, label: "WhatsApp", value: "+62 813-8763-6261", href: "https://wa.me/6281387636261" },
  { icon: MapPin, label: "Lokasi", value: "Jakarta, Indonesia" },
]

export default function ContactPage() {
  return <div className="min-h-screen bg-background"><Header /><main>
    <StructuredData data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    <PageHero eyebrow="Contact INEXPORT" title="Sampaikan kebutuhan Anda kepada tim yang tepat." description="Pilih jenis inquiry dan ceritakan konteksnya. Form akan menyiapkan email lengkap agar dapat Anda review sebelum dikirim." image={{ src: "/images/export/18-kesepakatan-buyer-supplier.webp", alt: "Pertemuan dan kesepakatan buyer dengan supplier Indonesia", label: "Let’s move the right opportunity forward" }} />
    <ContentSection eyebrow="Hubungi kami" title="Konsultasi, partnership, media, dan platform support" className="bg-muted/35"><div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]"><ContactForm /><aside className="space-y-4">{contactItems.map((item) => { const Icon=item.icon; const card=<><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]"><Icon className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p><p className="mt-1 font-semibold">{item.value}</p></div></>; return item.href ? <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-[#BC1824]/40">{card}</a> : <div key={item.label} className="flex items-center gap-4 rounded-2xl border bg-card p-5">{card}</div> })}<div className="rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] p-6 text-white"><MessageCircle className="h-6 w-6" /><h2 className="mt-4 text-xl font-bold">Sudah punya akun?</h2><p className="mt-2 text-sm leading-6 text-white/80">Untuk bantuan yang terkait akun atau aktivitas platform, masuk ke aplikasi agar tim dapat memahami konteksnya.</p><a href="https://app.inexport.id" target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-[#BC1824]">Buka platform</a></div></aside></div></ContentSection>
  </main><Footer /></div>
}
