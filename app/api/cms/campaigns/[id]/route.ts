import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { campaignRequest, normalizeCampaign, validateCampaign } from "@/lib/campaigns"
import { CMS_COOKIE_NAME, verifyCmsSession } from "@/lib/cms-auth"

async function authorized() { return verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value) }
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const campaign = normalizeCampaign(await request.json().catch(() => ({}))); const error = validateCampaign(campaign)
  if (error) return NextResponse.json({ message: error }, { status: 400 })
  const result = await campaignRequest("PATCH", campaign, (await params).id)
  return NextResponse.json(result.ok ? result.data : { message: result.message }, { status: result.ok ? 200 : result.status })
}
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const result = await campaignRequest("DELETE", undefined, (await params).id)
  return NextResponse.json(result.ok ? { ok: true } : { message: result.message }, { status: result.ok ? 200 : result.status })
}
