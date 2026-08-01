import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpenCheck, CircleHelp, FileText, GraduationCap, LifeBuoy } from "lucide-react"

import { ArticleCard } from "@/components/articles/article-card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { getPublishedArticles } from "@/lib/articles"
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Resources",
  description: "Akses panduan, insight, materi Academy, FAQ, dan bantuan penggunaan platform INEXPORT.",
  path: "/resources",
})

const resources = [
  { icon: GraduationCap, title: "Export Academy", description: "Course, webinar, progress belajar, dan sesi mentor yang terhubung dengan Export Readiness.", href: "/export-academy", action: "Lihat Academy" },
  { icon: BookOpenCheck, title: "Insight & Berita", description: "Panduan praktis, konteks sourcing B2B, dan pembaruan dari ekosistem INEXPORT.", href: "/insight", action: "Baca artikel" },
  { icon: LifeBuoy, title: "Pusat Bantuan Platform", description: "Bantuan akun dan penggunaan fitur tersedia langsung melalui aplikasi INEXPORT.", href: "https://app.inexport.id", action: "Buka platform" },
]

const faqs = [
  ["Apakah Resources berisi materi regulasi?", "Resources berfokus pada kesiapan bisnis dan penggunaan platform. Untuk regulasi resmi, perizinan, dan kepabeanan, selalu verifikasi ke otoritas atau konsultan terkait."],
  ["Di mana saya dapat melihat progres belajar?", "Masuk ke aplikasi INEXPORT dan buka Academy. Progres materi menjadi bagian dari perjalanan Export Readiness Anda."],
  ["Bagaimana cara meminta bantuan akun?", "Gunakan pusat bantuan di aplikasi agar konteks akun dan pertanyaan Anda dapat ditangani oleh tim terkait."],
]

export default async function ResourcesPage() {
  const articles = await getPublishedArticles(3)
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <StructuredData data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }])} />
        <Breadcrumbs items={[{ label: "Resources" }]} />
        <PageHero eyebrow="Resources" title="Referensi untuk belajar, menyiapkan, dan menjalankan proses ekspor." description="Resources menyatukan konten pembelajaran, panduan praktis, artikel, dan bantuan platform—tanpa memisahkan pengetahuan dari tindakan." />
        <ContentSection eyebrow="Pilih kebutuhan" title="Satu pintu menuju materi dan bantuan" className="bg-muted/35">
          <div className="grid gap-6 lg:grid-cols-3">
            {resources.map((resource) => { const Icon = resource.icon; const external = resource.href.startsWith("http"); return <article key={resource.title} className="rounded-[1.75rem] border bg-card p-7 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]"><Icon className="h-6 w-6" /></div><h2 className="mt-5 text-xl font-bold">{resource.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{resource.description}</p><Button asChild variant="outline" className="mt-6 rounded-full">{external ? <a href={resource.href} target="_blank" rel="noreferrer">{resource.action}<ArrowRight className="ml-2 h-4 w-4" /></a> : <Link href={resource.href}>{resource.action}<ArrowRight className="ml-2 h-4 w-4" /></Link>}</Button></article> })}
          </div>
        </ContentSection>
        <ContentSection eyebrow="Bacaan terbaru" title="Mulai dari konteks yang Anda butuhkan" description="Artikel diterbitkan melalui Content Studio INEXPORT dan dapat terus diperbarui oleh tim.">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{articles.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
        </ContentSection>
        <ContentSection eyebrow="Template & tools" title="Konten operasional akan hadir bertahap" description="Template dokumen, checklist interaktif, dan alat bantu akan dipublikasikan setelah melalui kurasi dan review." className="bg-muted/35">
          <div className="rounded-[2rem] border border-dashed bg-background p-8 sm:p-10"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFA628]/15 text-[#BC1824]"><FileText className="h-6 w-6" /></div><h3 className="mt-5 text-xl font-bold">Unduhan ditampilkan setelah siap</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">Setiap tombol unduh baru akan ditampilkan ketika file sudah tersedia, terverifikasi, dan memiliki penjelasan penggunaan yang jelas.</p></div>
        </ContentSection>
        <ContentSection eyebrow="FAQ" title="Pertanyaan seputar Resources">
          <div className="grid gap-4 lg:grid-cols-3">{faqs.map(([question, answer]) => <article key={question} className="rounded-2xl border bg-card p-6"><CircleHelp className="h-5 w-5 text-[#BC1824]" /><h3 className="mt-4 font-bold">{question}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p></article>)}</div>
        </ContentSection>
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
