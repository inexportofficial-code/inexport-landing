import Link from "next/link"
import { ArrowRight, BookOpen, CheckCircle2, Handshake, Layers3, ShieldCheck, Sparkles } from "lucide-react"

import { Breadcrumbs } from "@/components/breadcrumbs"
import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Tentang INEXPORT | Dari Nusantara untuk Dunia",
  description: "Kenali INEXPORT dan misi membangun jalur ekspor yang lebih jelas melalui kesiapan bisnis, sourcing, edukasi, matchmaking, dan koordinasi deal.",
  path: "/about-us",
})

const jsonLd = [
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Tentang INEXPORT", path: "/about-us" }]),
  { "@context": "https://schema.org", "@type": "AboutPage", name: "Tentang INEXPORT", url: `${SITE_URL}/about-us`, headline: "Membangun Jalur Ekspor yang Lebih Jelas untuk Bisnis Indonesia" },
]

const builds = [
  { icon: ShieldCheck, title: "Export Readiness Workspace", text: "Membantu bisnis melihat kesiapan profil, dokumen, produk, dan pembelajaran." },
  { icon: Layers3, title: "Sourcing & Matchmaking Workspace", text: "Menyusun product discovery, kebutuhan buyer, RFQ, dan rekomendasi supplier." },
  { icon: Handshake, title: "Deal & Export Workspace", text: "Menghubungkan inquiry, negosiasi, dokumen, dan milestone transaksi." },
  { icon: BookOpen, title: "Academy & Mentoring Support", text: "Mendorong tindakan praktis melalui course, assessment, resource, dan konsultasi." },
  { icon: CheckCircle2, title: "Admin Quality Control", text: "Menjaga kualitas melalui review user, produk, kebutuhan, billing, dan moderasi." },
]

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <Header />
      <main>
        <Breadcrumbs items={[{ label: "About Us" }]} />
        <PageHero eyebrow="Dari Nusantara untuk Dunia" title="Membangun Jalur Ekspor yang Lebih Jelas untuk Bisnis Indonesia" description="INEXPORT lahir dari kebutuhan untuk menyederhanakan perjalanan ekspor yang tersebar, kompleks, dan sulit dipahami. Kami membangun platform yang menyatukan kesiapan bisnis, sourcing, matchmaking, edukasi, dan koordinasi deal dalam satu perjalanan." actions={<Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-7 text-white" asChild><Link href="/platform">Lihat yang Kami Bangun <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>} />

        <ContentSection eyebrow="Why INEXPORT" title="Potensi produk Indonesia membutuhkan jalur yang lebih terstruktur" description="Bisnis dapat memiliki produk yang kuat, tetapi tetap kesulitan ketika informasi, dokumen, buyer, dan koordinasi transaksi berada di tempat yang berbeda." className="bg-muted/25">
          <div className="grid gap-5 lg:grid-cols-3">
            {["Informasi ekspor sering tersebar dan terlalu teknis untuk diterapkan langsung.", "Supplier dan buyer membutuhkan konteks yang jelas sebelum memulai komunikasi.", "Deal membutuhkan koordinasi dokumen dan progres, bukan hanya pertemuan awal."].map((item, index) => <div key={item} className="rounded-[1.7rem] border bg-card p-6 shadow-sm"><span className="text-sm font-black text-[#BC1824] dark:text-[#ff646d]">0{index + 1}</span><p className="mt-5 text-lg font-bold leading-7">{item}</p></div>)}
          </div>
        </ContentSection>

        <ContentSection eyebrow="Peran INEXPORT" title="Bukan sekadar tempat mencari informasi ekspor" description="Platform membantu user mengetahui tindakan berikutnya, melengkapi kesiapan bisnis, menemukan pihak yang relevan, dan mengelola progres transaksi secara lebih terstruktur.">
          <div className="rounded-[2rem] bg-[#101012] p-7 text-white shadow-2xl sm:p-10">
            <Sparkles className="h-9 w-9 text-[#FFA628]" />
            <p className="mt-6 max-w-4xl text-2xl font-bold leading-relaxed sm:text-3xl">Siapkan bisnis, temukan peluang, dan kelola proses ekspor dalam satu platform.</p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-white/45">Prepare. Connect. Deal. Export.</p>
          </div>
        </ContentSection>

        <ContentSection eyebrow="What We Build" title="Workspace dan quality control yang saling terhubung" description="Kami membangun sistem yang memberi konteks dari tahap persiapan sampai progres transaksi." className="bg-muted/25">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {builds.map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-[1.6rem] border bg-card p-5 shadow-sm"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824] dark:text-[#ff646d]"><Icon className="h-5 w-5" /></span><h3 className="mt-5 font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p></div> })}
          </div>
        </ContentSection>

        <ContentSection eyebrow="Brand Promise" title="Dari Nusantara untuk Dunia" description="Tagline ini adalah komitmen untuk membantu bisnis Indonesia menavigasi perjalanan ekspor dengan lebih jelas, tanpa menjanjikan hasil yang tidak dapat dijamin.">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[2rem] border bg-card p-7 shadow-sm"><h3 className="text-2xl font-bold">Yang kami lakukan</h3><ul className="mt-5 space-y-3">{["Membantu user memahami langkah berikutnya", "Menghubungkan readiness, sourcing, dan deal progress", "Menerapkan review dan kontrol akses pada titik penting", "Mendukung pembelajaran yang menghasilkan tindakan praktis"].map((item) => <li key={item} className="flex gap-3 text-sm leading-6"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFA628]" />{item}</li>)}</ul></div>
            <div className="rounded-[2rem] border bg-muted/40 p-7"><h3 className="text-2xl font-bold">Batas yang kami jaga</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">INEXPORT tidak menjanjikan buyer, closing, kesiapan produk mutlak, atau pelaksanaan logistik dan customs clearance. Setiap layanan dijelaskan sesuai fungsi aktualnya.</p></div>
          </div>
        </ContentSection>
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
