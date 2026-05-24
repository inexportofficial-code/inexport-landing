import { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface SolutionCardProps {
  icon: LucideIcon
  title: string
  description: string
  href?: string
}

export function SolutionCard({ icon: Icon, title, description, href = "#" }: SolutionCardProps) {
  return (
    <Link href={href}>
      <Card className="group h-full cursor-pointer overflow-hidden rounded-2xl border border-border/50 bg-card hover:border-[#FFA628]/50 hover:shadow-xl transition-all duration-300">
        <CardContent className="flex h-full flex-col p-6">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFA628]/10 text-[#FFA628]">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold text-foreground font-heading">{title}</h3>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">{description}</p>
          <div className="mt-4 flex items-center text-sm font-medium text-[#BC1824] group-hover:text-[#FFA628] transition-colors">
            Learn more
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
