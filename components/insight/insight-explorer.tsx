"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react"

import type { Article, ArticleCategory } from "@/lib/articles"
import { formatArticleDate } from "@/lib/articles"

const categories: Array<"Semua" | ArticleCategory> = ["Semua", "Insight", "Panduan", "Berita"]

type SortMode = "newest" | "oldest"

export function InsightExplorer({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<(typeof categories)[number]>("Semua")
  const [tag, setTag] = useState("Semua tag")
  const [sort, setSort] = useState<SortMode>("newest")

  const tags = useMemo(() => {
    return Array.from(
      new Set(
        articles
          .flatMap((article) => article.tags)
          .map((item) => item.trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b, "id"))
  }, [articles])

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return [...articles]
      .filter((article) => {
        const matchesCategory = category === "Semua" || article.category === category
        const matchesTag = tag === "Semua tag" || article.tags.includes(tag)
        const searchableText = [
          article.title,
          article.excerpt,
          article.category,
          article.author,
          article.focus_keyword,
          ...article.tags,
        ]
          .join(" ")
          .toLowerCase()
        const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery)

        return matchesCategory && matchesTag && matchesQuery
      })
      .sort((a, b) => {
        const aTime = new Date(a.published_at || a.created_at).getTime()
        const bTime = new Date(b.published_at || b.created_at).getTime()
        return sort === "newest" ? bTime - aTime : aTime - bTime
      })
  }, [articles, category, query, sort, tag])

  const filtersActive = query.trim() !== "" || category !== "Semua" || tag !== "Semua tag"
  const leadArticle = filteredArticles[0]
  const remainingArticles = filteredArticles.slice(1)

  function resetFilters() {
    setQuery("")
    setCategory("Semua")
    setTag("Semua tag")
    setSort("newest")
  }

  return (
    <div className="insight-explorer">
      <div className="insight-toolbar">
        <label className="insight-search">
          <Search className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">Cari artikel</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari topik, kata kunci, atau judul artikel..."
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="Hapus pencarian">
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </label>

        <div className="insight-toolbar__selects">
          <label className="insight-select">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Filter tag</span>
            <select value={tag} onChange={(event) => setTag(event.target.value)}>
              <option>Semua tag</option>
              {tags.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </label>

          <label className="insight-select">
            <span className="sr-only">Urutkan artikel</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
            </select>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </label>
        </div>
      </div>

      <div className="insight-category-bar" role="tablist" aria-label="Filter kategori artikel">
        {categories.map((item) => {
          const selected = item === category
          const count =
            item === "Semua" ? articles.length : articles.filter((article) => article.category === item).length

          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={selected}
              className={selected ? "is-active" : undefined}
              onClick={() => setCategory(item)}
            >
              <span>{item}</span>
              <small>{count.toString().padStart(2, "0")}</small>
            </button>
          )
        })}
      </div>

      <div className="insight-results-bar">
        <p>
          <strong>{filteredArticles.length}</strong> artikel ditemukan
          {query.trim() ? <span> untuk “{query.trim()}”</span> : null}
        </p>
        {filtersActive ? (
          <button type="button" onClick={resetFilters}>
            Reset filter
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {leadArticle ? (
        <div className="insight-results">
          <article className="insight-feature-card group">
            <Link href={`/insight/${leadArticle.slug}`} className="insight-feature-card__media">
              <Image
                src={leadArticle.cover_image || "/images/export/03-kapal-kargo-internasional.webp"}
                alt={leadArticle.cover_image_alt || leadArticle.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
              <div className="insight-feature-card__shade" />
              <span>{leadArticle.category}</span>
            </Link>

            <div className="insight-feature-card__content">
              <div className="insight-card__date">
                <CalendarDays className="h-4 w-4" />
                {formatArticleDate(leadArticle.published_at)}
              </div>
              <h3>
                <Link href={`/insight/${leadArticle.slug}`}>{leadArticle.title}</Link>
              </h3>
              <p>{leadArticle.excerpt}</p>

              {leadArticle.tags.length ? (
                <div className="insight-card__tags">
                  {leadArticle.tags.slice(0, 3).map((item) => (
                    <button key={item} type="button" onClick={() => setTag(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="insight-feature-card__footer">
                <span>{leadArticle.author}</span>
                <Link href={`/insight/${leadArticle.slug}`}>
                  Baca selengkapnya <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {remainingArticles.length ? (
            <div className="insight-card-grid">
              {remainingArticles.map((article, index) => (
                <article key={article.id} className="insight-card group">
                  <Link href={`/insight/${article.slug}`} className="insight-card__media">
                    <Image
                      src={article.cover_image || "/images/export/03-kapal-kargo-internasional.webp"}
                      alt={article.cover_image_alt || article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                    <div className="insight-card__shade" />
                    <span className="insight-card__number">{String(index + 2).padStart(2, "0")}</span>
                    <span className="insight-card__category">{article.category}</span>
                  </Link>

                  <div className="insight-card__content">
                    <div className="insight-card__date">
                      <CalendarDays className="h-4 w-4" />
                      {formatArticleDate(article.published_at)}
                    </div>
                    <h3>
                      <Link href={`/insight/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p>{article.excerpt}</p>

                    <div className="insight-card__footer">
                      <span>{article.author}</span>
                      <Link href={`/insight/${article.slug}`} aria-label={`Baca ${article.title}`}>
                        Baca <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="insight-empty-state">
          <div>
            <Search className="h-7 w-7" />
          </div>
          <h3>Artikel belum ditemukan</h3>
          <p>Coba gunakan kata kunci yang lebih umum atau reset filter yang sedang aktif.</p>
          <button type="button" onClick={resetFilters}>
            Reset pencarian
          </button>
        </div>
      )}
    </div>
  )
}
