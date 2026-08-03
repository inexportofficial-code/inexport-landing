import type { ReactNode } from "react"

import { sanitizeArticleHtml } from "@/lib/article-html"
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
  let bullets: string[] = []

  const flushBullets = () => {
    if (!bullets.length) return
    nodes.push(
      <ul key={`ul-${nodes.length}`}>
        {bullets.map((item) => <li key={item}>{inline(item)}</li>)}
      </ul>,
    )
    bullets = []
  }

  lines.forEach((line) => {
    const value = line.trim()
    if (!value) {
      flushBullets()
      return
    }
    if (value.startsWith("- ")) {
      bullets.push(value.slice(2))
      return
    }
    flushBullets()
    if (value.startsWith("### ")) nodes.push(<h3 key={`h3-${nodes.length}`}>{inline(value.slice(4))}</h3>)
    else if (value.startsWith("## ")) nodes.push(<h2 key={`h2-${nodes.length}`}>{inline(value.slice(3))}</h2>)
    else nodes.push(<p key={`p-${nodes.length}`}>{inline(value)}</p>)
  })
  flushBullets()
  return <>{nodes}</>
}

export function ArticleBody({ body, format = "markdown" }: { body: string; format?: ArticleBodyFormat }) {
  if (format === "html") {
    return <div className={styles.articleBody} dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(body) }} />
  }

  return (
    <div className={styles.articleBody}>
      <MarkdownBody body={body} />
    </div>
  )
}
