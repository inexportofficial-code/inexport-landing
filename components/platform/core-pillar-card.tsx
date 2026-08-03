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
    <article className="platform-pillar-card">
      <div className="platform-pillar-card__top">
        <span className="platform-pillar-card__icon">
          <Icon className="h-5 w-5" />
        </span>
        <span className="platform-pillar-card__number">{index}</span>
      </div>

      <div className="platform-pillar-card__copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <ul>
        {points.map((point) => (
          <li key={point}>
            <CheckCircle2 className="h-4 w-4" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <Link href={href} className="platform-pillar-card__link">
        <span>{cta}</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  )
}
