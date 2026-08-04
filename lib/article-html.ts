const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "mark",
  "sub",
  "sup",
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
  "table",
  "caption",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
])

const ARTICLE_HTML_PATTERN = /<(?:p|h[1-4]|ul|ol|li|blockquote|figure|img|table|pre|hr|strong|em|a)\b[^>]*>/i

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

function decodeBasicEntities(value: string) {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
}

function stripTags(value: string) {
  return decodeBasicEntities(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
}

export function slugifyArticleHeading(value: string) {
  return stripTags(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80)
}

export function looksLikeArticleHtml(value: unknown) {
  return ARTICLE_HTML_PATTERN.test(String(value || "").trim())
}

export function sanitizeArticleHtml(input: string) {
  if (!input) return ""

  let html = input
    .replace(/<!--([\s\S]*?)-->/g, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|option|svg|canvas|video|audio)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|option|svg|canvas|video|audio)[^>]*\/?>/gi, "")
    .replace(/<h1(?:\s[^>]*)?>/gi, "<p>")
    .replace(/<\/h1>/gi, "</p>")
    .replace(/<(?:div|section|article|main|header|footer|aside)(?:\s[^>]*)?>/gi, "")
    .replace(/<\/(?:div|section|article|main|header|footer|aside)>/gi, "")

  html = html.replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (full, rawTag: string, rawAttributes: string) => {
    const tag = rawTag.toLowerCase()
    const closing = full.startsWith("</")
    if (!ALLOWED_TAGS.has(tag)) return ""
    if (closing) return `</${tag}>`

    if (tag === "a") {
      const href = safeUrl(readAttribute(rawAttributes, "href"), "link")
      const title = readAttribute(rawAttributes, "title")
      if (!href) return "<a>"
      const isHash = href.startsWith("#")
      return `<a href="${escapeAttribute(href)}"${title ? ` title="${escapeAttribute(title)}"` : ""}${isHash ? "" : ' target="_blank" rel="noopener noreferrer"'}>`
    }

    if (tag === "img") {
      const src = safeUrl(readAttribute(rawAttributes, "src"), "image")
      if (!src) return ""
      const alt = readAttribute(rawAttributes, "alt")
      const title = readAttribute(rawAttributes, "title")
      return `<img src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}"${title ? ` title="${escapeAttribute(title)}"` : ""} loading="lazy" />`
    }

    if (tag === "th" || tag === "td") {
      const colspan = readAttribute(rawAttributes, "colspan").replace(/[^0-9]/g, "")
      const rowspan = readAttribute(rawAttributes, "rowspan").replace(/[^0-9]/g, "")
      return `<${tag}${colspan ? ` colspan="${escapeAttribute(colspan)}"` : ""}${rowspan ? ` rowspan="${escapeAttribute(rowspan)}"` : ""}>`
    }

    if (tag === "br" || tag === "hr") return `<${tag} />`
    return `<${tag}>`
  })

  return html
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript\s*:/gi, "")
    .trim()
}

export function prepareArticleHtml(input: string) {
  const sanitized = sanitizeArticleHtml(input)
  const used = new Map<string, number>()

  return sanitized.replace(/<(h[2-4])>([\s\S]*?)<\/\1>/gi, (_full, tag: string, content: string) => {
    const base = slugifyArticleHeading(content) || "bagian-artikel"
    const count = used.get(base) ?? 0
    used.set(base, count + 1)
    const id = count ? `${base}-${count + 1}` : base
    return `<${tag.toLowerCase()} id="${escapeAttribute(id)}">${content}</${tag.toLowerCase()}>`
  })
}

export type ArticleHeading = {
  id: string
  text: string
  level: 2 | 3 | 4
}

export function getArticleHeadings(input: string, format: "html" | "markdown"): ArticleHeading[] {
  const used = new Map<string, number>()
  const headings: Array<{ text: string; level: 2 | 3 | 4 }> = []

  if (format === "html" || looksLikeArticleHtml(input)) {
    const sanitized = sanitizeArticleHtml(input)
    const expression = /<(h[2-4])>([\s\S]*?)<\/\1>/gi
    let match: RegExpExecArray | null
    while ((match = expression.exec(sanitized))) {
      headings.push({ text: stripTags(match[2]), level: Number(match[1].slice(1)) as 2 | 3 | 4 })
    }
  } else {
    input.split("\n").forEach((line) => {
      const match = line.trim().match(/^(#{2,4})\s+(.+)$/)
      if (!match) return
      headings.push({ text: match[2].replace(/\*\*/g, "").trim(), level: match[1].length as 2 | 3 | 4 })
    })
  }

  return headings.map((heading) => {
    const base = slugifyArticleHeading(heading.text) || "bagian-artikel"
    const count = used.get(base) ?? 0
    used.set(base, count + 1)
    return {
      ...heading,
      id: count ? `${base}-${count + 1}` : base,
    }
  })
}

export function articleHtmlToText(input: string) {
  return decodeBasicEntities(
    input
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>|<\/h[1-4]>|<\/li>|<\/blockquote>|<\/figcaption>|<\/tr>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  )
}

export function getArticleReadingTime(input: string, format: "html" | "markdown") {
  const text = format === "html" || looksLikeArticleHtml(input) ? articleHtmlToText(input) : input.replace(/[#*_`>-]/g, " ")
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  return Math.max(1, Math.ceil(words / 200))
}

export function hasMeaningfulArticleContent(input: string, format: "html" | "markdown") {
  if (format === "markdown" && !looksLikeArticleHtml(input)) return input.trim().length > 0
  return articleHtmlToText(input).length > 0 || /<img\b/i.test(input)
}
