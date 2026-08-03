import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CalendarDays, UserRound } from "lucide-react"
import { notFound } from "next/navigation"

import { ArticleBody } from "@/components/articles/article-body"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { formatArticleDate, getArticleBySlug, getPublishedArticles } from "@/lib/articles"
import { breadcrumbJsonLd, createPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo"

export async function generateStaticParams() {
  return (await getPublishedArticles()).map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticleBySlug((await params).slug)
  if (!article) return createPageMetadata({ title: "Artikel tidak ditemukan", description: "Artikel tidak tersedia.", path: "/insight", noIndex: true })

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
      image: article.cover_image ? { "@type": "ImageObject", url: article.cover_image, caption: article.cover_image_alt || article.title } : `${SITE_URL}/opengraph-image`,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <StructuredData data={jsonLd} />
        <article>
          <header className="relative overflow-hidden py-14 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#BC1824]/8 via-background to-background" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className={article.cover_image ? "lg:col-span-7" : "mx-auto max-w-4xl text-center lg:col-span-12"}>
                <span className="inline-flex rounded-full bg-[#BC1824]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#BC1824] dark:text-[#ff646d]">{article.category}</span>
                <h1 className="mt-5 text-balance text-4xl font-black tracking-[-0.035em] sm:text-5xl">{article.title}</h1>
                <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">{article.excerpt}</p>
                <div className={`mt-7 flex flex-wrap gap-5 text-sm text-muted-foreground ${article.cover_image ? "" : "justify-center"}`}>
                  <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />{formatArticleDate(article.published_at)}</span>
                  <span className="inline-flex items-center gap-2"><UserRound className="h-4 w-4" />{article.author}</span>
                </div>
              </div>
              {article.cover_image ? <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] shadow-2xl lg:col-span-5"><Image src={article.cover_image} alt={article.cover_image_alt || article.title} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 42vw" /></div> : null}
            </div>
          </header>
          <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] border bg-card p-6 shadow-sm sm:p-10">
              <ArticleBody body={article.body} format={article.body_format} />
              {article.tags.length ? <div className="mt-10 flex flex-wrap gap-2 border-t pt-6">{article.tags.map((tag) => <span key={tag} className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">#{tag}</span>)}</div> : null}
            </div>
            <Button asChild variant="outline" className="mt-8 rounded-full"><Link href="/insight"><ArrowLeft className="mr-2 h-4 w-4" />Kembali ke semua artikel</Link></Button>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
