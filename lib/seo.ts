import type { Metadata } from "next"

export const SITE_URL = "https://www.inexport.id"
export const SITE_NAME = "INEXPORT"
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`

type PageMetadataInput = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  canonicalUrl?: string
  type?: "website" | "article"
  noIndex?: boolean
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  canonicalUrl,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonical = canonicalUrl || (path === "/" ? SITE_URL : `${SITE_URL}${path}`)

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "id_ID",
      type,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt || `${title} — INEXPORT` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        },
  }
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  }
}
