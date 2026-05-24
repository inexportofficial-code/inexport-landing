import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink, ArrowRight, Calendar } from "lucide-react"

interface CTASectionProps {
  title: string
  subtitle: string
  primaryAction?: {
    label: string
    href: string
  }
  secondaryAction?: {
    label: string
    href: string
  }
  showAppButton?: boolean
}

export function CTASection({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  showAppButton = true,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="gradient-primary py-16 sm:py-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl font-heading text-balance">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 text-pretty">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {primaryAction && (
              <Button size="lg" className="bg-white text-[#BC1824] hover:bg-white/90 font-semibold" asChild>
                <Link href={primaryAction.href}>
                  {primaryAction.label}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
            {secondaryAction && (
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold" asChild>
                <Link href={secondaryAction.href}>
                  <Calendar className="mr-2 h-4 w-4" />
                  {secondaryAction.label}
                </Link>
              </Button>
            )}
            {showAppButton && (
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold" asChild>
                <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                  Open Inexport App
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
