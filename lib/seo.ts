import type { Metadata } from "next"

export const SITE_URL = "https://www.inexport.id"
export const SITE_NAME = "INEXPORT"
export const SITE_TAGLINE = "From Local to Global"
export const DEFAULT_TITLE = `${SITE_NAME} – Platform Ekspor Indonesia | ${SITE_TAGLINE}`
export const DEFAULT_DESCRIPTION =
  "INEXPORT membantu supplier Indonesia menyiapkan ekspor, menemukan buyer, mengelola RFQ, negosiasi, dan progres transaksi dalam satu platform."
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
  absoluteTitle?: boolean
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
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonical = canonicalUrl || (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`)
  const resolvedTitle = absoluteTitle ? { absolute: title } : title

  return {
    title: resolvedTitle,
    description,
    alternates: {
      canonical,
      languages: {
        "id-ID": canonical,
        "x-default": canonical,
      },
    },
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "id_ID",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt || `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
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
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  }
}
