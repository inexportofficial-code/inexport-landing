import { Badge } from "@/components/ui/badge"

interface SectionHeadingProps {
  badge?: string
  title: string
  description?: string
  centered?: boolean
}

export function SectionHeading({ badge, title, description, centered = true }: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {badge && (
        <Badge variant="secondary" className="mb-4 bg-[#BC1824]/10 text-[#BC1824] hover:bg-[#BC1824]/20">
          {badge}
        </Badge>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-heading text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-muted-foreground text-pretty">
          {description}
        </p>
      )}
    </div>
  )
}
