"use client"

import { useMemo, useState } from "react"
import { ExternalLink, LogOut, Pencil, Plus, Save, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { Article, ArticleCategory, ArticleStatus } from "@/lib/articles"

type Draft = {
  id?: string
  title: string
  slug: string
  excerpt: string
  body: string
  category: ArticleCategory
  author: string
  reviewer: string
  tags: string
  status: ArticleStatus
  featured: boolean
}

const emptyDraft: Draft = { title: "", slug: "", excerpt: "", body: "", category: "Insight", author: "Tim INEXPORT", reviewer: "", tags: "", status: "draft", featured: false }

function toDraft(article: Article): Draft {
  return { ...article, reviewer: article.reviewer || "", tags: article.tags.join(", ") }
}

export function ArticleStudio({ initialArticles, databaseConfigured }: { initialArticles: Article[]; databaseConfigured: boolean }) {
  const [articles, setArticles] = useState(initialArticles)
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [message, setMessage] = useState("")
  const [saving, setSaving] = useState(false)
  const sorted = useMemo(() => [...articles].sort((a, b) => b.updated_at.localeCompare(a.updated_at)), [articles])

  function update<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function titleChanged(title: string) {
    const slug = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
    setDraft((current) => ({ ...current, title, slug: current.id ? current.slug : slug }))
  }

  async function refreshArticles() {
    const response = await fetch("/api/cms/articles", { cache: "no-store" })
    if (response.ok) setArticles(await response.json())
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    setSaving(true)
    setMessage("")
    const url = draft.id ? `/api/cms/articles/${draft.id}` : "/api/cms/articles"
    const response = await fetch(url, {
      method: draft.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...draft, tags: draft.tags.split(",").map((tag) => tag.trim()).filter(Boolean) }),
    })
    const result = await response.json().catch(() => ({}))
    if (response.ok) {
      await refreshArticles()
      setDraft(emptyDraft)
      setMessage("Artikel berhasil disimpan.")
    } else setMessage(result.message || "Artikel gagal disimpan.")
    setSaving(false)
  }

  async function remove(article: Article) {
    if (!window.confirm(`Hapus artikel “${article.title}”?`)) return
    const response = await fetch(`/api/cms/articles/${article.id}`, { method: "DELETE" })
    if (response.ok) {
      setArticles((current) => current.filter((item) => item.id !== article.id))
      if (draft.id === article.id) setDraft(emptyDraft)
      setMessage("Artikel dihapus.")
    } else setMessage("Artikel gagal dihapus.")
  }

  async function logout() {
    await fetch("/api/cms/logout", { method: "POST" })
    window.location.reload()
  }

  return (
    <div className="mx-auto mt-10 max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-2xl font-bold">Kelola artikel</h2><p className="mt-1 text-sm text-muted-foreground">Tulis dengan Markdown sederhana: ## subjudul, - daftar, dan **tebal**.</p></div>
        <div className="flex gap-2"><Button variant="outline" asChild><a href="/insight" target="_blank">Lihat publik <ExternalLink className="ml-2 h-4 w-4" /></a></Button><Button variant="outline" onClick={logout}>Keluar <LogOut className="ml-2 h-4 w-4" /></Button></div>
      </div>
      {!databaseConfigured ? <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">Mode preview aktif. Artikel contoh dapat dilihat, tetapi penyimpanan baru aktif setelah Supabase dikonfigurasi sesuai CMS_SETUP.md.</div> : null}
      {message ? <div className="mt-6 rounded-xl border bg-card p-3 text-sm" role="status">{message}</div> : null}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form onSubmit={save} className="rounded-[2rem] border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between"><h3 className="text-xl font-bold">{draft.id ? "Edit artikel" : "Artikel baru"}</h3>{draft.id ? <Button type="button" variant="ghost" onClick={() => setDraft(emptyDraft)}><Plus className="mr-2 h-4 w-4" />Artikel baru</Button> : null}</div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Judul" wide><Input value={draft.title} onChange={(event) => titleChanged(event.target.value)} required /></Field>
            <Field label="Slug" wide><Input value={draft.slug} onChange={(event) => update("slug", event.target.value)} required /></Field>
            <Field label="Kategori"><select value={draft.category} onChange={(event) => update("category", event.target.value as ArticleCategory)} className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"><option>Insight</option><option>Berita</option><option>Panduan</option></select></Field>
            <Field label="Status"><select value={draft.status} onChange={(event) => update("status", event.target.value as ArticleStatus)} className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"><option value="draft">Draft</option><option value="published">Published</option></select></Field>
            <Field label="Penulis"><Input value={draft.author} onChange={(event) => update("author", event.target.value)} required /></Field>
            <Field label="Reviewer"><Input value={draft.reviewer} onChange={(event) => update("reviewer", event.target.value)} /></Field>
            <Field label="Ringkasan" wide><Textarea value={draft.excerpt} onChange={(event) => update("excerpt", event.target.value)} rows={3} required /></Field>
            <Field label="Isi artikel" wide><Textarea value={draft.body} onChange={(event) => update("body", event.target.value)} rows={16} required className="font-mono text-sm" /></Field>
            <Field label="Tags, pisahkan dengan koma" wide><Input value={draft.tags} onChange={(event) => update("tags", event.target.value)} /></Field>
          </div>
          <label className="mt-5 flex items-center gap-3 text-sm font-semibold"><input type="checkbox" checked={draft.featured} onChange={(event) => update("featured", event.target.checked)} className="h-4 w-4 accent-[#BC1824]" />Tampilkan sebagai artikel pilihan</label>
          <Button type="submit" disabled={!databaseConfigured || saving} className="gradient-primary mt-6 border-0 text-white"><Save className="mr-2 h-4 w-4" />{saving ? "Menyimpan…" : "Simpan artikel"}</Button>
        </form>
        <aside className="space-y-3">
          {sorted.map((article) => <div key={article.id} className="rounded-2xl border bg-card p-4"><div className="flex items-center justify-between gap-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${article.status === "published" ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>{article.status}</span><span className="text-xs text-muted-foreground">{article.category}</span></div><h3 className="mt-3 text-sm font-bold leading-5">{article.title}</h3><div className="mt-4 flex gap-2"><Button size="sm" variant="outline" onClick={() => setDraft(toDraft(article))}><Pencil className="mr-1.5 h-3.5 w-3.5" />Edit</Button><Button size="sm" variant="ghost" className="text-[#BC1824]" onClick={() => remove(article)} disabled={article.id.startsWith("seed-")}><Trash2 className="h-3.5 w-3.5" /><span className="sr-only">Hapus</span></Button></div></div>)}
        </aside>
      </div>
    </div>
  )
}

function Field({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return <label className={`space-y-2 text-sm font-semibold ${wide ? "sm:col-span-2" : ""}`}><span>{label}</span>{children}</label>
}
