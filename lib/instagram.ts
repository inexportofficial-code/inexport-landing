export type InstagramMedia = {
  id: string
  caption?: string
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | string
  media_url?: string
  thumbnail_url?: string
  permalink: string
  timestamp: string
  username?: string
}

type InstagramResponse = {
  data?: InstagramMedia[]
}

export async function getInstagramMedia(limit = 6): Promise<InstagramMedia[]> {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN
  const userId = process.env.INSTAGRAM_USER_ID

  if (!accessToken || !userId) return []

  const apiVersion = process.env.INSTAGRAM_GRAPH_API_VERSION || "v26.0"
  const baseUrl = process.env.INSTAGRAM_GRAPH_BASE_URL || "https://graph.instagram.com"
  const endpoint = new URL(`${baseUrl.replace(/\/$/, "")}/${apiVersion}/${userId}/media`)

  endpoint.searchParams.set(
    "fields",
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,username",
  )
  endpoint.searchParams.set("limit", String(Math.min(Math.max(limit, 1), 12)))
  endpoint.searchParams.set("access_token", accessToken)

  try {
    const response = await fetch(endpoint, {
      next: { revalidate: 1800 },
      headers: { Accept: "application/json" },
    })

    if (!response.ok) return []

    const payload = (await response.json()) as InstagramResponse
    return (payload.data || []).filter(
      (item) => Boolean(item.permalink && (item.media_url || item.thumbnail_url)),
    )
  } catch {
    return []
  }
}
