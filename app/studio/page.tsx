import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { cookies } from "next/headers"
import { ArrowLeft, ShieldCheck } from "lucide-react"

import { ArticleStudio } from "@/components/studio/article-studio"
import { CampaignStudio } from "@/components/studio/campaign-studio"
import { LoginForm } from "@/components/studio/login-form"
import { ThemeToggle } from "@/components/theme-toggle"
import { getAllArticlesForStudio, isCmsDatabaseConfigured } from "@/lib/articles"
import { getCampaigns } from "@/lib/campaigns"
import { CMS_COOKIE_NAME, isCmsAuthConfigured, verifyCmsSession } from "@/lib/cms-auth"
import { createPageMetadata } from "@/lib/seo"

import "./studio-page.css"

export const metadata: Metadata = createPageMetadata({
  title: "Content Studio",
  description: "Editorial CMS internal untuk artikel, insight, panduan, dan berita INEXPORT.",
  path: "/studio",
  noIndex: true,
})

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ module?: string }> }) {
  const loggedIn = verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value)
  const activeModule = (await searchParams).module === "campaigns" ? "campaigns" : "articles"
  const [articles, campaigns] = loggedIn ? await Promise.all([getAllArticlesForStudio(), getCampaigns()]) : [[], []]

  return (
    <div className="studio-page">
      <div className="studio-page__ambient studio-page__ambient--red" aria-hidden="true" />
      <div className="studio-page__ambient studio-page__ambient--orange" aria-hidden="true" />
      <div className="studio-page__grid" aria-hidden="true" />

      <header className="studio-header">
        <div className="studio-header__inner">
          <Link href="/" className="studio-header__brand" aria-label="Kembali ke INEXPORT">
            <ArrowLeft className="h-4 w-4" />
            <span className="studio-header__logo"><Image src="/inexportlogo.png" alt="INEXPORT" fill className="object-contain object-left" sizes="150px" /></span>
          </Link>
          <div className="studio-header__meta"><ShieldCheck className="h-4 w-4" /><span>Private editorial workspace</span></div>
          <ThemeToggle />
        </div>
      </header>

      <main className="studio-page__main">
        <section className="studio-page__intro">
          <span>INEXPORT CMS · Content Operations</span>
          <h1>Content Studio</h1>
          <p>Kelola artikel dan promosi website dari satu workspace privat.</p>
        </section>

        {loggedIn ? (
          <>
            <nav className="studio-module-nav" aria-label="Modul Content Studio">
              <Link href="/studio" className={activeModule === "articles" ? "is-active" : ""}>Artikel</Link>
              <Link href="/studio?module=campaigns" className={activeModule === "campaigns" ? "is-active" : ""}>Website Campaign</Link>
              <span title="Akan ditambahkan pada update berikutnya">Media Library · segera</span>
            </nav>
            {activeModule === "campaigns" ? <CampaignStudio initialCampaigns={campaigns} /> : <ArticleStudio initialArticles={articles} databaseConfigured={isCmsDatabaseConfigured()} />}
          </>
        ) : (
          <LoginForm configured={isCmsAuthConfigured()} />
        )}
      </main>
    </div>
  )
}
