"use client"

import { useMemo, useState } from "react"
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FilePenLine,
  FileText,
  Globe2,
  LogOut,
  Pencil,
  Plus,
  Search,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react"

import { MediaUploader } from "@/components/studio/media-uploader"
import { RichTextEditor } from "@/components/studio/rich-text-editor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { Article, ArticleBodyFormat, ArticleCategory, ArticleStatus } from "@/lib/articles"
import { formatArticleDate } from "@/lib/articles"

type Draft = {
  id?: string
  title: string
  slug: string
  excerpt: string
  body: string
  body_format: ArticleBodyFormat
  category: ArticleCategory
  cover_image: string
  cover_image_alt: string
  author: string
  reviewer: string
  tags: string
  status: ArticleStatus
  featured: boolean
  meta_title: string
  meta_description: string
  focus_keyword: string
  canonical_url: string
  seo_noindex: boolean
  published_at: string | null
}

const emptyDraft: Draft = {
  title: "",
  slug: "",
  excerpt: "",
  body: "<p><br></p>",
  body_format: "html",
  category: "Insight",
  cover_image: "",
  cover_image_alt: "",
  author: "Tim INEXPORT",
  reviewer: "",
  tags: "",
  status: "draft",
  featured: false,
  meta_title: "",
  meta_description: "",
  focus_keyword: "",
  canonical_url: "",
  seo_noindex: false,
  published_at: null,
}

function toDraft(article: Article): Draft {
  return {
    ...article,
    cover_image: article.cover_image || "",
    cover_image_alt: article.cover_image_alt || "",
    reviewer: article.reviewer || "",
    tags: article.tags.join(", "),
    canonical_url: article.canonical_url || "",
  }
}

function draftPayload(draft: Draft, status: ArticleStatus) {
  return {
    ...draft,
    status,
    tags: draft.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    meta_title: draft.meta_title || draft.title,
    meta_description: draft.meta_description || draft.excerpt,
    published_at: status === "published" ? draft.published_at : null,
  }
}

function countPublished(articles: Article[]) {
  return articles.filter((article) => article.status === "published").length
}

export function ArticleStudio({ initialArticles, databaseConfigured }: { initialArticles: Article[]; databaseConfigured: boolean }) {
  const [articles, setArticles] = useState(initialArticles)
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [message, setMessage] = useState("")
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | ArticleStatus>("all")
  const [categoryFilter, setCategoryFilter] = useState<"all" | ArticleCategory>("all")

  const sorted = useMemo(() => [...articles].sort((a, b) => b.updated_at.localeCompare(a.updated_at)), [articles])
  const filtered = useMemo(() => sorted.filter((article) => {
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${article.title} ${article.slug} ${article.tags.join(" ")}`.toLowerCase().includes(query)
    const matchesStatus = statusFilter === "all" || article.status === statusFilter
    const matchesCategory = categoryFilter === "all" || article.category === categoryFilter
    return matchesSearch && matchesStatus && matchesCategory
  }), [sorted, search, statusFilter, categoryFilter])

  const seoChecks = useMemo(() => {
    const keyword = draft.focus_keyword.trim().toLowerCase()
    const metaTitle = (draft.meta_title || draft.title).trim()
    const metaDescription = (draft.meta_description || draft.excerpt).trim()
    return [
      { label: "SEO title 30–60 karakter", pass: metaTitle.length >= 30 && metaTitle.length <= 60 },
      { label: "Meta description 120–160 karakter", pass: metaDescription.length >= 120 && metaDescription.length <= 160 },
      { label: "Slug ringkas dan terbaca", pass: draft.slug.length >= 3 && draft.slug.length <= 75 },
      { label: "Featured image memiliki alt text", pass: !draft.cover_image || Boolean(draft.cover_image_alt.trim()) },
      { label: "Focus keyword ada di title atau slug", pass: !keyword || draft.title.toLowerCase().includes(keyword) || draft.slug.includes(keyword.replace(/\s+/g, "-")) },
    ]
  }, [draft])

  function update<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function titleChanged(title: string) {
    const slug = title.toLowerCase().trim().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
    setDraft((current) => ({
      ...current,
      title,
      slug: current.id ? current.slug : slug,
      meta_title: current.meta_title === current.title || !current.meta_title ? title : current.meta_title,
    }))
  }

  function excerptChanged(excerpt: string) {
    setDraft((current) => ({
      ...current,
      excerpt,
      meta_description: current.meta_description === current.excerpt || !current.meta_description ? excerpt : current.meta_description,
    }))
  }

  async function refreshArticles() {
    const response = await fetch("/api/cms/articles", { cache: "no-store" })
    if (response.ok) setArticles(await response.json())
  }

  async function persist(status: ArticleStatus) {
    setSaving(true)
    setMessage("")
    const url = draft.id ? `/api/cms/articles/${draft.id}` : "/api/cms/articles"
    const response = await fetch(url, {
      method: draft.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draftPayload(draft, status)),
    })
    const result = await response.json().catch(() => ({}))
    if (response.ok) {
      await refreshArticles()
      setDraft(emptyDraft)
      setMessage(status === "published" ? "Artikel berhasil dipublikasikan." : "Draft berhasil disimpan.")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      setMessage(result.message || "Artikel gagal disimpan.")
    }
    setSaving(false)
  }

  async function remove(article: Article) {
    if (!window.confirm(`Hapus artikel “${article.title}”? Tindakan ini tidak dapat dibatalkan.`)) return
    const response = await fetch(`/api/cms/articles/${article.id}`, { method: "DELETE" })
    const result = await response.json().catch(() => ({}))
    if (response.ok) {
      setArticles((current) => current.filter((item) => item.id !== article.id))
      if (draft.id === article.id) setDraft(emptyDraft)
      setMessage("Artikel berhasil dihapus.")
    } else setMessage(result.message || "Artikel gagal dihapus.")
  }

  async function changeStatus(article: Article, status: ArticleStatus) {
    const response = await fetch(`/api/cms/articles/${article.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...article, status }),
    })
    if (response.ok) {
      await refreshArticles()
      setMessage(status === "published" ? "Artikel dipublikasikan." : "Artikel dikembalikan ke draft.")
    } else setMessage("Status artikel gagal diubah.")
  }

  async function logout() {
    await fetch("/api/cms/logout", { method: "POST" })
    window.location.reload()
  }

  function editArticle(article: Article) {
    setDraft(toDraft(article))
    setMessage(`Mengedit: ${article.title}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="studio-app">
      <section className="studio-dashboard-header">
        <div>
          <span className="studio-kicker"><Sparkles className="h-4 w-4" />Editorial workspace</span>
          <h2>Kelola artikel yang siap dibaca dan ditemukan.</h2>
          <p>Tulis, optimalkan SEO, kelola media, simpan draft, lalu publikasikan dari satu workspace.</p>
        </div>
        <div className="studio-dashboard-header__actions">
          <Button variant="outline" asChild><a href="/insight" target="_blank">Lihat publik <ExternalLink className="ml-2 h-4 w-4" /></a></Button>
          <Button variant="outline" onClick={logout}>Keluar <LogOut className="ml-2 h-4 w-4" /></Button>
        </div>
      </section>

      <div className="studio-stat-strip" aria-label="Ringkasan artikel">
        <div><span>Total konten</span><strong>{articles.length}</strong></div>
        <div><span>Published</span><strong>{countPublished(articles)}</strong></div>
        <div><span>Draft</span><strong>{articles.length - countPublished(articles)}</strong></div>
        <div><span>Featured</span><strong>{articles.filter((article) => article.featured).length}</strong></div>
      </div>

      {!databaseConfigured ? <div className="studio-alert studio-alert--warning">Mode preview aktif. Jalankan migration CMS v2 dan konfigurasi Supabase agar penyimpanan serta upload media aktif.</div> : null}
      {message ? <div className="studio-alert" role="status">{message}</div> : null}

      <div className="studio-workspace">
        <main className="studio-editor-panel">
          <div className="studio-editor-panel__topbar">
            <div>
              <span>{draft.id ? "Editing article" : "New article"}</span>
              <h3>{draft.id ? draft.title || "Artikel tanpa judul" : "Buat artikel baru"}</h3>
            </div>
            {draft.id ? <Button type="button" variant="ghost" onClick={() => setDraft(emptyDraft)}><Plus className="mr-2 h-4 w-4" />Artikel baru</Button> : null}
          </div>

          <section className="studio-form-section studio-form-section--intro">
            <div className="studio-form-section__heading"><span>01</span><div><h4>Informasi utama</h4><p>Judul dan ringkasan akan terlihat pada halaman Insight & Berita.</p></div></div>
            <div className="studio-form-grid">
              <Field label="Judul artikel" wide hint={`${draft.title.length}/120`}><Input value={draft.title} onChange={(event) => titleChanged(event.target.value)} placeholder="Judul yang jelas, spesifik, dan menarik" maxLength={120} /></Field>
              <Field label="Slug URL" wide prefix="inexport.id/insight/"><Input value={draft.slug} onChange={(event) => update("slug", event.target.value)} placeholder="judul-artikel" /></Field>
              <Field label="Kategori"><select value={draft.category} onChange={(event) => update("category", event.target.value as ArticleCategory)}><option>Insight</option><option>Berita</option><option>Panduan</option></select></Field>
              <Field label="Penulis"><Input value={draft.author} onChange={(event) => update("author", event.target.value)} /></Field>
              <Field label="Reviewer"><Input value={draft.reviewer} onChange={(event) => update("reviewer", event.target.value)} placeholder="Opsional" /></Field>
              <Field label="Tags" hint="Pisahkan dengan koma"><Input value={draft.tags} onChange={(event) => update("tags", event.target.value)} placeholder="ekspor, buyer, readiness" /></Field>
              <Field label="Ringkasan artikel" wide hint={`${draft.excerpt.length}/240`}><Textarea value={draft.excerpt} onChange={(event) => excerptChanged(event.target.value)} rows={4} maxLength={240} placeholder="Ringkasan singkat yang menjelaskan manfaat artikel" /></Field>
            </div>
          </section>

          <section className="studio-form-section">
            <div className="studio-form-section__heading"><span>02</span><div><h4>Featured image</h4><p>Gambar utama untuk listing artikel, halaman detail, dan social sharing.</p></div></div>
            <MediaUploader value={draft.cover_image} alt={draft.cover_image_alt} onValueChange={(value) => update("cover_image", value)} onAltChange={(value) => update("cover_image_alt", value)} />
          </section>

          <section className="studio-form-section studio-form-section--editor">
            <div className="studio-form-section__heading"><span>03</span><div><h4>Isi artikel</h4><p>Gunakan editor visual atau mode HTML untuk menyusun heading, paragraf, list, quote, link, tabel, dan gambar.</p></div></div>
            <RichTextEditor
              value={draft.body}
              onChange={(value) => update("body", value)}
              onFormatChange={() => update("body_format", "html")}
            />
          </section>

          <section className="studio-form-section studio-form-section--seo">
            <div className="studio-form-section__heading"><span>04</span><div><h4>SEO & distribusi</h4><p>Kontrol informasi yang ditampilkan Google dan saat artikel dibagikan.</p></div></div>
            <div className="studio-seo-layout">
              <div className="studio-form-grid">
                <Field label="SEO title" wide hint={`${(draft.meta_title || draft.title).length}/60`}><Input value={draft.meta_title} onChange={(event) => update("meta_title", event.target.value)} placeholder={draft.title || "SEO title"} maxLength={70} /></Field>
                <Field label="Meta description" wide hint={`${(draft.meta_description || draft.excerpt).length}/160`}><Textarea value={draft.meta_description} onChange={(event) => update("meta_description", event.target.value)} rows={4} placeholder={draft.excerpt || "Deskripsi untuk hasil pencarian Google"} maxLength={180} /></Field>
                <Field label="Focus keyword"><Input value={draft.focus_keyword} onChange={(event) => update("focus_keyword", event.target.value)} placeholder="contoh: kesiapan ekspor" /></Field>
                <Field label="Canonical URL"><Input value={draft.canonical_url} onChange={(event) => update("canonical_url", event.target.value)} placeholder="Kosongkan jika memakai URL artikel ini" /></Field>
              </div>

              <div className="studio-seo-preview">
                <span>Google preview</span>
                <small>www.inexport.id › insight › {draft.slug || "slug-artikel"}</small>
                <strong>{draft.meta_title || draft.title || "SEO title artikel"}</strong>
                <p>{draft.meta_description || draft.excerpt || "Meta description akan tampil di sini."}</p>
                <div className="studio-seo-checks">
                  {seoChecks.map((check) => <div key={check.label} className={check.pass ? "is-pass" : ""}><CheckCircle2 className="h-4 w-4" /><span>{check.label}</span></div>)}
                </div>
              </div>
            </div>

            <div className="studio-publishing-options">
              <label><input type="checkbox" checked={draft.featured} onChange={(event) => update("featured", event.target.checked)} /><span><strong>Artikel pilihan</strong><small>Tampilkan sebagai featured content.</small></span></label>
              <label><input type="checkbox" checked={draft.seo_noindex} onChange={(event) => update("seo_noindex", event.target.checked)} /><span><strong>Noindex</strong><small>Jangan tampilkan artikel di mesin pencari.</small></span></label>
            </div>
          </section>

          <div className="studio-publish-bar">
            <div><span>Status saat ini</span><strong className={`studio-status studio-status--${draft.status}`}>{draft.id ? draft.status : "belum disimpan"}</strong></div>
            <div>
              <Button variant="outline" disabled={!databaseConfigured || saving} onClick={() => persist("draft")}><FilePenLine className="mr-2 h-4 w-4" />{saving ? "Menyimpan…" : "Simpan draft"}</Button>
              <Button disabled={!databaseConfigured || saving} onClick={() => persist("published")} className="studio-publish-button"><Send className="mr-2 h-4 w-4" />{saving ? "Memproses…" : "Publikasikan"}</Button>
            </div>
          </div>
        </main>

        <aside className="studio-library">
          <div className="studio-library__header">
            <div><span>Content library</span><h3>Daftar artikel</h3></div>
            <Button size="icon" variant="outline" onClick={() => setDraft(emptyDraft)} aria-label="Buat artikel baru"><Plus className="h-4 w-4" /></Button>
          </div>

          <label className="studio-library__search"><Search className="h-4 w-4" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari judul, slug, tag…" /></label>
          <div className="studio-library__filters">
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "all" | ArticleStatus)}><option value="all">Semua status</option><option value="published">Published</option><option value="draft">Draft</option></select>
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value as "all" | ArticleCategory)}><option value="all">Semua kategori</option><option>Insight</option><option>Berita</option><option>Panduan</option></select>
          </div>

          <div className="studio-library__list">
            {filtered.length ? filtered.map((article) => (
              <article key={article.id} className={draft.id === article.id ? "is-active" : ""}>
                <div className="studio-library__article-meta">
                  <span className={`studio-status studio-status--${article.status}`}>{article.status}</span>
                  <span>{article.category}</span>
                  {article.featured ? <span>Featured</span> : null}
                </div>
                <h4>{article.title}</h4>
                <p>{article.slug}</p>
                <small>{article.status === "published" ? formatArticleDate(article.published_at) : `Diperbarui ${formatArticleDate(article.updated_at)}`}</small>
                <div className="studio-library__article-actions">
                  <Button size="sm" variant="outline" onClick={() => editArticle(article)}><Pencil className="mr-1.5 h-3.5 w-3.5" />Edit</Button>
                  {article.status === "published" ? <Button size="sm" variant="ghost" onClick={() => changeStatus(article, "draft")}><FileText className="mr-1.5 h-3.5 w-3.5" />Draft</Button> : <Button size="sm" variant="ghost" onClick={() => changeStatus(article, "published")}><Globe2 className="mr-1.5 h-3.5 w-3.5" />Publish</Button>}
                  {article.status === "published" ? <Button size="icon" variant="ghost" asChild><a href={`/insight/${article.slug}`} target="_blank" aria-label="Lihat artikel"><ArrowUpRight className="h-4 w-4" /></a></Button> : null}
                  <Button size="icon" variant="ghost" className="text-[#BC1824]" onClick={() => remove(article)} disabled={article.id.startsWith("seed-")} aria-label="Hapus artikel"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </article>
            )) : <div className="studio-library__empty"><FileText className="h-7 w-7" /><strong>Artikel tidak ditemukan</strong><span>Ubah pencarian atau filter.</span></div>}
          </div>
        </aside>
      </div>
    </div>
  )
}

function Field({ label, wide, hint, prefix, children }: { label: string; wide?: boolean; hint?: string; prefix?: string; children: React.ReactNode }) {
  return (
    <label className={`studio-field ${wide ? "studio-field--wide" : ""}`}>
      <span>{label}{hint ? <small>{hint}</small> : null}</span>
      {prefix ? <small className="studio-field__prefix">{prefix}</small> : null}
      {children}
    </label>
  )
}
