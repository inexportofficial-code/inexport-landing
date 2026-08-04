import type { ReactNode } from "react"

import { looksLikeArticleHtml, prepareArticleHtml, slugifyArticleHeading } from "@/lib/article-html"
import type { ArticleBodyFormat } from "@/lib/articles"

import styles from "./article-body.module.css"

function inline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part,
  )
}

function MarkdownBody({ body }: { body: string }) {
  const lines = body.split("\n")
  const nodes: ReactNode[] = []
  const usedHeadingIds = new Map<string, number>()
  let bullets: string[] = []
  let numbers: string[] = []

  const headingId = (text: string) => {
    const base = slugifyArticleHeading(text) || "bagian-artikel"
    const count = usedHeadingIds.get(base) ?? 0
    usedHeadingIds.set(base, count + 1)
    return count ? `${base}-${count + 1}` : base
  }

  const flushLists = () => {
    if (bullets.length) {
      nodes.push(
        <ul key={`ul-${nodes.length}`}>
          {bullets.map((item, index) => <li key={`${item}-${index}`}>{inline(item)}</li>)}
        </ul>,
      )
      bullets = []
    }

    if (numbers.length) {
      nodes.push(
        <ol key={`ol-${nodes.length}`}>
          {numbers.map((item, index) => <li key={`${item}-${index}`}>{inline(item)}</li>)}
        </ol>,
      )
      numbers = []
    }
  }

  lines.forEach((line) => {
    const value = line.trim()
    if (!value) {
      flushLists()
      return
    }

    if (value.startsWith("- ")) {
      numbers = []
      bullets.push(value.slice(2))
      return
    }

    const numbered = value.match(/^\d+\.\s+(.+)$/)
    if (numbered) {
      bullets = []
      numbers.push(numbered[1])
      return
    }

    flushLists()

    if (value.startsWith("#### ")) {
      const text = value.slice(5)
      nodes.push(<h4 id={headingId(text)} key={`h4-${nodes.length}`}>{inline(text)}</h4>)
    } else if (value.startsWith("### ")) {
      const text = value.slice(4)
      nodes.push(<h3 id={headingId(text)} key={`h3-${nodes.length}`}>{inline(text)}</h3>)
    } else if (value.startsWith("## ")) {
      const text = value.slice(3)
      nodes.push(<h2 id={headingId(text)} key={`h2-${nodes.length}`}>{inline(text)}</h2>)
    } else if (value.startsWith("> ")) {
      nodes.push(<blockquote key={`quote-${nodes.length}`}>{inline(value.slice(2))}</blockquote>)
    } else {
      nodes.push(<p key={`p-${nodes.length}`}>{inline(value)}</p>)
    }
  })

  flushLists()
  return <>{nodes}</>
}

export function ArticleBody({ body, format = "markdown" }: { body: string; format?: ArticleBodyFormat }) {
  const shouldRenderHtml = format === "html" || looksLikeArticleHtml(body)

  if (shouldRenderHtml) {
    return <div className={styles.articleBody} dangerouslySetInnerHTML={{ __html: prepareArticleHtml(body) }} />
  }

  return (
    <div className={styles.articleBody}>
      <MarkdownBody body={body} />
    </div>
  )
}
