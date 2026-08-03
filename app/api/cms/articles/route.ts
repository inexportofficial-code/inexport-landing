import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { cmsArticleRequest, getAllArticlesForStudio, normalizeArticle } from "@/lib/articles"
import { CMS_COOKIE_NAME, verifyCmsSession } from "@/lib/cms-auth"

async function authorized() {
  return verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value)
}

export async function GET() {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  return NextResponse.json(await getAllArticlesForStudio())
}

export async function POST(request: Request) {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const article = normalizeArticle(await request.json().catch(() => ({})))
  if (!article.title || !article.slug || !article.excerpt || !article.body) {
    return NextResponse.json({ message: "Judul, slug, ringkasan, dan isi wajib diisi." }, { status: 400 })
  }
  const result = await cmsArticleRequest("POST", article)
  return NextResponse.json(result.ok ? result.data : { message: result.message }, { status: result.ok ? 201 : result.status })
}
