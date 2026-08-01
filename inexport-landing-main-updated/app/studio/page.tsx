import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { ArticleStudio } from "@/components/studio/article-studio"
import { LoginForm } from "@/components/studio/login-form"
import { ThemeToggle } from "@/components/theme-toggle"
import { getAllArticlesForStudio, isCmsDatabaseConfigured } from "@/lib/articles"
import { CMS_COOKIE_NAME, isCmsAuthConfigured, verifyCmsSession } from "@/lib/cms-auth"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({ title: "Content Studio", description: "Area pengelolaan konten INEXPORT.", path: "/studio", noIndex: true })

export default async function StudioPage() {
  const loggedIn = verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value)
  const articles = loggedIn ? await getAllArticlesForStudio() : []

  return (
    <main className="min-h-screen bg-muted/30">
      <header className="border-b bg-background/90 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"><Link href="/" className="inline-flex items-center gap-2 text-sm font-bold"><ArrowLeft className="h-4 w-4" />INEXPORT</Link><ThemeToggle /></div></header>
      <section className="mx-auto max-w-3xl px-4 pt-14 text-center sm:px-6"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#BC1824]">INEXPORT CMS</p><h1 className="mt-4 text-4xl font-black tracking-tight">Content Studio</h1><p className="mt-4 text-muted-foreground">Kelola Insight, Panduan, dan Berita tanpa mengubah struktur website.</p></section>
      {loggedIn ? <ArticleStudio initialArticles={articles} databaseConfigured={isCmsDatabaseConfigured()} /> : <LoginForm configured={isCmsAuthConfigured()} />}
    </main>
  )
}
