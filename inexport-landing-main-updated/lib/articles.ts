export type ArticleCategory = "Insight" | "Berita" | "Panduan"
export type ArticleStatus = "draft" | "published"

export type Article = {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  category: ArticleCategory
  cover_image: string | null
  author: string
  reviewer: string | null
  tags: string[]
  status: ArticleStatus
  featured: boolean
  published_at: string | null
  updated_at: string
  created_at: string
}

export type ArticleInput = Omit<Article, "id" | "created_at" | "updated_at">

export function normalizeArticle(body: Partial<ArticleInput>) {
  const slug = String(body.slug || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
  const status: ArticleStatus = body.status === "published" ? "published" : "draft"

  return {
    slug,
    title: String(body.title || "").trim(),
    excerpt: String(body.excerpt || "").trim(),
    body: String(body.body || "").trim(),
    category: (["Insight", "Berita", "Panduan"].includes(String(body.category)) ? body.category : "Insight") as ArticleCategory,
    cover_image: body.cover_image ? String(body.cover_image).trim() : null,
    author: String(body.author || "Tim INEXPORT").trim(),
    reviewer: body.reviewer ? String(body.reviewer).trim() : null,
    tags: Array.isArray(body.tags) ? body.tags.map(String).map((tag) => tag.trim()).filter(Boolean) : [],
    status,
    featured: Boolean(body.featured),
    published_at: status === "published" ? body.published_at || new Date().toISOString() : null,
  }
}

export const seedArticles: Article[] = [
  {
    id: "seed-1",
    slug: "checklist-kesiapan-ekspor-untuk-bisnis-indonesia",
    title: "Checklist Kesiapan Ekspor untuk Bisnis Indonesia",
    excerpt: "Mulai dari profil bisnis, informasi produk, kapasitas, pricing, hingga dokumen awal yang perlu disiapkan sebelum mencari buyer.",
    body: `## Mulai dari kesiapan yang dapat dibuktikan

Kesiapan ekspor bukan satu sertifikat atau satu skor. Kesiapan terbentuk dari informasi bisnis yang konsisten, kemampuan memenuhi permintaan, dan dokumen yang mendukung komunikasi dengan buyer.

## Checklist awal supplier

- Lengkapi profil perusahaan dan PIC yang dapat dihubungi.
- Pastikan informasi produk memuat spesifikasi, kapasitas, MOQ, dan lead time.
- Susun struktur pricing dan batas negosiasi internal.
- Siapkan foto produk serta dokumen yang boleh dibagikan.
- Tentukan pihak yang bertanggung jawab merespons inquiry.

## Gunakan checklist sebagai rencana perbaikan

Tandai bagian yang belum siap, tentukan pemilik tindakan, dan perbarui informasi sebelum mengirim quotation. Di INEXPORT, langkah ini terhubung dengan Export Readiness dan rekomendasi pembelajaran.`,
    category: "Panduan",
    cover_image: "/images/export/16-packaging-compliance.webp",
    author: "Tim INEXPORT",
    reviewer: null,
    tags: ["export readiness", "supplier", "checklist"],
    status: "published",
    featured: true,
    published_at: "2026-08-01T02:00:00.000Z",
    updated_at: "2026-08-01T02:00:00.000Z",
    created_at: "2026-08-01T02:00:00.000Z",
  },
  {
    id: "seed-2",
    slug: "perbedaan-rfq-dan-quotation-dalam-sourcing-b2b",
    title: "Perbedaan RFQ dan Quotation dalam Sourcing B2B",
    excerpt: "RFQ menyusun kebutuhan buyer, sedangkan quotation menjadi respons komersial supplier. Keduanya perlu konteks yang jelas.",
    body: `## RFQ berasal dari kebutuhan buyer

Request for Quotation atau RFQ merangkum produk, spesifikasi, volume, target waktu, dan informasi lain yang dibutuhkan buyer sebelum meminta penawaran.

## Quotation adalah respons supplier

Quotation menjelaskan harga, MOQ, lead time, terms, masa berlaku penawaran, dan catatan komersial lain yang relevan.

## Mengapa keduanya perlu dipisahkan

- Buyer dapat membandingkan respons terhadap kebutuhan yang sama.
- Supplier memahami konteks sebelum menghitung harga.
- Negosiasi memiliki titik awal yang terdokumentasi.
- Perubahan kebutuhan dan penawaran lebih mudah dilacak.

INEXPORT menggunakan RFQ Basket dan workspace negosiasi agar kebutuhan, penawaran, dan progres deal tidak terpisah.`,
    category: "Insight",
    cover_image: "/images/export/08-meeting-buyer-global.webp",
    author: "Tim INEXPORT",
    reviewer: null,
    tags: ["RFQ", "quotation", "buyer sourcing"],
    status: "published",
    featured: true,
    published_at: "2026-07-31T02:00:00.000Z",
    updated_at: "2026-07-31T02:00:00.000Z",
    created_at: "2026-07-31T02:00:00.000Z",
  },
  {
    id: "seed-3",
    slug: "academy-sebagai-bagian-dari-export-readiness",
    title: "Mengapa Academy Menjadi Bagian dari Export Readiness",
    excerpt: "Pembelajaran ekspor seharusnya menghasilkan perbaikan pada profil, produk, pricing, dokumen, dan komunikasi buyer.",
    body: `## Belajar bukan tujuan akhir

Course dan webinar menjadi berguna ketika pengetahuan diterapkan pada bisnis. Karena itu, Academy di INEXPORT ditempatkan sebagai pendukung Export Readiness.

## Contoh tindakan setelah belajar

- Memperbaiki profil perusahaan untuk buyer.
- Menambahkan spesifikasi dan kapasitas pada produk.
- Meninjau MOQ dan struktur pricing.
- Mengenali dokumen yang perlu disiapkan.
- Menyusun pertanyaan yang lebih spesifik untuk mentor.

Progress belajar membantu pengguna mengetahui materi yang sudah diselesaikan, sementara readiness membantu melihat tindakan bisnis yang masih perlu dikerjakan.`,
    category: "Insight",
    cover_image: "/images/export/07-dokumen-perdagangan.webp",
    author: "Tim INEXPORT",
    reviewer: null,
    tags: ["academy", "mentor", "readiness"],
    status: "published",
    featured: false,
    published_at: "2026-07-30T02:00:00.000Z",
    updated_at: "2026-07-30T02:00:00.000Z",
    created_at: "2026-07-30T02:00:00.000Z",
  },
]

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServerKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY

export function isCmsDatabaseConfigured() {
  return Boolean(supabaseUrl && supabaseServerKey)
}

function headers(): Record<string, string> {
  if (!supabaseServerKey) return {}

  const requestHeaders: Record<string, string> = {
    apikey: supabaseServerKey,
    "Content-Type": "application/json",
  }

  // Legacy service_role keys are JWTs and may be sent as Bearer tokens.
  // New sb_secret_* keys must only be sent through the apikey header.
  if (!supabaseServerKey.startsWith("sb_secret_")) {
    requestHeaders.Authorization = `Bearer ${supabaseServerKey}`
  }

  return requestHeaders
}

async function queryArticles(query: string): Promise<Article[] | null> {
  if (!isCmsDatabaseConfigured()) return null
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cms_articles?${query}`, {
      headers: headers(),
      next: { revalidate: 300 },
    })
    if (!response.ok) return null
    return (await response.json()) as Article[]
  } catch {
    return null
  }
}

export async function getPublishedArticles(limit?: number): Promise<Article[]> {
  const limitQuery = limit ? `&limit=${limit}` : ""
  const remote = await queryArticles(`select=*&status=eq.published&order=published_at.desc.nullslast${limitQuery}`)
  return remote ?? seedArticles.filter((article) => article.status === "published").slice(0, limit)
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const remote = await queryArticles(`select=*&slug=eq.${encodeURIComponent(slug)}&status=eq.published&limit=1`)
  if (remote) return remote[0] ?? null
  return seedArticles.find((article) => article.slug === slug && article.status === "published") ?? null
}

export async function getAllArticlesForStudio(): Promise<Article[]> {
  if (!isCmsDatabaseConfigured()) return seedArticles
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cms_articles?select=*&order=updated_at.desc`, {
      headers: headers(),
      cache: "no-store",
    })
    if (!response.ok) return seedArticles
    const remote = (await response.json()) as Article[]
    return remote
  } catch {
    return seedArticles
  }
}

export async function cmsArticleRequest(
  method: "POST" | "PATCH" | "DELETE",
  payload?: Record<string, unknown>,
  id?: string,
) {
  if (!isCmsDatabaseConfigured()) {
    return { ok: false, status: 503, message: "Database CMS belum dikonfigurasi." }
  }

  const filter = id ? `?id=eq.${encodeURIComponent(id)}` : ""
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cms_articles${filter}`, {
      method,
      headers: {
        ...headers(),
        Prefer: method === "DELETE" ? "return=minimal" : "return=representation",
      },
      body: payload ? JSON.stringify(payload) : undefined,
      cache: "no-store",
    })
    const result = response.status === 204 ? null : await response.json().catch(() => null)
    if (!response.ok) {
      const message = result?.message || result?.details || "Perubahan artikel gagal disimpan."
      return { ok: false, status: response.status, message }
    }
    return { ok: true, status: response.status, data: result }
  } catch {
    return { ok: false, status: 500, message: "CMS tidak dapat terhubung ke database." }
  }
}

export function formatArticleDate(date: string | null) {
  if (!date) return "Belum dipublikasikan"
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(date))
}
