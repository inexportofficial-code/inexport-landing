import { NextResponse } from "next/server"

import {
  CMS_COOKIE_NAME,
  cmsCookieOptions,
  createCmsSession,
  isCmsAuthConfigured,
  isValidCmsPassword,
} from "@/lib/cms-auth"

export async function POST(request: Request) {
  if (!isCmsAuthConfigured()) {
    return NextResponse.json({ message: "Akses Content Studio belum dikonfigurasi." }, { status: 503 })
  }

  const body = await request.json().catch(() => ({}))
  if (typeof body.password !== "string" || !isValidCmsPassword(body.password)) {
    return NextResponse.json({ message: "Password tidak sesuai." }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set(CMS_COOKIE_NAME, createCmsSession(), cmsCookieOptions)
  return response
}
