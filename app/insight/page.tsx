import type { Metadata } from "next"

import { ArticleCard } from "@/components/articles/article-card"
import { ContentSection } from "@/components/content-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageHero } from "@/components/page-hero"
import { StructuredData } from "@/components/structured-data"
import { getPublishedArticles } from "@/lib/articles"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
  title: "Insight & Berita",
  description: "Panduan praktis, insight sourcing B2B, pembaruan platform, dan berita dari ekosistem INEXPORT.",
  path: "/insight",
})

export default async function InsightPage() {
  const articles = await getPublishedArticles()
  const jsonLd = [
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Insight & Berita", path: "/insight" }]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Insight & Berita INEXPORT",
      url: `${SITE_URL}/insight`,
      description: metadata.description,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <StructuredData data={jsonLd} />
        <PageHero
          eyebrow="Knowledge Hub"
          title="Insight, panduan, dan berita untuk langkah ekspor yang lebih terarah."
          description="Konten INEXPORT menghubungkan pembelajaran dengan tindakan—dari kesiapan bisnis, sourcing, RFQ, hingga pengelolaan progres deal."
          image={{ src: "/images/export/03-kapal-kargo-internasional.webp", alt: "Kapal kargo membawa perdagangan menuju pasar global", label: "Ideas for globally ready businesses" }}
        />
        <ContentSection
          eyebrow="Terbaru"
          title="Artikel dari INEXPORT"
          description="Setiap artikel diterbitkan melalui Content Studio dan dapat dikelola oleh tim tanpa mengubah kode website."
          className="bg-muted/35"
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <ArticleCard key={article.id} article={article} />)}
          </div>
        </ContentSection>
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
