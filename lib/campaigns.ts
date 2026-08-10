export type CampaignStatus = "draft" | "scheduled" | "active" | "paused" | "expired"
export type TriggerType = "delay" | "scroll"
export type FrequencyType = "session" | "hours" | "once"

export type PopupCampaign = {
  id: string; internal_name: string; headline: string; description: string; image_url: string; image_alt: string
  primary_cta_label: string; primary_cta_url: string; secondary_cta_label: string | null; secondary_cta_url: string | null
  status: CampaignStatus; start_at: string | null; end_at: string | null; timezone: string; trigger_type: TriggerType
  delay_seconds: number; scroll_percentage: number; frequency_type: FrequencyType; frequency_value: number
  included_paths: string[]; excluded_paths: string[]; device_scope: "all" | "desktop" | "mobile"
  language_scope: "all" | "id" | "en"; priority: number; is_dismissible: boolean; dismiss_duration_hours: number
  open_in_new_tab: boolean; theme: "auto" | "light" | "dark"; poster_clickable: boolean
  created_at: string; updated_at: string
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")
const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
const headers = () => ({ apikey: key || "", "Content-Type": "application/json", ...(key && !key.startsWith("sb_secret_") ? { Authorization: `Bearer ${key}` } : {}) })

export function normalizeCampaign(raw: Partial<PopupCampaign>) {
  const strings = (value: unknown) => Array.isArray(value) ? value.map(String).map(v => v.trim()).filter(Boolean) : []
  return {
    internal_name: String(raw.internal_name || "").trim(), headline: String(raw.headline || "").trim(), description: String(raw.description || "").trim(),
    image_url: String(raw.image_url || "").trim(), image_alt: String(raw.image_alt || "").trim(), primary_cta_label: String(raw.primary_cta_label || "").trim(),
    primary_cta_url: String(raw.primary_cta_url || "").trim(), secondary_cta_label: String(raw.secondary_cta_label || "").trim() || null,
    secondary_cta_url: String(raw.secondary_cta_url || "").trim() || null, status: (["draft","scheduled","active","paused","expired"].includes(String(raw.status)) ? raw.status : "draft") as CampaignStatus,
    start_at: raw.start_at || null, end_at: raw.end_at || null, timezone: "Asia/Jakarta", trigger_type: raw.trigger_type === "scroll" ? "scroll" as const : "delay" as const,
    delay_seconds: Math.max(0, Number(raw.delay_seconds) || 6), scroll_percentage: Math.min(100, Math.max(1, Number(raw.scroll_percentage) || 35)),
    frequency_type: (["session","hours","once"].includes(String(raw.frequency_type)) ? raw.frequency_type : "hours") as FrequencyType,
    frequency_value: Math.max(1, Number(raw.frequency_value) || 24), included_paths: strings(raw.included_paths), excluded_paths: strings(raw.excluded_paths),
    device_scope: (["desktop","mobile"].includes(String(raw.device_scope)) ? raw.device_scope : "all") as PopupCampaign["device_scope"],
    language_scope: (["id","en"].includes(String(raw.language_scope)) ? raw.language_scope : "all") as PopupCampaign["language_scope"], priority: Number(raw.priority) || 0,
    is_dismissible: true, dismiss_duration_hours: Math.max(1, Number(raw.dismiss_duration_hours) || 24), open_in_new_tab: Boolean(raw.open_in_new_tab),
    theme: (["light","dark"].includes(String(raw.theme)) ? raw.theme : "auto") as PopupCampaign["theme"], poster_clickable: Boolean(raw.poster_clickable),
  }
}

export function validateCampaign(c: ReturnType<typeof normalizeCampaign>) {
  if (!c.internal_name || !c.headline || !c.description || !c.image_url || !c.image_alt || !c.primary_cta_label || !c.primary_cta_url) return "Nama, poster beserta alt text, headline, deskripsi, dan CTA utama wajib diisi."
  if ((c.status === "scheduled" || c.status === "active") && (!c.start_at || !c.end_at)) return "Campaign terjadwal/aktif wajib memiliki waktu mulai dan selesai."
  if (c.start_at && c.end_at && new Date(c.end_at) <= new Date(c.start_at)) return "Waktu selesai harus setelah waktu mulai."
  return null
}

export async function campaignRequest(method: "GET"|"POST"|"PATCH"|"DELETE", payload?: unknown, id?: string) {
  if (!url || !key) return { ok: false, status: 503, message: "Database CMS belum dikonfigurasi." }
  const query = method === "GET" ? "?select=*&order=priority.desc,updated_at.desc" : id ? `?id=eq.${encodeURIComponent(id)}` : ""
  try {
    const response = await fetch(`${url}/rest/v1/cms_popup_campaigns${query}`, { method, headers: { ...headers(), Prefer: method === "DELETE" ? "return=minimal" : "return=representation" }, body: payload ? JSON.stringify(payload) : undefined, cache: "no-store" })
    const data = response.status === 204 ? null : await response.json().catch(() => null)
    return response.ok ? { ok: true, status: response.status, data } : { ok: false, status: response.status, message: data?.message || data?.details || "Operasi campaign gagal." }
  } catch { return { ok: false, status: 500, message: "CMS tidak dapat terhubung ke database." } }
}

export async function getCampaigns(): Promise<PopupCampaign[]> { const r = await campaignRequest("GET"); return r.ok ? r.data as PopupCampaign[] : [] }
