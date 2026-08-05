import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  CalendarDays,
  Clock3,
  Tag,
  UserRound,
} from "lucide-react"
import { notFound } from "next/navigation"

import { ArticleBody } from "@/components/articles/article-body"
import { ArticleShare } from "@/components/articles/article-share"
import { ArticleDetailMotion } from "@/components/articles/article-detail-motion"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { getArticleHeadings, getArticleReadingTime } from "@/lib/article-html"
import { formatArticleDate, getArticleBySlug, getPublishedArticles } from "@/lib/articles"
import { breadcrumbJsonLd, createPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo"

import "./article-detail.css"
import "./article-detail-motion.css"

export async function generateStaticParams() {
  return (await getPublishedArticles()).map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticleBySlug((await params).slug)
  if (!article) {
    return createPageMetadata({
      title: "Artikel Tidak Ditemukan",
      description: "Artikel INEXPORT yang Anda cari tidak tersedia.",
      path: "/insight",
      noIndex: true,
    })
  }

  return createPageMetadata({
    title: article.meta_title || article.title,
    description: article.meta_description || article.excerpt,
    path: `/insight/${article.slug}`,
    canonicalUrl: article.canonical_url || undefined,
    type: "article",
    image: article.cover_image || undefined,
    imageAlt: article.cover_image_alt || article.title,
    noIndex: article.seo_noindex,
  })
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticleBySlug((await params).slug)
  if (!article) notFound()

  const readingTime = getArticleReadingTime(article.body, article.body_format)
  const headings = getArticleHeadings(article.body, article.body_format).filter((heading) => heading.level <= 3)
  const relatedArticles = (await getPublishedArticles(6))
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3)

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Insight & Berita", path: "/insight" },
      { name: article.title, path: `/insight/${article.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": article.category === "Berita" ? "NewsArticle" : "Article",
      headline: article.title,
      description: article.meta_description || article.excerpt,
      datePublished: article.published_at,
      dateModified: article.updated_at,
      mainEntityOfPage: article.canonical_url || `${SITE_URL}/insight/${article.slug}`,
      author: { "@type": "Organization", name: article.author },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      keywords: article.tags.join(", "),
      image: article.cover_image
        ? { "@type": "ImageObject", url: article.cover_image, caption: article.cover_image_alt || article.title }
        : `${SITE_URL}/opengraph-image`,
    },
  ]

  return (
    <div className="article-detail-page">
      <Header />
      <main>
        <StructuredData data={jsonLd} />
        <ArticleDetailMotion />

        <article>
          <header className="article-detail-hero">
            <div className="article-detail-hero__pattern" aria-hidden="true" />
            <div className="article-detail-hero__mesh article-detail-hero__mesh--red" aria-hidden="true" />
            <div className="article-detail-hero__mesh article-detail-hero__mesh--orange" aria-hidden="true" />

            <div className={`article-detail-hero__inner ${article.cover_image ? "" : "article-detail-hero__inner--without-image"}`}>
              <div className="article-detail-hero__copy">
                <p className="article-detail-eyebrow">{article.category}</p>
                <h1>{article.title}</h1>
                <p className="article-detail-hero__excerpt">{article.excerpt}</p>

                <div className="article-detail-hero__meta" aria-label="Informasi artikel">
                  <span><CalendarDays />{formatArticleDate(article.published_at)}</span>
                  <span><Clock3 />{readingTime} menit baca</span>
                  <span><UserRound />{article.author}</span>
                </div>

                {article.tags.length ? (
                  <div className="article-detail-hero__tags" aria-label="Topik artikel">
                    {article.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                ) : null}
              </div>

              {article.cover_image ? (
                <div className="article-detail-hero__visual">
                  <div className="article-detail-hero__image">
                    <Image
                      src={article.cover_image}
                      alt={article.cover_image_alt || article.title}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 44vw"
                    />
                    <div className="article-detail-hero__image-shade" />
                    <div className="article-detail-hero__image-grid" />
                    <div className="article-detail-hero__image-label"><span />Practical export knowledge</div>
                    <div className="article-detail-hero__image-caption">
                      <span>INEXPORT Insight</span>
                      <strong>Informasi yang dapat ditindaklanjuti.</strong>
                    </div>
                  </div>
                  <p className="article-detail-hero__vertical-label">From local insight to global action</p>
                </div>
              ) : null}
            </div>
          </header>

          <section className="article-detail-reading">
            <div className="article-detail-reading__inner">
              <aside className="article-detail-rail">
                <Link href="/insight" className="article-detail-back-link">
                  <ArrowLeft /> Semua Insight & Berita
                </Link>

                <div className="article-detail-rail__summary">
                  <BookOpenText />
                  <div>
                    <span>Panduan membaca</span>
                    <strong>{readingTime} menit</strong>
                  </div>
                </div>

                <ArticleShare
                  title={article.title}
                  url={`${SITE_URL}/insight/${article.slug}`}
                />

                {headings.length ? (
                  <nav className="article-detail-toc" aria-label="Daftar isi artikel">
                    <p>Daftar isi</p>
                    <ol>
                      {headings.map((heading, index) => (
                        <li key={heading.id} className={heading.level === 3 ? "is-subheading" : ""}>
                          <a href={`#${heading.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{heading.text}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                ) : null}

                {article.tags.length ? (
                  <div className="article-detail-rail__topics">
                    <p><Tag /> Topik terkait</p>
                    <div>{article.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
                  </div>
                ) : null}
              </aside>

              <div className="article-detail-content">
                <div className="article-detail-content__intro">
                  <span>Mulai dari konteks</span>
                  <p>{article.excerpt}</p>
                </div>

                <ArticleBody body={article.body} format={article.body_format} />

                <footer className="article-detail-author">
                  <div className="article-detail-author__mark">IN</div>
                  <div>
                    <span>Ditulis oleh</span>
                    <strong>{article.author}</strong>
                    <p>Tim INEXPORT menyusun insight praktis untuk membantu supplier dan buyer memahami proses ekspor dengan konteks yang lebih jelas.</p>
                  </div>
                </footer>
              </div>
            </div>
          </section>

          {relatedArticles.length ? (
            <section className="article-detail-related">
              <div className="article-detail-related__inner">
                <div className="article-detail-related__heading">
                  <div>
                    <p className="article-detail-eyebrow">Lanjutkan membaca</p>
                    <h2>Insight lain untuk langkah berikutnya</h2>
                  </div>
                  <p>Pilih topik yang paling dekat dengan kesiapan bisnis, kebutuhan sourcing, atau progres transaksi Anda.</p>
                </div>

                <div className="article-detail-related__list">
                  {relatedArticles.map((item, index) => (
                    <Link href={`/insight/${item.slug}`} key={item.id} className="article-detail-related__item">
                      <span className="article-detail-related__number">{String(index + 1).padStart(2, "0")}</span>
                      <div className="article-detail-related__copy">
                        <div><span>{item.category}</span><span>{formatArticleDate(item.published_at)}</span></div>
                        <h3>{item.title}</h3>
                        <p>{item.excerpt}</p>
                      </div>
                      <span className="article-detail-related__arrow"><ArrowRight /></span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          <CTASection
            title="Ubah insight menjadi langkah ekspor yang lebih terarah"
            description="Gunakan Academy untuk belajar, lengkapi kesiapan bisnis, lalu kelola sourcing, RFQ, negosiasi, dan progres ekspor melalui workspace INEXPORT."
          />
        </article>
      </main>
      <Footer />
    </div>
  )
}
