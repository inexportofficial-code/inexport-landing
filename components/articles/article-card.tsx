import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpenText, CalendarDays } from "lucide-react"

import type { Article } from "@/lib/articles"
import { formatArticleDate } from "@/lib/articles"

type ArticleCardVariant = "standard" | "featured" | "compact"

export function ArticleCard({ article, variant = "standard" }: { article: Article; variant?: ArticleCardVariant }) {
  return (
    <article className={`article-card article-card--${variant} group`}>
      <div className="article-card__media">
        {article.cover_image ? <Image src={article.cover_image} alt={article.cover_image_alt || article.title} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" sizes={variant === "featured" ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 36vw"} /> : null}
        <div className="article-card__shade" />
        {!article.cover_image ? <BookOpenText className="article-card__fallback" /> : null}
        <div className="article-card__media-copy"><span>{article.category}</span><p>Dari Nusantara untuk Dunia</p></div>
      </div>
      <div className="article-card__body">
        <div className="article-card__date"><CalendarDays className="h-4 w-4" />{formatArticleDate(article.published_at)}</div>
        <h2>{article.title}</h2>
        <p className="article-card__excerpt">{article.excerpt}</p>
        <div className="article-card__footer"><span>{article.author}</span><Link href={`/insight/${article.slug}`} aria-label={`Baca ${article.title}`}>Baca <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div>
      </div>
    </article>
  )
}
