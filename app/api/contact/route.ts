import { createHash, randomBytes } from "node:crypto"

import { NextResponse } from "next/server"
import { z } from "zod"

const inquiryTypes = [
  "General Inquiry",
  "Export Consultation",
  "Partnership",
  "Media & Press",
  "Platform Support",
] as const

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(140).optional().default(""),
  inquiryType: z.enum(inquiryTypes),
  message: z.string().trim().min(20).max(4000),
  sourcePath: z.string().trim().max(240).optional().default("/contact"),
  website: z.string().max(0).optional().default(""),
})

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServerKey =
  process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY

function supabaseHeaders(): Record<string, string> {
  if (!supabaseServerKey) return {}

  const headers: Record<string, string> = {
    apikey: supabaseServerKey,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  }

  if (!supabaseServerKey.startsWith("sb_secret_")) {
    headers.Authorization = `Bearer ${supabaseServerKey}`
  }

  return headers
}

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"
}

function createReference() {
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("-", "")

  return `INX-${date}-${randomBytes(3).toString("hex").toUpperCase()}`
}

export async function POST(request: Request) {
  if (!supabaseUrl || !supabaseServerKey) {
    return NextResponse.json(
      { message: "Layanan contact belum terhubung ke database." },
      { status: 503 },
    )
  }

  const parsed = contactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Periksa kembali nama, email, jenis inquiry, dan isi pesan Anda." },
      { status: 400 },
    )
  }

  const ipHash = createHash("sha256").update(getClientIp(request)).digest("hex").slice(0, 32)
  const reference = createReference()
  const payload = {
    reference_code: reference,
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    company: parsed.data.company || null,
    inquiry_type: parsed.data.inquiryType,
    message: parsed.data.message,
    source_path: parsed.data.sourcePath.startsWith("/") ? parsed.data.sourcePath : "/contact",
    status: "new",
    ip_hash: ipHash,
    user_agent: request.headers.get("user-agent")?.slice(0, 500) || null,
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/contact_inquiries`, {
      method: "POST",
      headers: supabaseHeaders(),
      body: JSON.stringify(payload),
      cache: "no-store",
    })

    const result = await response.json().catch(() => null)
    if (!response.ok) {
      console.error("Contact inquiry insert failed", result)
      return NextResponse.json(
        { message: "Pesan belum dapat disimpan. Silakan coba kembali beberapa saat lagi." },
        { status: 500 },
      )
    }

    return NextResponse.json(
      {
        ok: true,
        reference,
        message: "Pesan berhasil diterima.",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Contact inquiry request failed", error)
    return NextResponse.json(
      { message: "Koneksi ke layanan contact sedang bermasalah. Silakan coba kembali." },
      { status: 500 },
    )
  }
}
