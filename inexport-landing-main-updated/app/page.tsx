import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileKey2,
  GraduationCap,
  Handshake,
  Headphones,
  MessageCircleMore,
  MessagesSquare,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"

import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { CorePillarCard } from "@/components/platform/core-pillar-card"
import { HowItWorks } from "@/components/platform/how-it-works"
import { PlatformPreview } from "@/components/platform/platform-preview"
import { ProductVisual } from "@/components/platform/product-visual"
import { RoleJourneyTabs } from "@/components/platform/role-journey-tabs"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { createPageMetadata, SITE_URL } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Platform Ekspor Indonesia — Dari Nusantara untuk Dunia",
  description: "INEXPORT membantu supplier Indonesia menyiapkan bisnis dan produk ekspor, membantu buyer menemukan supplier, serta mengelola RFQ, negosiasi, dokumen, dan progres ekspor.",
  path: "/",
})

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "INEXPORT",
    url: SITE_URL,
    logo: `${SITE_URL}/inexportlogo.png`,
    description: "Export enablement platform untuk kesiapan ekspor, B2B sourcing, matchmaking, RFQ, dan koordinasi progres transaksi.",
    slogan: "Dari Nusantara untuk Dunia",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "INEXPORT",
    alternateName: "INEXPORT Indonesia",
    url: SITE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "INEXPORT | Platform Ekspor Indonesia",
    url: SITE_URL,
    headline: "Dari Kesiapan Ekspor hingga Deal dengan Buyer, dalam Satu Platform",
    description: "Satu perjalanan terhubung untuk supplier dan buyer: export readiness, sourcing, RFQ, negosiasi, dokumen, dan progres ekspor.",
    isPartOf: { "@type": "WebSite", name: "INEXPORT", url: SITE_URL },
  },
]

const supportingFeatures = [
  { icon: GraduationCap, title: "Export Academy", description: "Pelajari dasar ekspor, dokumen, pricing, buyer readiness, dan topik praktis melalui course dan webinar.", href: "/export-academy" },
  { icon: Headphones, title: "Mentor 1-on-1", description: "Jadwalkan konsultasi untuk membahas kebutuhan kesiapan ekspor yang lebih spesifik.", href: "/export-academy#mentor" },
  { icon: FileKey2, title: "Dokumen & File", description: "Kelola file bisnis, materi, dan dokumen pendukung berdasarkan akses yang sesuai.", href: "/platform#supporting-features" },
  { icon: BellRing, title: "Notification Center", description: "Dapatkan pengingat untuk approval, billing, pesan, course, dan progres transaksi.", href: "/platform#supporting-features" },
  { icon: MessagesSquare, title: "Community Forum", description: "Ruang diskusi dan networking; bukan ruang negosiasi atau penyimpanan dokumen sensitif.", href: "/platform#supporting-features" },
  { icon: Headphones, title: "Help & Support", description: "Akses panduan, FAQ, troubleshooting, dan tiket bantuan sesuai peran pengguna.", href: "/resources" },
]

const partnerLogos = [
  { name: "OK OCE", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", logo: "/logo_tartaruga.png" },
  { name: "Universitas Trisakti", logo: "/logo_usakti.png" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <Header />
      <main>
        <section className="relative overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[42%] top-[-280px] h-[720px] w-[720px] rounded-full bg-[#BC1824]/12 blur-3xl" />
            <div className="absolute -right-36 top-36 h-[430px] w-[430px] rounded-full bg-[#FFA628]/16 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:36px_36px] opacity-25" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#BC1824] dark:text-[#ff646d] sm:text-sm">Dari Nusantara untuk Dunia</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground sm:text-sm">Export Readiness • Sourcing • Matchmaking • Deal Tracking</p>
              <h1 className="mt-5 max-w-4xl text-balance text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl xl:text-7xl">
                Dari Kesiapan Ekspor hingga <span className="gradient-primary-text">Deal dengan Buyer</span>, dalam Satu Platform
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                INEXPORT membantu supplier Indonesia mempersiapkan profil dan produk ekspor, membantu buyer menemukan supplier yang sesuai, serta menghubungkan keduanya melalui sourcing, RFQ, negosiasi, dokumen, dan progres ekspor yang terstruktur.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-7 font-bold text-white shadow-lg shadow-[#BC1824]/20" asChild>
                  <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">Buka Platform <ExternalLink className="ml-2 h-4 w-4" /></a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 rounded-full px-7 font-bold" asChild>
                  <Link href="#how-it-works">Lihat Cara Kerja <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Supplier & Product Readiness", "Buyer Sourcing & RFQ", "Deal & Export Progress"].map((chip) => (
                  <span key={chip} className="inline-flex items-center gap-2 rounded-full border bg-background/75 px-3.5 py-2 text-xs font-semibold text-foreground/75 shadow-sm"><CheckCircle2 className="h-3.5 w-3.5 text-[#FFA628]" />{chip}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5"><ProductVisual /></div>
          </div>
        </section>

        <ContentSection eyebrow="One Connected Export Journey" title="Tiga workspace utama untuk membantu perjalanan ekspor" description="Fitur di INEXPORT tidak berdiri sendiri. Profil, produk, sourcing, RFQ, komunikasi, dokumen, dan tracking disusun sebagai satu perjalanan yang saling terhubung." className="bg-muted/25">
          <div className="grid gap-5 lg:grid-cols-3">
            <CorePillarCard index="01" icon={ShieldCheck} title="Persiapkan bisnis dan produk untuk peluang ekspor" description="Lengkapi profil bisnis, verifikasi dokumen, tambahkan produk, lihat progres kesiapan, dan ikuti Academy berdasarkan bagian yang masih perlu diperbaiki." points={["Business profile dan verification", "Product readiness dan approval", "Export Readiness Score", "Academy dan mentor recommendation"]} href="/platform#export-readiness" cta="Pelajari Export Readiness" />
            <CorePillarCard index="02" icon={SearchCheck} title="Temukan produk, supplier, dan peluang buyer yang lebih relevan" description="Buyer dapat membandingkan kandidat supplier, membuat kebutuhan sourcing, menyusun RFQ Basket, dan menerima rekomendasi supplier." points={["B2B Product Discovery", "Kebutuhan Sourcing Buyer", "RFQ Basket", "Rekomendasi Supplier"]} href="/platform#sourcing-matchmaking" cta="Lihat alur sourcing dan RFQ" />
            <CorePillarCard index="03" icon={MessageCircleMore} title="Kelola komunikasi dan progres transaksi secara terhubung" description="Setelah inquiry terverifikasi, buyer dan supplier dapat membahas quotation, volume, terms, dokumen, produksi, dan pengiriman." points={["Billing dan inquiry access", "Pesan & Negosiasi", "Deal dan dokumen", "Progres produksi dan pengiriman"]} href="/platform#deal-export-workspace" cta="Lihat Deal Journey" />
          </div>
        </ContentSection>

        <ContentSection eyebrow="Platform berdasarkan role" title="Satu platform, perjalanan yang berbeda untuk setiap peran" description="Supplier, buyer, mentor, dan tim operasional menggunakan alur yang sesuai dengan tanggung jawab masing-masing.">
          <RoleJourneyTabs />
        </ContentSection>

        <ContentSection id="how-it-works" eyebrow="How INEXPORT Works" title="Satu perjalanan dari persiapan hingga progres ekspor" description="Setiap tahap memberi konteks dan tindakan berikutnya, sehingga proses tidak berhenti di product discovery saja." className="bg-muted/25">
          <HowItWorks />
        </ContentSection>

        <ContentSection eyebrow="Actual Platform Preview" title="Lihat bagaimana INEXPORT bekerja di setiap tahap" description="Preview berikut menggunakan sample data untuk menunjukkan hubungan antara readiness, sourcing, negosiasi, dan progres deal.">
          <PlatformPreview />
        </ContentSection>

        <ContentSection eyebrow="Supporting Your Export Journey" title="Semua dukungan yang dibutuhkan dalam satu ekosistem" description="Fitur pendukung membantu pengguna belajar, menyimpan dokumen, berdiskusi, dan mendapat bantuan tanpa mengaburkan tiga workspace utama." className="bg-muted/25">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supportingFeatures.map((feature) => {
              const Icon = feature.icon
              return (
                <Link key={feature.title} href={feature.href} className="group rounded-[1.6rem] border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824] dark:text-[#ff646d]"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                  <ArrowRight className="mt-5 h-4 w-4 text-[#BC1824] transition-transform group-hover:translate-x-1 dark:text-[#ff646d]" />
                </Link>
              )
            })}
          </div>
        </ContentSection>

        <ContentSection eyebrow="Trust & Platform Control" title="Built for Safer B2B Export Collaboration" description="INEXPORT menggunakan verifikasi, review, dan pembatasan akses untuk membantu menjaga kualitas interaksi antara supplier, buyer, mentor, dan tim operasional.">
          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] bg-[#101012] p-7 text-white shadow-2xl sm:p-9">
              <ShieldCheck className="h-10 w-10 text-[#FFA628]" />
              <h3 className="mt-6 text-2xl font-bold">Kontrol akses yang jelas, bukan klaim keamanan abstrak</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">Akses inquiry, pesan, file bisnis, dan progres transaksi dibatasi berdasarkan peran, status verifikasi, dan konteks aktivitas.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Role-based account access", "Supplier dan buyer verification", "Product review and approval", "Controlled inquiry and chat access", "Private business documents", "Admin-assisted moderation", "Activity and transaction tracking"].map((point) => (
                <div key={point} className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-4 text-sm font-semibold shadow-sm"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFA628]" />{point}</div>
              ))}
            </div>
          </div>
        </ContentSection>

        <ContentSection eyebrow="Kolaborasi Ekosistem" title="Berkolaborasi untuk memperkuat kesiapan dan akses ekspor" description="INEXPORT membangun kolaborasi dengan komunitas bisnis, institusi akademik, mentor, konsultan, dan mitra pendukung untuk memperluas manfaat platform." className="bg-muted/25">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerLogos.map((partner) => (
              <div key={partner.name} className="flex min-h-32 items-center justify-center rounded-[1.6rem] border bg-card p-5 shadow-sm">
                <div className="relative h-16 w-full"><Image src={partner.logo} alt={`Logo ${partner.name}`} fill className="object-contain" sizes="(max-width: 768px) 50vw, 25vw" /></div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline" className="rounded-full" asChild><Link href="/partners">Lihat kolaborasi INEXPORT <Handshake className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </ContentSection>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {[
                { icon: Sparkles, eyebrow: "Insight", title: "Panduan praktis kesiapan ekspor", href: "/insight?category=Insight" },
                { icon: BookOpen, eyebrow: "Resources", title: "Checklist, template, dan materi belajar", href: "/resources" },
                { icon: Users, eyebrow: "Berita", title: "Update program dan kolaborasi ekosistem", href: "/insight?category=Berita" },
              ].map((item) => {
                const Icon = item.icon
                return <Link key={item.title} href={item.href} className="group rounded-[2rem] border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"><Icon className="h-6 w-6 text-[#BC1824] dark:text-[#ff646d]" /><p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{item.eyebrow}</p><h2 className="mt-2 text-2xl font-bold">{item.title}</h2><ArrowRight className="mt-6 h-4 w-4 text-[#BC1824] transition-transform group-hover:translate-x-1 dark:text-[#ff646d]" /></Link>
              })}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
