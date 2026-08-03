import Image from "next/image"
import type { ReactNode } from "react"

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  actions?: ReactNode
  aside?: ReactNode
  image?: {
    src: string
    alt: string
    label?: string
  }
}

export function PageHero({ eyebrow, title, description, actions, aside, image }: PageHeroProps) {
  const visual = aside ?? (image ? (
    <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-[#111113] shadow-2xl sm:min-h-[430px]">
      <Image src={image.src} alt={image.alt} fill priority className="object-cover transition-transform duration-700 hover:scale-[1.02]" sizes="(max-width: 1024px) 100vw, 42vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
      {image.label ? (
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xl">
          <span>{image.label}</span>
          <span className="h-2 w-2 rounded-full bg-[#FFA628] shadow-[0_0_18px_#FFA628]" />
        </div>
      ) : null}
    </div>
  ) : null)

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-320px] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-[#BC1824]/12 blur-3xl" />
        <div className="absolute -right-44 top-12 h-[420px] w-[420px] rounded-full bg-[#FFA628]/16 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-25" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className={visual ? "lg:col-span-7" : "mx-auto max-w-4xl text-center lg:col-span-12"}>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#BC1824] dark:text-[#ff646d] sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-balance text-4xl font-black tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className={`mt-6 text-pretty text-base leading-8 text-muted-foreground sm:text-lg ${visual ? "max-w-3xl" : "mx-auto max-w-3xl"}`}>
            {description}
          </p>
          {actions ? <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${visual ? "" : "justify-center"}`}>{actions}</div> : null}
        </div>
        {visual ? <div className="lg:col-span-5">{visual}</div> : null}
      </div>
    </section>
  )
}
