import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react"

import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { InsightEntranceMotion } from "@/components/insight-entrance-motion"
import { InsightExplorer } from "@/components/insight/insight-explorer"
import { StructuredData } from "@/components/structured-data"
import { formatArticleDate, getPublishedArticles } from "@/lib/articles"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./insight-page.css"
import "./insight-entrance-motion.css"

export const metadata: Metadata = createPageMetadata({
  title: "Insight Ekspor, Buyer & Sourcing B2B",
  description:
    "Baca insight, panduan, dan berita tentang kesiapan ekspor, buyer luar negeri, supplier Indonesia, RFQ, negosiasi, dokumen, dan sourcing B2B.",
  path: "/insight",
})

export default async function InsightPage() {
  const articles = await getPublishedArticles()
  const featuredArticle = articles.find((article) => article.featured) ?? articles[0] ?? null

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Insight & Berita", path: "/insight" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Insight & Berita INEXPORT",
      url: `${SITE_URL}/insight`,
      description: metadata.description,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/insight/${article.slug}`,
          name: article.title,
        })),
      },
    },
  ]

  return (
    <div className="insight-page min-h-screen bg-white dark:bg-[#101010]">
      <InsightEntranceMotion />
      <Header />
      <main>
        <StructuredData data={jsonLd} />

        <section className="insight-hero" aria-labelledby="insight-hero-title">
          <div className="insight-hero__mesh insight-hero__mesh--red" aria-hidden="true" />
          <div className="insight-hero__mesh insight-hero__mesh--orange" aria-hidden="true" />
          <div className="insight-hero__pattern" aria-hidden="true" />

          <div className="insight-hero__inner">
            <div className="insight-hero__copy">
              <div className="insight-kicker">
                <span aria-hidden="true" />
                Knowledge Hub
              </div>

              <h1 id="insight-hero-title">
                Insight, panduan, dan berita untuk langkah ekspor yang lebih terarah.
              </h1>

              <p>
                Konten INEXPORT menghubungkan pembelajaran dengan tindakan—dari kesiapan bisnis,
                sourcing, RFQ, hingga pengelolaan progres deal.
              </p>

              <div className="insight-hero__stats" aria-label="Kategori konten INEXPORT">
                {[
                  ["01", "Insight"],
                  ["02", "Panduan"],
                  ["03", "Berita"],
                ].map(([number, label]) => (
                  <div key={label}>
                    <span>{number}</span>
                    <strong>{label}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="insight-hero__visual">
              {featuredArticle ? (
                <Link
                  href={`/insight/${featuredArticle.slug}`}
                  className="insight-hero__featured group"
                  aria-label={`Baca artikel pilihan: ${featuredArticle.title}`}
                >
                  <div className="insight-hero__featured-image">
                    <Image
                      src={featuredArticle.cover_image || "/images/export/03-kapal-kargo-internasional.webp"}
                      alt={featuredArticle.cover_image_alt || featuredArticle.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      sizes="(max-width: 1024px) 100vw, 46vw"
                    />
                    <div className="insight-hero__featured-shade" />
                  </div>

                  <div className="insight-hero__featured-copy">
                    <div className="insight-hero__featured-meta">
                      <span className="insight-hero__featured-badge">
                        <Sparkles className="h-3.5 w-3.5" />
                        Artikel pilihan
                      </span>
                      <span>{featuredArticle.category}</span>
                    </div>

                    <h2>{featuredArticle.title}</h2>
                    <p>{featuredArticle.excerpt}</p>

                    <div className="insight-hero__featured-footer">
                      <span>
                        <CalendarDays className="h-4 w-4" />
                        {formatArticleDate(featuredArticle.published_at)}
                      </span>
                      <span className="insight-hero__featured-link">
                        Baca artikel <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="insight-hero__empty-visual">
                  <Image
                    src="/images/export/03-kapal-kargo-internasional.webp"
                    alt="Kapal kargo membawa perdagangan menuju pasar global"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 46vw"
                  />
                  <div className="insight-hero__featured-shade" />
                  <span>Ideas for globally ready businesses</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="insight-library" aria-labelledby="insight-library-title">
          <div className="insight-library__mesh" aria-hidden="true" />
          <div className="insight-library__inner">
            <div className="insight-library__heading">
              <div>
                <div className="insight-kicker">
                  <span aria-hidden="true" />
                  Explore Content
                </div>
                <h2 id="insight-library-title">Temukan insight yang relevan untuk langkah berikutnya</h2>
              </div>
              <p>
                Cari artikel berdasarkan topik, kategori, atau tag. Seluruh konten yang tampil di
                halaman ini diterbitkan langsung dari Content Studio INEXPORT.
              </p>
            </div>

            <InsightExplorer articles={articles} />
          </div>
        </section>

        <div className="insight-page__cta">
          <CTASection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
