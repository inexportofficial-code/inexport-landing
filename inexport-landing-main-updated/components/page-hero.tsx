import type { ReactNode } from "react"

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  actions?: ReactNode
  aside?: ReactNode
}

export function PageHero({ eyebrow, title, description, actions, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-320px] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#BC1824]/12 blur-3xl" />
        <div className="absolute -right-44 top-12 h-[420px] w-[420px] rounded-full bg-[#FFA628]/16 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-25" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className={aside ? "lg:col-span-7" : "mx-auto max-w-4xl text-center lg:col-span-12"}>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#BC1824] dark:text-[#ff646d] sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-balance text-4xl font-black tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className={`mt-6 text-pretty text-base leading-8 text-muted-foreground sm:text-lg ${aside ? "max-w-3xl" : "mx-auto max-w-3xl"}`}>
            {description}
          </p>
          {actions ? <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${aside ? "" : "justify-center"}`}>{actions}</div> : null}
        </div>
        {aside ? <div className="lg:col-span-5">{aside}</div> : null}
      </div>
    </section>
  )
}
