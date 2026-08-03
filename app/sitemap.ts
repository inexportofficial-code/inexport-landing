import type { MetadataRoute } from "next"

import { getPublishedArticles } from "@/lib/articles"
import { SITE_URL } from "@/lib/seo"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", "/platform", "/export-academy", "/export-services", "/resources", "/insight", "/partners", "/about-us", "/contact"]
  const pages: MetadataRoute.Sitemap = routes.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: new Date("2026-08-01"), changeFrequency: path === "" ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }))
  const articles: MetadataRoute.Sitemap = (await getPublishedArticles()).map((article) => ({ url: `${SITE_URL}/insight/${article.slug}`, lastModified: new Date(article.updated_at), changeFrequency: "monthly", priority: 0.6 }))
  return [...pages, ...articles]
}
