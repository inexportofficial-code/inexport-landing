import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Building2, GraduationCap, Handshake, Network, UsersRound } from "lucide-react"

import { ContentSection } from "@/components/content-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({ title: "Partners", description: "Kolaborasi INEXPORT bersama komunitas, institusi pendidikan, mentor, dan pendukung operasional untuk memperkuat kesiapan ekspor.", path: "/partners" })

const partnerTypes = [
  { icon: UsersRound, title: "Komunitas bisnis", description: "Menghubungkan pelaku usaha dengan pembelajaran, aktivitas kesiapan, dan peluang kolaborasi." },
  { icon: GraduationCap, title: "Institusi pendidikan", description: "Mengembangkan program belajar, pendampingan, dan talenta yang relevan dengan perdagangan B2B." },
  { icon: Network, title: "Mentor & praktisi", description: "Membantu pengguna menerjemahkan kebutuhan belajar menjadi perbaikan yang dapat dikerjakan." },
  { icon: Building2, title: "Pendukung operasional", description: "Mendukung pelaksanaan program dan kebutuhan bisnis sesuai ruang lingkup kerja sama yang disepakati." },
]

const partners = [
  { name: "OK OCE", role: "Komunitas bisnis", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", role: "Komunitas bisnis", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", role: "Pendukung operasional", logo: "/logo_tartaruga.png" },
  { name: "Universitas Trisakti", role: "Institusi pendidikan", logo: "/logo_usakti.png" },
]

export default function PartnersPage() {
  return <div className="min-h-screen bg-background"><Header /><main>
    <StructuredData data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
    <PageHero eyebrow="Partnership" title="Kolaborasi yang memperkuat kesiapan dan akses bisnis." description="INEXPORT membuka kerja sama berbasis peran yang jelas—untuk pembelajaran, pendampingan, komunitas, program, dan dukungan operasional." image={{ src: "/images/export/20-showroom-produk-indonesia.webp", alt: "Kolaborasi buyer dan pelaku usaha di showroom produk Indonesia", label: "Build impact through collaboration" }} actions={<Button asChild size="lg" className="gradient-primary rounded-full border-0 text-white"><Link href="/contact">Diskusikan kolaborasi<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>} />
    <ContentSection eyebrow="Model kolaborasi" title="Pilih peran yang paling relevan" description="Ruang lingkup ditetapkan bersama berdasarkan kebutuhan program dan kapasitas masing-masing pihak." className="bg-muted/35"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{partnerTypes.map((item) => { const Icon=item.icon; return <article key={item.title} className="rounded-2xl border bg-card p-6"><Icon className="h-6 w-6 text-[#BC1824]" /><h2 className="mt-4 font-bold">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p></article> })}</div></ContentSection>
    <ContentSection eyebrow="Ekosistem" title="Organisasi yang ditampilkan di INEXPORT" description="Daftar ini menggunakan identitas mitra yang telah tersedia pada company profile sebelumnya."><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{partners.map((partner) => <article key={partner.name} className="flex min-h-48 flex-col items-center justify-center rounded-[1.75rem] border bg-card p-7 text-center shadow-sm"><div className="relative h-20 w-full"><Image src={partner.logo} alt={`Logo ${partner.name}`} fill className="object-contain" sizes="220px" /></div><h2 className="mt-5 font-bold">{partner.name}</h2><p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{partner.role}</p></article>)}</div></ContentSection>
    <ContentSection eyebrow="Mulai kerja sama" title="Dari tujuan bersama menuju ruang lingkup yang terukur" className="bg-muted/35"><div className="grid gap-5 md:grid-cols-3">{[["01","Pahami tujuan","Selaraskan audiens, hasil yang dibutuhkan, dan peran setiap pihak."],["02","Susun ruang lingkup","Tentukan program, PIC, timeline, dan batas tanggung jawab secara tertulis."],["03","Jalankan & evaluasi","Aktifkan program, dokumentasikan progres, dan evaluasi berdasarkan hasil."]].map(([no,title,description]) => <article key={no} className="rounded-2xl border bg-background p-6"><span className="text-sm font-black text-[#BC1824]">{no}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p></article>)}</div><Button asChild variant="outline" className="mt-8 rounded-full"><Link href="/contact"><Handshake className="mr-2 h-4 w-4" />Hubungi tim partnership</Link></Button></ContentSection>
  </main><Footer /></div>
}
