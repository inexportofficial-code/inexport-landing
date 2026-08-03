import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

export type BreadcrumbItem = {
  label: string
  href?: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground sm:text-sm">
        <li>
          <Link className="inline-flex items-center gap-1.5 transition-colors hover:text-[#BC1824]" href="/">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
            {item.href ? (
              <Link className="transition-colors hover:text-[#BC1824]" href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground/80" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
