import Link from "next/link"
import { ArrowRight, Award, BookOpen, CheckCircle2, FileText, GraduationCap, MessageCircle, PlayCircle, Video } from "lucide-react"

import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "INEXPORT Academy | Belajar Ekspor & Konsultasi Mentor",
  description: "Pelajari kesiapan ekspor melalui course, webinar, resource, assessment, dan konsultasi mentor untuk supplier, buyer, serta pelaku usaha Indonesia.",
  path: "/export-academy",
})

const jsonLd = [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Export Academy", path: "/export-academy" }]), { "@context": "https://schema.org", "@type": "WebPage", name: "INEXPORT Academy", url: `${SITE_URL}/export-academy`, headline: "Belajar Ekspor untuk Memperkuat Kesiapan Bisnis dan Produk" }]

const formats = [
  { icon: BookOpen, title: "Course", text: "Course gratis atau berbayar sesuai materi yang benar-benar dipublikasikan." },
  { icon: Video, title: "Webinar", text: "Sesi belajar berbasis jadwal aktual yang tersedia di aplikasi." },
  { icon: FileText, title: "Module & Resource", text: "Lesson, resource library, checklist, dan materi pendukung." },
  { icon: PlayCircle, title: "Quiz & Essay", text: "Assessment pilihan ganda dan essay untuk mengukur pemahaman." },
  { icon: Award, title: "Progress & Completion", text: "Progress, completion, badge, dan achievement berdasarkan aktivitas aktual." },
  { icon: MessageCircle, title: "Mentor 1-on-1", text: "Konsultasi untuk kebutuhan kesiapan ekspor yang lebih spesifik." },
]

export default function AcademyPage() {
  return <div className="min-h-screen bg-background"><StructuredData data={jsonLd} /><Header /><main>
    <PageHero eyebrow="Export Readiness Support" title="Belajar Ekspor untuk Memperkuat Kesiapan Bisnis dan Produk" description="INEXPORT Academy menyediakan course, webinar, resource, assessment, dan konsultasi mentor untuk membantu supplier memahami tindakan praktis yang dibutuhkan dalam perjalanan ekspor." image={{ src: "/images/export/09-quality-control-produk.webp", alt: "Quality control produk untuk kesiapan ekspor", label: "Learn. Improve. Become export-ready." }} actions={<><Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-7 text-white" asChild><a href="https://app.inexport.id/education-mentor" target="_blank" rel="noopener noreferrer">Buka INEXPORT Academy <ArrowRight className="ml-2 h-4 w-4" /></a></Button><Button size="lg" variant="outline" className="h-12 rounded-full px-7" asChild><Link href="#learning-actions">Lihat Contoh Topik</Link></Button></>} />
    <ContentSection eyebrow="Academy inside Readiness" title="Pembelajaran yang terhubung dengan tindakan praktis" description="Academy diposisikan sebagai bagian dari Export Readiness, bukan produk terpisah. Materi membantu pengguna memperbaiki area kesiapan yang masih lemah." className="bg-muted/25"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{formats.map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-[1.6rem] border bg-card p-5 shadow-sm"><Icon className="h-6 w-6 text-[#BC1824] dark:text-[#ff646d]" /><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p></div> })}</div></ContentSection>
    <ContentSection id="learning-actions" eyebrow="Contoh Topik Pembelajaran" title="Dari pengetahuan menjadi perbaikan bisnis" description="Topik berikut adalah contoh area pembelajaran, bukan klaim jumlah course atau jadwal yang belum tersedia."><div className="grid gap-4 lg:grid-cols-2">{[
      ["Business & Product Readiness", "Memperbaiki profil bisnis, kapasitas, product information, dan kesiapan operasional."],
      ["MOQ, Pricing & Quotation", "Memahami MOQ, struktur pricing, penawaran, dan komunikasi komersial dasar."],
      ["Documents & Compliance", "Mengenali dokumen yang dibutuhkan dan batas antara review dengan penerbitan resmi."],
      ["Buyer Communication", "Mempersiapkan profil perusahaan, respon inquiry, dan negosiasi B2B."],
    ].map(([title, text]) => <div key={title} className="rounded-[1.6rem] border bg-card p-6 shadow-sm"><GraduationCap className="h-6 w-6 text-[#FFA628]" /><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p></div>)}</div></ContentSection>
    <ContentSection id="mentor" eyebrow="Mentor 1-on-1" title="Konsultasi untuk kebutuhan yang lebih spesifik" description="Mentor dapat membantu pengguna membahas produk, market entry, buyer communication, pricing, dokumen, atau kesiapan operasional berdasarkan konteks bisnis."><div className="rounded-[2rem] bg-[#101012] p-7 text-white shadow-2xl sm:p-10"><MessageCircle className="h-9 w-9 text-[#FFA628]" /><h3 className="mt-6 text-3xl font-bold">Siapkan konteks sebelum konsultasi</h3><ul className="mt-6 grid gap-3 sm:grid-cols-2">{["Tujuan konsultasi yang spesifik", "Informasi produk dan kapasitas", "Pertanyaan tentang market atau buyer", "Dokumen yang ingin direview"].map((item) => <li key={item} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm"><CheckCircle2 className="h-4 w-4 text-[#FFA628]" />{item}</li>)}</ul></div></ContentSection>
    <CTASection title="Tingkatkan kesiapan ekspor melalui pembelajaran yang terarah" description="Buka Academy di aplikasi untuk melihat course, webinar, assessment, resource, dan mentor yang benar-benar tersedia." />
  </main><Footer /></div>
}
