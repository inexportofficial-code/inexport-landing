import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({})); const type = String(body.event_type || "")
  if (!body.campaign_id || !["impression","cta_click","dismiss"].includes(type)) return NextResponse.json({ message: "Invalid event" }, { status: 400 })
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, ""); const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return NextResponse.json({ ok: false }, { status: 503 })
  const headers: Record<string,string> = { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" }; if (!key.startsWith("sb_secret_")) headers.Authorization = `Bearer ${key}`
  const response = await fetch(`${url}/rest/v1/cms_popup_events`, { method: "POST", headers, body: JSON.stringify({ campaign_id: body.campaign_id, event_type: type, page_path: String(body.page_path || "/").slice(0,500), device: String(body.device || "unknown").slice(0,20) }) })
  return NextResponse.json({ ok: response.ok }, { status: response.ok ? 201 : 500 })
}
