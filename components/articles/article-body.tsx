import type { ReactNode } from "react"

function inline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part)
}

export function ArticleBody({ body }: { body: string }) {
  const lines = body.split("\n")
  const nodes: ReactNode[] = []
  let bullets: string[] = []

  const flushBullets = () => {
    if (!bullets.length) return
    nodes.push(<ul key={`ul-${nodes.length}`} className="my-6 space-y-3">{bullets.map((item) => <li key={item} className="flex gap-3"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#FFA628]" /><span>{inline(item)}</span></li>)}</ul>)
    bullets = []
  }

  lines.forEach((line) => {
    const value = line.trim()
    if (!value) { flushBullets(); return }
    if (value.startsWith("- ")) { bullets.push(value.slice(2)); return }
    flushBullets()
    if (value.startsWith("### ")) nodes.push(<h3 key={`h3-${nodes.length}`} className="mb-3 mt-8 text-xl font-bold">{inline(value.slice(4))}</h3>)
    else if (value.startsWith("## ")) nodes.push(<h2 key={`h2-${nodes.length}`} className="mb-4 mt-10 text-2xl font-bold sm:text-3xl">{inline(value.slice(3))}</h2>)
    else nodes.push(<p key={`p-${nodes.length}`} className="my-4 leading-8 text-foreground/80">{inline(value)}</p>)
  })
  flushBullets()
  return <div className="article-body text-base sm:text-lg">{nodes}</div>
}
