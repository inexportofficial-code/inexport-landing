import { NextResponse } from "next/server"
import { campaignRequest, type PopupCampaign } from "@/lib/campaigns"

function pathMatches(path: string, pattern: string) { return pattern === "/" ? path === "/" : path === pattern || path.startsWith(`${pattern}/`) }
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") || "/"
  if (pathMatches(path, "/studio")) return NextResponse.json(null)
  const result = await campaignRequest("GET"); if (!result.ok) return NextResponse.json(null)
  const now = Date.now()
  const campaign = (result.data as PopupCampaign[]).find(c => c.status === "active" && (!c.start_at || new Date(c.start_at).getTime() <= now) && (!c.end_at || new Date(c.end_at).getTime() >= now) && (!c.excluded_paths.some(p => pathMatches(path, p))) && (!c.included_paths.length || c.included_paths.some(p => pathMatches(path, p))))
  return NextResponse.json(campaign || null, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" } })
}
