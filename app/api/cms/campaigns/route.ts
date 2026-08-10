import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { campaignRequest, getCampaigns, normalizeCampaign, validateCampaign } from "@/lib/campaigns"
import { CMS_COOKIE_NAME, verifyCmsSession } from "@/lib/cms-auth"

async function authorized() { return verifyCmsSession((await cookies()).get(CMS_COOKIE_NAME)?.value) }
export async function GET() { return await authorized() ? NextResponse.json(await getCampaigns()) : NextResponse.json({ message: "Unauthorized" }, { status: 401 }) }
export async function POST(request: Request) {
  if (!(await authorized())) return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  const campaign = normalizeCampaign(await request.json().catch(() => ({})))
  const error = validateCampaign(campaign); if (error) return NextResponse.json({ message: error }, { status: 400 })
  const result = await campaignRequest("POST", campaign)
  return NextResponse.json(result.ok ? result.data : { message: result.message }, { status: result.ok ? 201 : result.status })
}
