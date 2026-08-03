import { NextResponse } from "next/server"

import { CMS_COOKIE_NAME } from "@/lib/cms-auth"

export async function POST() {
  const response = NextResponse.json({ ok: true })
  response.cookies.set(CMS_COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 })
  return response
}
