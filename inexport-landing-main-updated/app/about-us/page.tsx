import Link from "next/link"
import { ArrowRight, CheckCircle2, Compass, Globe2, ShieldCheck } from "lucide-react"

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

const principles = [
  { icon: Compass, title: "Clarity before complexity", text: "Kami mengubah proses yang tersebar menjadi langkah berikutnya yang lebih jelas bagi supplier dan buyer." },
  { icon: ShieldCheck, title: "Trust through evidence", text: "Informasi bisnis, produk, akses, dan komunikasi diperlakukan sebagai bagian dari kredibilitas B2B." },
  { icon: Globe2, title: "Local strength, global standard", text: "Kami membantu potensi Indonesia tampil dengan konteks yang dapat dipahami oleh pasar global." },
]

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <Header />
      <main>
        <PageHero
          eyebrow="Dari Nusantara untuk Dunia"
          title="Membangun jalur ekspor yang lebih jelas untuk bisnis Indonesia"
          description="INEXPORT lahir untuk membantu bisnis bergerak dari potensi menuju kesiapan, dari koneksi menuju percakapan yang relevan, dan dari inquiry menuju progres deal yang dapat dikelola."
          image={{ src: "/images/export/19-logistik-ekspor-berkelanjutan.webp", alt: "Ekosistem logistik ekspor Indonesia yang terhubung dan berkelanjutan", label: "From Indonesian potential to global opportunity" }}
          actions={<Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-7 text-white" asChild><Link href="/platform">Lihat Platform INEXPORT <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>}
        />

        <ContentSection eyebrow="Why INEXPORT" title="Produk yang baik membutuhkan jalur menuju pasar yang sama baiknya" description="Banyak bisnis memiliki produk yang kuat, tetapi tetap terhambat oleh informasi yang tersebar, kesiapan yang sulit diukur, dan komunikasi lintas pihak yang kehilangan konteks." className="bg-muted/25">
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              ["01", "Readiness gap", "Profil, dokumen, kapasitas, pricing, dan informasi produk belum selalu siap dievaluasi buyer."],
              ["02", "Connection gap", "Supplier dan buyer membutuhkan kebutuhan, kriteria, dan konteks yang jelas sebelum memulai percakapan."],
              ["03", "Execution gap", "Progress deal memerlukan koordinasi quotation, dokumen, produksi, dan milestone—bukan sekadar perkenalan."],
            ].map(([no, title, text]) => (
              <article key={no} className="rounded-[1.75rem] border bg-card p-6 shadow-sm">
                <span className="text-xs font-black text-[#BC1824] dark:text-[#ff646d]">{no}</span>
                <h2 className="mt-5 text-xl font-bold">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </ContentSection>

        <ContentSection eyebrow="Our Mission" title="Membuat perjalanan ekspor lebih navigable, credible, dan connected" description="Kami membangun satu pengalaman yang membantu pengguna memahami posisi mereka hari ini dan tindakan yang paling relevan berikutnya.">
          <div className="grid overflow-hidden rounded-[2rem] bg-[#101012] text-white shadow-2xl lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFA628]">Prepare. Connect. Deal. Export.</p>
              <p className="mt-5 max-w-3xl text-2xl font-bold leading-relaxed sm:text-3xl">Kami ingin lebih banyak bisnis Indonesia hadir di percakapan global dengan kesiapan, konteks, dan kepercayaan yang lebih kuat.</p>
            </div>
            <div className="grid gap-3 border-t border-white/10 p-7 lg:border-l lg:border-t-0 lg:p-10">
              {["Readiness yang menghasilkan tindakan", "Sourcing yang dimulai dari kebutuhan", "Kolaborasi dengan kontrol yang jelas", "Progress deal yang tetap terdokumentasi"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFA628]" />{item}</div>
              ))}
            </div>
          </div>
        </ContentSection>

        <ContentSection eyebrow="How We Build" title="Prinsip yang menjaga INEXPORT tetap relevan" description="Kami mengutamakan kejelasan fungsi, bukti yang dapat diverifikasi, dan pengalaman yang membantu bisnis bergerak." className="bg-muted/25">
          <div className="grid gap-5 lg:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon
              return <article key={principle.title} className="rounded-[1.75rem] border bg-card p-7 shadow-sm"><Icon className="h-7 w-7 text-[#BC1824] dark:text-[#ff646d]" /><h2 className="mt-5 text-xl font-bold">{principle.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{principle.text}</p></article>
            })}
          </div>
        </ContentSection>

        <CTASection title="Mari bawa lebih banyak potensi Nusantara ke panggung global" description="Gunakan platform sebagai supplier atau buyer, atau hubungi kami untuk membangun kolaborasi yang relevan." />
      </main>
      <Footer />
    </div>
  )
}
