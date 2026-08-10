import { hasMeaningfulArticleContent, looksLikeArticleHtml, sanitizeArticleHtml } from "@/lib/article-html"

export type ArticleCategory = "Insight" | "Berita" | "Panduan"
export type ArticleStatus = "draft" | "published"
export type ArticleBodyFormat = "markdown" | "html"

export type Article = {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  body_format: ArticleBodyFormat
  category: ArticleCategory
  cover_image: string | null
  cover_image_alt: string
  author: string
  reviewer: string | null
  tags: string[]
  status: ArticleStatus
  featured: boolean
  meta_title: string
  meta_description: string
  focus_keyword: string
  canonical_url: string | null
  seo_noindex: boolean
  published_at: string | null
  updated_at: string
  created_at: string
}

export type ArticleInput = Omit<Article, "id" | "created_at" | "updated_at">

type RawArticle = Partial<Article> & Pick<Article, "id" | "slug" | "title" | "excerpt" | "body" | "category" | "author" | "status" | "featured" | "published_at" | "updated_at" | "created_at">

function cleanCanonicalUrl(value: unknown) {
  const raw = String(value || "").trim()
  if (!raw) return null
  try {
    const url = new URL(raw)
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null
  } catch {
    return null
  }
}

function hydrateArticle(article: RawArticle): Article {
  return {
    ...article,
    body_format: article.body_format === "html" || looksLikeArticleHtml(article.body) ? "html" : "markdown",
    cover_image: article.cover_image || null,
    cover_image_alt: article.cover_image_alt || article.title || "",
    reviewer: article.reviewer || null,
    tags: Array.isArray(article.tags) ? article.tags : [],
    meta_title: article.meta_title || article.title || "",
    meta_description: article.meta_description || article.excerpt || "",
    focus_keyword: article.focus_keyword || "",
    canonical_url: article.canonical_url || null,
    seo_noindex: Boolean(article.seo_noindex),
  }
}

export function normalizeArticle(body: Partial<ArticleInput>) {
  const slug = String(body.slug || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
  const status: ArticleStatus = body.status === "published" ? "published" : "draft"
  const rawBody = String(body.body || "")
  const bodyFormat: ArticleBodyFormat = body.body_format === "html" || looksLikeArticleHtml(rawBody) ? "html" : "markdown"
  const normalizedBody = bodyFormat === "html" ? sanitizeArticleHtml(rawBody) : rawBody.trim()

  return {
    slug,
    title: String(body.title || "").trim(),
    excerpt: String(body.excerpt || "").trim(),
    body: normalizedBody,
    body_format: bodyFormat,
    category: (["Insight", "Berita", "Panduan"].includes(String(body.category)) ? body.category : "Insight") as ArticleCategory,
    cover_image: body.cover_image ? String(body.cover_image).trim() : null,
    cover_image_alt: String(body.cover_image_alt || "").trim(),
    author: String(body.author || "Tim INEXPORT").trim(),
    reviewer: body.reviewer ? String(body.reviewer).trim() : null,
    tags: Array.isArray(body.tags) ? [...new Set(body.tags.map(String).map((tag) => tag.trim()).filter(Boolean))] : [],
    status,
    featured: Boolean(body.featured),
    meta_title: String(body.meta_title || body.title || "").trim(),
    meta_description: String(body.meta_description || body.excerpt || "").trim(),
    focus_keyword: String(body.focus_keyword || "").trim(),
    canonical_url: cleanCanonicalUrl(body.canonical_url),
    seo_noindex: Boolean(body.seo_noindex),
    published_at: status === "published" ? body.published_at || new Date().toISOString() : null,
  }
}

export function validateArticleInput(article: ReturnType<typeof normalizeArticle>) {
  if (!article.title || !article.slug || !article.excerpt || !hasMeaningfulArticleContent(article.body, article.body_format)) {
    return "Judul, slug, ringkasan, dan isi artikel wajib diisi."
  }
  if (article.title.length > 120) return "Judul maksimal 120 karakter."
  if (article.meta_title.length > 70) return "SEO title maksimal 70 karakter."
  if (article.meta_description.length > 180) return "Meta description maksimal 180 karakter."
  if (article.cover_image && !article.cover_image_alt) return "Alt text featured image wajib diisi."
  return null
}

export const seedArticles: Article[] = [
  hydrateArticle({
    id: "seed-1",
    slug: "checklist-kesiapan-ekspor-untuk-bisnis-indonesia",
    title: "Checklist Kesiapan Ekspor untuk Bisnis Indonesia",
    excerpt: "Mulai dari profil bisnis, informasi produk, kapasitas, pricing, hingga dokumen awal yang perlu disiapkan sebelum mencari buyer.",
    body: `## Mulai dari kesiapan yang dapat dibuktikan\n\nKesiapan ekspor bukan satu sertifikat atau satu skor. Kesiapan terbentuk dari informasi bisnis yang konsisten, kemampuan memenuhi permintaan, dan dokumen yang mendukung komunikasi dengan buyer.\n\n## Checklist awal supplier\n\n- Lengkapi profil perusahaan dan PIC yang dapat dihubungi.\n- Pastikan informasi produk memuat spesifikasi, kapasitas, MOQ, dan lead time.\n- Susun struktur pricing dan batas negosiasi internal.\n- Siapkan foto produk serta dokumen yang boleh dibagikan.\n- Tentukan pihak yang bertanggung jawab merespons inquiry.\n\n## Gunakan checklist sebagai rencana perbaikan\n\nTandai bagian yang belum siap, tentukan pemilik tindakan, dan perbarui informasi sebelum mengirim quotation. Di INEXPORT, langkah ini terhubung dengan Export Readiness dan rekomendasi pembelajaran.`,
    body_format: "markdown",
    category: "Panduan",
    cover_image: "/images/export/16-packaging-compliance.webp",
    cover_image_alt: "Tim supplier menyiapkan packaging dan dokumen ekspor",
    author: "Tim INEXPORT",
    reviewer: null,
    tags: ["export readiness", "supplier", "checklist"],
    status: "published",
    featured: true,
    meta_title: "Checklist Kesiapan Ekspor untuk Bisnis Indonesia",
    meta_description: "Checklist praktis untuk menyiapkan profil bisnis, produk, kapasitas, pricing, dan dokumen sebelum mulai mencari buyer ekspor.",
    focus_keyword: "kesiapan ekspor",
    canonical_url: null,
    seo_noindex: false,
    published_at: "2026-08-01T02:00:00.000Z",
    updated_at: "2026-08-01T02:00:00.000Z",
    created_at: "2026-08-01T02:00:00.000Z",
  }),
  hydrateArticle({
    id: "seed-2",
    slug: "perbedaan-rfq-dan-quotation-dalam-sourcing-b2b",
    title: "Perbedaan RFQ dan Quotation dalam Sourcing B2B",
    excerpt: "RFQ menyusun kebutuhan buyer, sedangkan quotation menjadi respons komersial supplier. Keduanya perlu konteks yang jelas.",
    body: `## RFQ berasal dari kebutuhan buyer\n\nRequest for Quotation atau RFQ merangkum produk, spesifikasi, volume, target waktu, dan informasi lain yang dibutuhkan buyer sebelum meminta penawaran.\n\n## Quotation adalah respons supplier\n\nQuotation menjelaskan harga, MOQ, lead time, terms, masa berlaku penawaran, dan catatan komersial lain yang relevan.\n\n## Mengapa keduanya perlu dipisahkan\n\n- Buyer dapat membandingkan respons terhadap kebutuhan yang sama.\n- Supplier memahami konteks sebelum menghitung harga.\n- Negosiasi memiliki titik awal yang terdokumentasi.\n- Perubahan kebutuhan dan penawaran lebih mudah dilacak.`,
    body_format: "markdown",
    category: "Insight",
    cover_image: "/images/export/08-meeting-buyer-global.webp",
    cover_image_alt: "Buyer membahas kebutuhan produk dengan supplier",
    author: "Tim INEXPORT",
    reviewer: null,
    tags: ["RFQ", "quotation", "buyer sourcing"],
    status: "published",
    featured: true,
    meta_title: "Perbedaan RFQ dan Quotation dalam Sourcing B2B",
    meta_description: "Pelajari fungsi RFQ dan quotation dalam sourcing B2B agar kebutuhan buyer dan penawaran supplier terdokumentasi dengan jelas.",
    focus_keyword: "RFQ dan quotation",
    canonical_url: null,
    seo_noindex: false,
    published_at: "2026-07-31T02:00:00.000Z",
    updated_at: "2026-07-31T02:00:00.000Z",
    created_at: "2026-07-31T02:00:00.000Z",
  }),
  hydrateArticle({
    id: "seed-3",
    slug: "academy-sebagai-bagian-dari-export-readiness",
    title: "Mengapa Academy Menjadi Bagian dari Export Readiness",
    excerpt: "Pembelajaran ekspor seharusnya menghasilkan perbaikan pada profil, produk, pricing, dokumen, dan komunikasi buyer.",
    body: `## Belajar bukan tujuan akhir\n\nCourse dan webinar menjadi berguna ketika pengetahuan diterapkan pada bisnis. Karena itu, Academy di INEXPORT ditempatkan sebagai pendukung Export Readiness.\n\n## Contoh tindakan setelah belajar\n\n- Memperbaiki profil perusahaan untuk buyer.\n- Menambahkan spesifikasi dan kapasitas pada produk.\n- Meninjau MOQ dan struktur pricing.\n- Mengenali dokumen yang perlu disiapkan.\n- Menyusun pertanyaan yang lebih spesifik untuk mentor.`,
    body_format: "markdown",
    category: "Insight",
    cover_image: "/images/export/07-dokumen-perdagangan.webp",
    cover_image_alt: "Pemeriksaan dokumen sebagai bagian kesiapan ekspor",
    author: "Tim INEXPORT",
    reviewer: null,
    tags: ["academy", "mentor", "readiness"],
    status: "published",
    featured: false,
    meta_title: "Academy sebagai Bagian dari Export Readiness",
    meta_description: "Mengapa pembelajaran ekspor harus terhubung dengan perbaikan profil, produk, pricing, dokumen, dan komunikasi buyer.",
    focus_keyword: "export readiness",
    canonical_url: null,
    seo_noindex: false,
    published_at: "2026-07-30T02:00:00.000Z",
    updated_at: "2026-07-30T02:00:00.000Z",
    created_at: "2026-07-30T02:00:00.000Z",
  }),
]

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServerKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY

export function isCmsDatabaseConfigured() {
  return Boolean(supabaseUrl && supabaseServerKey)
}

function headers(): Record<string, string> {
  if (!supabaseServerKey) return {}
  const requestHeaders: Record<string, string> = { apikey: supabaseServerKey, "Content-Type": "application/json" }
  if (!supabaseServerKey.startsWith("sb_secret_")) requestHeaders.Authorization = `Bearer ${supabaseServerKey}`
  return requestHeaders
}

async function queryArticles(query: string): Promise<Article[] | null> {
  if (!isCmsDatabaseConfigured()) return null
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cms_articles?${query}`, { headers: headers(), next: { revalidate: 300 } })
    if (!response.ok) {
      console.error("[CMS] Supabase article query failed", response.status, await response.text())
      return null
    }
    return ((await response.json()) as RawArticle[]).map(hydrateArticle)
  } catch {
    return null
  }
}

export async function getPublishedArticles(limit?: number): Promise<Article[]> {
  const limitQuery = limit ? `&limit=${limit}` : ""
  const remote = await queryArticles(`select=*&status=eq.published&order=published_at.desc.nullslast${limitQuery}`)
  if (remote) return remote
  console.error("[CMS] Published articles unavailable; returning an empty list instead of demo content.")
  return []
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const remote = await queryArticles(`select=*&slug=eq.${encodeURIComponent(slug)}&status=eq.published&limit=1`)
  if (remote) return remote[0] ?? null
  return null
}

export async function getAllArticlesForStudio(): Promise<Article[]> {
  if (!isCmsDatabaseConfigured()) return []
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cms_articles?select=*&order=updated_at.desc`, { headers: headers(), cache: "no-store" })
    if (!response.ok) {
      console.error("[CMS] Studio article query failed", response.status, await response.text())
      return []
    }
    return ((await response.json()) as RawArticle[]).map(hydrateArticle)
  } catch {
    return []
  }
}

export async function cmsArticleRequest(method: "POST" | "PATCH" | "DELETE", payload?: Record<string, unknown>, id?: string) {
  if (!isCmsDatabaseConfigured()) return { ok: false, status: 503, message: "Database CMS belum dikonfigurasi." }
  const filter = id ? `?id=eq.${encodeURIComponent(id)}` : ""
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cms_articles${filter}`, {
      method,
      headers: { ...headers(), Prefer: method === "DELETE" ? "return=minimal" : "return=representation" },
      body: payload ? JSON.stringify(payload) : undefined,
      cache: "no-store",
    })
    const result = response.status === 204 ? null : await response.json().catch(() => null)
    if (!response.ok) return { ok: false, status: response.status, message: result?.message || result?.details || "Perubahan artikel gagal disimpan." }
    return { ok: true, status: response.status, data: result }
  } catch {
    return { ok: false, status: 500, message: "CMS tidak dapat terhubung ke database." }
  }
}

export function formatArticleDate(date: string | null) {
  if (!date) return "Belum dipublikasikan"
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(date))
}
