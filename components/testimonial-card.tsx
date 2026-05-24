import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  company: string
}

export function TestimonialCard({ quote, author, role, company }: TestimonialCardProps) {
  return (
    <Card className="h-full rounded-2xl border border-border/50 bg-card hover:shadow-lg transition-shadow duration-300">
      <CardContent className="flex h-full flex-col p-6">
        <Quote className="h-8 w-8 text-[#FFA628]/50 mb-4" />
        <blockquote className="flex-1 text-foreground/90 italic text-pretty">
          {'"'}{quote}{'"'}
        </blockquote>
        <div className="mt-6 pt-4 border-t border-border/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold font-heading text-sm">
              {author.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm font-heading">{author}</p>
              <p className="text-xs text-muted-foreground">{role}, {company}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
