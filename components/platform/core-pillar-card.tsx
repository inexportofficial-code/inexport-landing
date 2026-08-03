import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function CorePillarCard({
  icon: Icon,
  index,
  title,
  description,
  points,
  href,
  cta,
}: {
  icon: LucideIcon
  index: string
  title: string
  description: string
  points: string[]
  href: string
  cta: string
}) {
  return (
    <article className="group flex h-full flex-col rounded-[2rem] border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/15">
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-sm font-black tracking-[0.18em] text-muted-foreground/50">{index}</span>
      </div>
      <h3 className="mt-6 text-2xl font-bold tracking-tight">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">{description}</p>
      <ul className="mt-6 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5 text-sm text-foreground/80">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BC1824] dark:text-[#ff646d]" />
            {point}
          </li>
        ))}
      </ul>
      <Link href={href} className="mt-auto inline-flex items-center pt-7 text-sm font-bold text-[#BC1824] dark:text-[#ff646d]">
        {cta}<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  )
}
