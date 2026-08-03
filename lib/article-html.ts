const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
  "figure",
  "figcaption",
  "img",
  "hr",
  "code",
  "pre",
])

function safeUrl(value: string, kind: "link" | "image") {
  const trimmed = value.trim()
  if (!trimmed) return ""
  if (trimmed.startsWith("/")) return trimmed
  if (kind === "link" && (trimmed.startsWith("#") || trimmed.startsWith("mailto:") || trimmed.startsWith("tel:"))) return trimmed

  try {
    const url = new URL(trimmed)
    if (url.protocol === "https:" || url.protocol === "http:") return trimmed
  } catch {
    return ""
  }

  return ""
}

function escapeAttribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function readAttribute(source: string, name: string) {
  const expression = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i")
  const match = source.match(expression)
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? ""
}

export function sanitizeArticleHtml(input: string) {
  if (!input) return ""

  let html = input
    .replace(/<!--([\s\S]*?)-->/g, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|option)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|option)[^>]*\/?>/gi, "")
    .replace(/<div(?:\s[^>]*)?>/gi, "<p>")
    .replace(/<\/div>/gi, "</p>")

  html = html.replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (full, rawTag: string, rawAttributes: string) => {
    const tag = rawTag.toLowerCase()
    const closing = full.startsWith("</")
    if (!ALLOWED_TAGS.has(tag)) return ""
    if (closing) return `</${tag}>`

    if (tag === "a") {
      const href = safeUrl(readAttribute(rawAttributes, "href"), "link")
      const title = readAttribute(rawAttributes, "title")
      if (!href) return "<a>"
      return `<a href="${escapeAttribute(href)}"${title ? ` title="${escapeAttribute(title)}"` : ""} target="_blank" rel="noopener noreferrer">`
    }

    if (tag === "img") {
      const src = safeUrl(readAttribute(rawAttributes, "src"), "image")
      if (!src) return ""
      const alt = readAttribute(rawAttributes, "alt")
      const title = readAttribute(rawAttributes, "title")
      return `<img src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}"${title ? ` title="${escapeAttribute(title)}"` : ""} loading="lazy" />`
    }

    if (tag === "br" || tag === "hr") return `<${tag} />`
    return `<${tag}>`
  })

  return html
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript\s*:/gi, "")
    .trim()
}

export function articleHtmlToText(input: string) {
  return input
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>|<\/h[2-4]>|<\/li>|<\/blockquote>|<\/figcaption>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
}

export function hasMeaningfulArticleContent(input: string, format: "html" | "markdown") {
  if (format === "markdown") return input.trim().length > 0
  return articleHtmlToText(input).length > 0 || /<img\b/i.test(input)
}
