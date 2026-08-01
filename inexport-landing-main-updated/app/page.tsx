import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Handshake,
  SearchCheck,
  ShieldCheck,
  Users,
} from "lucide-react"

import { ArticleCard } from "@/components/articles/article-card"
import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { HowItWorks } from "@/components/platform/how-it-works"
import { PlatformPreview } from "@/components/platform/platform-preview"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { getPublishedArticles } from "@/lib/articles"
import { createPageMetadata, SITE_URL } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Platform Ekspor Indonesia — Dari Nusantara untuk Dunia",
  description: "INEXPORT membantu supplier Indonesia membangun kesiapan ekspor, membantu buyer menemukan partner yang relevan, dan mengelola progres deal dalam satu platform.",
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
]

const solutions = [
  {
    icon: ShieldCheck,
    image: "/images/export/02-umkm-persiapan-ekspor.webp",
    eyebrow: "For Indonesian suppliers",
    title: "Build credible export readiness",
    description: "Siapkan profil bisnis, dokumen, informasi produk, kapasitas, dan pengetahuan ekspor sebelum membuka percakapan dengan buyer.",
    href: "/platform#export-readiness",
  },
  {
    icon: SearchCheck,
    image: "/images/export/08-meeting-buyer-global.webp",
    eyebrow: "For global buyers",
    title: "Source with clearer context",
    description: "Temukan produk dan supplier, susun kebutuhan sourcing, buat RFQ, lalu bandingkan kandidat berdasarkan informasi yang lebih terstruktur.",
    href: "/platform#sourcing-matchmaking",
  },
  {
    icon: Handshake,
    image: "/images/export/18-kesepakatan-buyer-supplier.webp",
    eyebrow: "For both sides",
    title: "Move every deal forward",
    description: "Kelola inquiry, negosiasi, quotation, dokumen, dan milestone ekspor dalam konteks transaksi yang sama.",
    href: "/platform#deal-export-workspace",
  },
]

const exportSectors = [
  { name: "Coffee", image: "/images/export/10-kopi-indonesia-ekspor.webp" },
  { name: "Spices", image: "/images/export/11-rempah-indonesia-ekspor.webp" },
  { name: "Crafts", image: "/images/export/12-kerajinan-indonesia-ekspor.webp" },
  { name: "Textile & Fashion", image: "/images/export/13-tekstil-fashion-ekspor.webp" },
  { name: "Tropical Produce", image: "/images/export/14-buah-tropis-ekspor.webp" },
  { name: "Seafood", image: "/images/export/15-seafood-cold-chain.webp" },
]

const partnerLogos = [
  { name: "OK OCE", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", logo: "/logo_tartaruga.png" },
  { name: "Universitas Trisakti", logo: "/logo_usakti.png" },
]

export default async function HomePage() {
  const latestArticles = await getPublishedArticles(3)

  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <Header />
      <main>
        <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[35%] top-[-300px] h-[720px] w-[720px] rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-44 top-28 h-[430px] w-[430px] rounded-full bg-[#FFA628]/14 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:38px_38px] opacity-20" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/75 px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#BC1824] shadow-sm backdrop-blur-xl dark:text-[#ff646d] sm:text-xs">
                <Globe2 className="h-3.5 w-3.5" /> Indonesia&apos;s Export Enablement Platform
              </div>
              <h1 className="mt-6 max-w-4xl text-balance text-4xl font-black tracking-[-0.045em] sm:text-5xl lg:text-6xl xl:text-[4.35rem] xl:leading-[1.03]">
                Ubah potensi lokal menjadi <span className="gradient-primary-text">peluang ekspor global</span>—dalam satu perjalanan.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                INEXPORT membantu supplier Indonesia membangun kesiapan yang dapat dipercaya, membantu buyer menemukan partner yang relevan, dan menjaga setiap progres deal tetap terhubung dari inquiry hingga ekspor.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-7 font-bold text-white shadow-lg shadow-[#BC1824]/20" asChild>
                  <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">Mulai di INEXPORT <ExternalLink className="ml-2 h-4 w-4" /></a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 rounded-full px-7 font-bold" asChild>
                  <Link href="/platform">Jelajahi Platform <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
                {["Supplier Readiness", "Buyer Sourcing", "Deal Progress"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-bold text-foreground/70"><CheckCircle2 className="h-4 w-4 text-[#FFA628]" />{item}</div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative min-h-[440px] overflow-hidden rounded-[2.25rem] bg-[#101012] shadow-2xl sm:min-h-[540px]">
                <Image src="/images/export/01-hero-pelabuhan-global.webp" alt="Pelabuhan dan kapal ekspor yang menghubungkan produk Indonesia ke pasar global" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 42vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between rounded-2xl border border-white/15 bg-black/20 px-4 py-3 text-xs font-bold text-white backdrop-blur-xl">
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#FFA628] shadow-[0_0_16px_#FFA628]" />From Local to Global</span>
                  <span className="text-white/55">INEXPORT</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/15 bg-black/35 p-5 text-white backdrop-blur-xl sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFA628]">One connected export journey</p>
                  <p className="mt-3 text-xl font-bold leading-7">Prepare. Connect. Deal. Export.</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-semibold text-white/70">
                    {['Readiness', 'Sourcing', 'RFQ', 'Deal Tracking'].map((item) => <span key={item} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5">{item}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y bg-[#101012] py-5 text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65 sm:px-6 lg:justify-between lg:px-8">
            <span className="text-[#FFA628]">Built for serious B2B export collaboration</span>
            <span>Indonesian Suppliers</span><span>Global Buyers</span><span>Mentors & Export Enablers</span>
          </div>
        </section>

        <ContentSection eyebrow="One Platform. Three Critical Moves." title="Fokus pada hal yang benar-benar menggerakkan ekspor" description="Setiap solusi memiliki peran yang jelas—tanpa membuat pengguna berpindah-pindah antara informasi, komunikasi, dan progres transaksi." className="bg-muted/25">
          <div className="grid gap-5 lg:grid-cols-3">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <Link key={solution.title} href={solution.href} className="group overflow-hidden rounded-[2rem] border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-56 overflow-hidden">
                    <Image src={solution.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white backdrop-blur-xl">0{index + 1}</span>
                    <span className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.17em] text-white/80">{solution.eyebrow}</span>
                  </div>
                  <div className="p-6">
                    <Icon className="h-6 w-6 text-[#BC1824] dark:text-[#ff646d]" />
                    <h2 className="mt-5 text-2xl font-bold tracking-tight">{solution.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{solution.description}</p>
                    <span className="mt-6 inline-flex items-center text-sm font-bold text-[#BC1824] dark:text-[#ff646d]">Pelajari solusi <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              )
            })}
          </div>
        </ContentSection>

        <ContentSection id="how-it-works" eyebrow="How INEXPORT Works" title="Dari persiapan hingga progres ekspor—setiap langkah saling terhubung" description="Satu alur yang membantu supplier dan buyer memahami apa yang perlu dilakukan selanjutnya.">
          <HowItWorks />
        </ContentSection>

        <ContentSection eyebrow="Inside the Platform" title="Workspace yang memberi konteks, bukan sekadar daftar fitur" description="Preview menggunakan sample data untuk menunjukkan bagaimana readiness, sourcing, komunikasi, dan deal progress bekerja sebagai satu sistem." className="bg-muted/25">
          <PlatformPreview />
        </ContentSection>

        <ContentSection eyebrow="Indonesia to the World" title="Potensi Nusantara, siap ditemukan pasar global" description="Dari produk agro hingga manufaktur bernilai tambah, INEXPORT dibangun untuk menampilkan kapabilitas supplier melalui informasi yang lebih kredibel dan siap dievaluasi.">
          <div className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exportSectors.map((sector, index) => (
              <div key={sector.name} className={`group relative overflow-hidden rounded-[1.75rem] ${index === 0 || index === 5 ? "lg:row-span-2" : ""}`}>
                <Image src={sector.image} alt={`Potensi ekspor Indonesia sektor ${sector.name}`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-white">
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFA628]">Export potential</p><h3 className="mt-1 text-xl font-bold">{sector.name}</h3></div>
                  <ArrowRight className="h-4 w-4 text-white/70 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </ContentSection>

        <ContentSection eyebrow="Trust by Design" title="Kolaborasi B2B yang lebih terarah dan terkendali" description="INEXPORT menempatkan verifikasi, review, dan kontrol akses pada titik penting agar pengguna memahami siapa yang terlibat dan informasi apa yang dibagikan." className="bg-muted/25">
          <div className="grid overflow-hidden rounded-[2rem] bg-[#101012] text-white shadow-2xl lg:grid-cols-2">
            <div className="relative min-h-[360px] lg:min-h-[520px]">
              <Image src="/images/export/07-dokumen-perdagangan.webp" alt="Pemeriksaan dokumen perdagangan ekspor" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/25 px-3 py-2 text-xs font-bold backdrop-blur-xl">Clearer documents. Better decisions.</span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <BadgeCheck className="h-9 w-9 text-[#FFA628]" />
              <h3 className="mt-6 text-3xl font-bold tracking-tight">Built for accountable export collaboration</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">Kontrol diterapkan sesuai peran, status verifikasi, dan konteks aktivitas—bukan klaim keamanan yang abstrak.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {["Role-based access", "User verification", "Product review", "Controlled inquiry", "Private documents", "Admin moderation"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFA628]" />{item}</div>
                ))}
              </div>
            </div>
          </div>
        </ContentSection>

        <ContentSection eyebrow="Ecosystem Collaboration" title="Bertumbuh bersama mitra yang memperkuat ekosistem ekspor" description="Kami membuka kolaborasi dengan komunitas bisnis, institusi akademik, mentor, konsultan, dan enabler yang memiliki komitmen pada pertumbuhan ekspor Indonesia.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerLogos.map((partner) => (
              <div key={partner.name} className="flex min-h-32 items-center justify-center rounded-[1.6rem] border bg-card p-5 shadow-sm">
                <div className="relative h-16 w-full"><Image src={partner.logo} alt={`Logo ${partner.name}`} fill className="object-contain" sizes="(max-width: 768px) 50vw, 25vw" /></div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3"><Users className="h-5 w-5 text-[#BC1824] dark:text-[#ff646d]" /><p className="text-sm font-semibold">Ingin membangun program atau kolaborasi bersama INEXPORT?</p></div>
            <Button variant="outline" className="rounded-full" asChild><Link href="/partners">Explore partnership <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </ContentSection>

        <ContentSection eyebrow="Insights for Global Readiness" title="Pengetahuan yang membantu bisnis mengambil langkah berikutnya" description="Panduan praktis, insight B2B, dan update ekosistem—ditulis untuk membantu pengguna bergerak, bukan sekadar membaca." className="bg-muted/25">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => <ArticleCard key={article.id} article={article} />)}
          </div>
          <div className="mt-8 text-center"><Button variant="outline" className="rounded-full" asChild><Link href="/insight">Lihat semua insight <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
        </ContentSection>

        <CTASection title="Ready to move from local potential to global opportunity?" description="Daftar sebagai supplier atau buyer, lengkapi profil, dan mulai gunakan workspace yang sesuai dengan kebutuhan bisnis Anda." />
      </main>
      <Footer />
    </div>
  )
}
