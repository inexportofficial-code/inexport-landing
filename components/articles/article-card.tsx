import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpenText, CalendarDays } from "lucide-react"

import type { Article } from "@/lib/articles"
import { formatArticleDate } from "@/lib/articles"

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative flex min-h-52 items-end overflow-hidden bg-gradient-to-br from-[#BC1824] via-[#dc4232] to-[#FFA628] p-5 text-white">
        {article.cover_image ? <Image src={article.cover_image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" /> : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        {!article.cover_image ? <BookOpenText className="absolute right-5 top-5 h-7 w-7 text-white/60" /> : null}
        <div className="relative">
          <span className="rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ring-1 ring-white/20">{article.category}</span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Dari Nusantara untuk Dunia</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />{formatArticleDate(article.published_at)}</div>
        <h2 className="mt-4 text-xl font-bold leading-7 tracking-tight">{article.title}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-xs font-semibold text-muted-foreground">{article.author}</span>
          <Link href={`/insight/${article.slug}`} className="inline-flex items-center text-sm font-bold text-[#BC1824] dark:text-[#ff646d]" aria-label={`Baca ${article.title}`}>
            Baca <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}
