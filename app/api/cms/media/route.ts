import { randomUUID } from "node:crypto"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { CMS_COOKIE_NAME, verifyCmsSession } from "@/lib/cms-auth"

export const runtime = "nodejs"

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"])

function storageHeaders(contentType: string) {
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!key) return null

  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": contentType,
    "x-upsert": "false",
  }
  if (!key.startsWith("sb_secret_")) headers.Authorization = `Bearer ${key}`
  return headers
}

function safeFileName(name: string) {
  const dot = name.lastIndexOf(".")
  const extension = dot >= 0 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "") : "webp"
  const base = (dot >= 0 ? name.slice(0, dot) : name)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 64) || "image"
  return `${base}-${randomUUID().slice(0, 8)}.${extension || "webp"}`
}

export async function POST(request: Request) {
  const loggedIn = verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value)
  if (!loggedIn) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")
  const formData = await request.formData().catch(() => null)
  const file = formData?.get("file")
  const scope = formData?.get("scope") === "campaign" ? "campaign" : "article"
  const bucket = scope === "campaign" ? "cms-campaign-assets" : "cms-media"

  if (!supabaseUrl || !storageHeaders("application/octet-stream")) {
    return NextResponse.json({ message: "Supabase Storage belum dikonfigurasi." }, { status: 503 })
  }
  if (!(file instanceof File)) return NextResponse.json({ message: "File gambar tidak ditemukan." }, { status: 400 })
  if (!ALLOWED_TYPES.has(file.type)) return NextResponse.json({ message: "Format gambar harus JPG, PNG, WEBP, atau GIF." }, { status: 400 })
  if (file.size > MAX_FILE_SIZE) return NextResponse.json({ message: "Ukuran gambar maksimal 5 MB." }, { status: 400 })

  const now = new Date()
  const path = `${scope}s/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${safeFileName(file.name)}`
  const response = await fetch(`${supabaseUrl}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: storageHeaders(file.type)!,
    body: Buffer.from(await file.arrayBuffer()),
    cache: "no-store",
  })

  const result = await response.json().catch(() => null)
  if (!response.ok) {
    return NextResponse.json({ message: result?.message || result?.error || "Gambar gagal diunggah." }, { status: response.status })
  }

  return NextResponse.json({
    path,
    url: `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`,
    name: file.name,
    size: file.size,
    type: file.type,
  })
}
