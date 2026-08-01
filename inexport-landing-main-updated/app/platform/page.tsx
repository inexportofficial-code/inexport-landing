import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ExternalLink,
  FileKey2,
  GraduationCap,
  Headphones,
  MessageCircleMore,
  MessagesSquare,
  SearchCheck,
  ShieldCheck,
} from "lucide-react"

import { Breadcrumbs } from "@/components/breadcrumbs"
import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { CorePillarCard } from "@/components/platform/core-pillar-card"
import { HowItWorks } from "@/components/platform/how-it-works"
import { PlatformPreview } from "@/components/platform/platform-preview"
import { ProductVisual } from "@/components/platform/product-visual"
import { RoleJourneyTabs } from "@/components/platform/role-journey-tabs"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Platform INEXPORT | Export Readiness, Sourcing & Deal Ekspor",
  description: "Pelajari cara INEXPORT membantu supplier dan buyer melalui kesiapan ekspor, B2B sourcing, RFQ, rekomendasi supplier, negosiasi, dokumen, dan progres ekspor.",
  path: "/platform",
})

const faqs = [
  { question: "Apakah INEXPORT merupakan marketplace retail?", answer: "Bukan. Marketplace INEXPORT digunakan untuk B2B product discovery dan sourcing. Buyer menyusun kebutuhan, RFQ Basket, dan inquiry; bukan checkout retail langsung." },
  { question: "Kapan buyer dan supplier dapat mulai berkomunikasi?", answer: "Komunikasi dimulai setelah inquiry dan akses terkait terverifikasi. Hal ini membantu menjaga konteks, kualitas, dan kontrol akses percakapan." },
  { question: "Apa fungsi Export Readiness Score?", answer: "Score membantu supplier melihat area yang sudah lengkap dan bagian yang masih perlu diperbaiki pada profil, dokumen, produk, dan pembelajaran." },
  { question: "Apakah INEXPORT menangani seluruh proses logistik dan customs clearance?", answer: "Tidak. INEXPORT membantu koordinasi deal dan progres ekspor. Layanan freight forwarding, customs brokerage, atau penerbitan dokumen resmi tidak diklaim sebagai fungsi platform." },
  { question: "Bagaimana peran Academy di dalam platform?", answer: "Academy mendukung Export Readiness melalui course, webinar, assessment, resource, progress, dan konsultasi mentor yang menghasilkan tindakan praktis." },
]

const jsonLd = [
  breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Platform", path: "/platform" }]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Platform INEXPORT",
    url: `${SITE_URL}/platform`,
    headline: "Satu Platform untuk Kesiapan, Sourcing, dan Deal Ekspor",
    description: "Product introduction INEXPORT untuk supplier, buyer, mentor, dan admin operations.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  },
]

const supportFeatures = [
  { icon: GraduationCap, title: "Export Academy", text: "Course, webinar, assessment, resource, progress, dan achievement." },
  { icon: Headphones, title: "Mentor 1-on-1", text: "Konsultasi spesifik untuk kesiapan produk, pricing, dan buyer communication." },
  { icon: FileKey2, title: "Dokumen & File", text: "Penyimpanan file berdasarkan kategori, visibilitas, dan peran pengguna." },
  { icon: BellRing, title: "Notification Center", text: "Pengingat approval, billing, pesan, course, dan progres transaksi." },
  { icon: MessagesSquare, title: "Community Forum", text: "Diskusi dan networking; bukan ruang transaksi resmi atau dokumen sensitif." },
  { icon: Headphones, title: "Help & Support", text: "Panduan, FAQ, troubleshooting, dan tiket bantuan berbasis peran." },
]

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <Header />
      <main>
        <Breadcrumbs items={[{ label: "Platform" }]} />
        <PageHero
          eyebrow="INEXPORT Digital Platform"
          title="Satu Platform untuk Kesiapan, Sourcing, dan Deal Ekspor"
          description="Kelola perjalanan supplier dan buyer mulai dari kesiapan bisnis, product discovery, kebutuhan sourcing, RFQ, komunikasi, dokumen, hingga progres ekspor."
          aside={<ProductVisual compact />}
          actions={
            <>
              <Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-7 text-white" asChild><a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">Buka Platform <ExternalLink className="ml-2 h-4 w-4" /></a></Button>
              <Button size="lg" variant="outline" className="h-12 rounded-full px-7" asChild><Link href="#role-journey">Lihat Supplier & Buyer Journey <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </>
          }
        />

        <ContentSection eyebrow="Core Product" title="Tiga workspace yang membentuk satu perjalanan" description="Setiap workspace memiliki fungsi yang jelas dan terhubung ke tahap sebelum maupun sesudahnya." className="bg-muted/25">
          <div className="grid gap-5 lg:grid-cols-3">
            <CorePillarCard index="01" icon={ShieldCheck} title="Export Readiness Workspace" description="Membantu supplier mempersiapkan profil, dokumen, produk, dan pengetahuan sebelum mengejar peluang buyer." points={["Business verification", "Product review", "Readiness progress", "Academy support"]} href="#export-readiness" cta="Lihat detail readiness" />
            <CorePillarCard index="02" icon={SearchCheck} title="Sourcing & Matchmaking Workspace" description="Membantu buyer menemukan kandidat supplier dan menyusun kebutuhan sourcing serta RFQ secara terstruktur." points={["B2B product discovery", "Buyer requirement", "RFQ Basket", "Supplier recommendation"]} href="#sourcing-matchmaking" cta="Lihat sourcing flow" />
            <CorePillarCard index="03" icon={MessageCircleMore} title="Deal & Export Workspace" description="Menghubungkan komunikasi, quotation, dokumen, dan milestone transaksi setelah inquiry terverifikasi." points={["Controlled inquiry", "Pesan & Negosiasi", "Deal documents", "Export milestones"]} href="#deal-export-workspace" cta="Lihat deal lifecycle" />
          </div>
        </ContentSection>

        <ContentSection id="export-readiness" eyebrow="Workspace 01" title="Export Readiness untuk tindakan berikutnya yang lebih jelas" description="Readiness bukan sekadar skor. Profil, dokumen, produk, dan pembelajaran digunakan untuk menunjukkan area yang sudah siap dan bagian yang masih perlu diperbaiki.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Profil bisnis dan PIC", "Verifikasi dokumen", "Review produk ekspor", "Rekomendasi Academy"].map((item) => <div key={item} className="rounded-2xl border bg-card p-5 font-semibold shadow-sm"><CheckCircle2 className="mb-4 h-5 w-5 text-[#FFA628]" />{item}</div>)}
          </div>
        </ContentSection>

        <ContentSection id="sourcing-matchmaking" eyebrow="Workspace 02" title="B2B sourcing dengan kebutuhan dan pembandingan yang terstruktur" description="Buyer dapat mencari produk, membuat kebutuhan sourcing, menyusun RFQ Basket, dan mengevaluasi kandidat supplier berdasarkan informasi yang direview." className="bg-muted/25">
          <HowItWorks />
        </ContentSection>

        <ContentSection id="deal-export-workspace" eyebrow="Workspace 03" title="Deal lifecycle yang terhubung dari inquiry hingga progres ekspor" description="Setelah akses inquiry terverifikasi, buyer dan supplier membahas quotation, volume, terms, dokumen, produksi, dan pengiriman dalam konteks deal yang sama.">
          <PlatformPreview />
        </ContentSection>

        <ContentSection id="role-journey" eyebrow="Role Journey" title="Perjalanan supplier, buyer, mentor, dan admin operations" description="Setiap peran melihat tindakan dan quality gate yang sesuai dengan tanggung jawabnya." className="bg-muted/25">
          <RoleJourneyTabs />
        </ContentSection>

        <ContentSection id="supporting-features" eyebrow="Supporting Features" title="Dukungan di sekitar perjalanan utama" description="Fitur berikut memperkuat kesiapan dan koordinasi tanpa diposisikan sebagai produk yang berdiri sendiri.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supportFeatures.map((feature) => { const Icon = feature.icon; return <div key={feature.title} className="rounded-[1.6rem] border bg-card p-5 shadow-sm"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824] dark:text-[#ff646d]"><Icon className="h-5 w-5" /></span><h3 className="mt-5 text-lg font-bold">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p></div> })}
          </div>
        </ContentSection>

        <ContentSection eyebrow="Security & Verification" title="Kontrol konkret untuk kolaborasi B2B yang lebih aman" description="Verifikasi, review, dan pembatasan akses digunakan pada titik-titik penting platform." className="bg-muted/25">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Role-based account access", "Supplier & buyer verification", "Product review and approval", "Controlled inquiry and chat access", "Private business documents", "Admin-assisted moderation"].map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 text-sm font-semibold shadow-sm"><ShieldCheck className="h-5 w-5 text-[#BC1824] dark:text-[#ff646d]" />{item}</div>)}
          </div>
        </ContentSection>

        <ContentSection eyebrow="FAQ Platform" title="Pertanyaan umum tentang cara kerja INEXPORT" description="Jawaban ringkas untuk membedakan fungsi platform, layanan tambahan, dan batasannya.">
          <div className="space-y-3">
            {faqs.map((faq) => <details key={faq.question} className="group rounded-2xl border bg-card p-5 shadow-sm"><summary className="cursor-pointer list-none font-bold marker:hidden">{faq.question}<span className="float-right text-[#BC1824] group-open:rotate-45 dark:text-[#ff646d]">+</span></summary><p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">{faq.answer}</p></details>)}
          </div>
        </ContentSection>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
