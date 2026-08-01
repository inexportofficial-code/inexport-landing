import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { cmsArticleRequest, normalizeArticle } from "@/lib/articles"
import { CMS_COOKIE_NAME, verifyCmsSession } from "@/lib/cms-auth"

async function authorized() {
  return verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value)
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const article = normalizeArticle(await request.json().catch(() => ({})))
  if (!article.title || !article.slug || !article.excerpt || !article.body) {
    return NextResponse.json({ message: "Judul, slug, ringkasan, dan isi wajib diisi." }, { status: 400 })
  }
  const result = await cmsArticleRequest("PATCH", article, (await params).id)
  return NextResponse.json(result.ok ? result.data : { message: result.message }, { status: result.ok ? 200 : result.status })
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const result = await cmsArticleRequest("DELETE", undefined, (await params).id)
  return NextResponse.json(result.ok ? { ok: true } : { message: result.message }, { status: result.ok ? 200 : result.status })
}
