import type { ReactNode } from "react"

export function ContentSection({
  eyebrow,
  title,
  description,
  children,
  className = "",
  id,
}: {
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#BC1824] dark:text-[#ff646d] sm:text-sm">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          {description ? <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">{description}</p> : null}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
