import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ExternalLink,
  ArrowRight,
  Calendar,
  Sparkles,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  Users,
  TrendingUp,
} from "lucide-react"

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

const highlights = [
  {
    icon: Globe2,
    label: "Global Buyer Access",
  },
  {
    icon: ShieldCheck,
    label: "Guided Export Process",
  },
  {
    icon: TrendingUp,
    label: "Scale International Sales",
  },
]

export function CTASection({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  showAppButton = true,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative overflow-hidden gradient-primary py-16 sm:py-24">
        {/* Premium background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-160px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-black/10 blur-3xl" />

          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.16)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.18)_100%)]" />

          <div className="absolute left-1/2 top-10 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <div className="absolute left-1/2 bottom-10 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Main content */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-white/20 backdrop-blur-xl">
                <Sparkles className="h-3.5 w-3.5" />
                Start Your Export Journey
              </div>

              <h2 className="mx-auto max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:mx-0 lg:text-6xl font-heading text-balance">
                {title}
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg lg:mx-0 text-pretty">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                {highlights.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-xl"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </div>
                  )
                })}
              </div>

              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                {primaryAction && (
                  <Button
                    size="lg"
                    className="h-12 rounded-full bg-white px-6 font-semibold text-[#BC1824] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-2xl"
                    asChild
                  >
                    <Link href={primaryAction.href}>
                      {primaryAction.label}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}

                {secondaryAction && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full border-white/30 bg-white/10 px-6 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
                    asChild
                  >
                    <Link href={secondaryAction.href}>
                      <Calendar className="mr-2 h-4 w-4" />
                      {secondaryAction.label}
                    </Link>
                  </Button>
                )}

                {showAppButton && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full border-white/30 bg-white/10 px-6 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
                    asChild
                  >
                    <a
                      href="https://app.inexport.id"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Inexport App
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>

            {/* Right premium card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:ml-auto">
                <div className="absolute -inset-5 rounded-[2.5rem] bg-white/15 blur-2xl" />

                <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl shadow-black/10 backdrop-blur-2xl">
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/15 blur-3xl" />

                  <div className="relative rounded-[1.5rem] bg-white p-5 text-foreground shadow-xl">
                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Export Readiness
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Your business is almost ready
                        </p>
                      </div>

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="grid grid-cols-[auto_1fr] gap-5">
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[conic-gradient(from_90deg,#BC1824_0deg,#FFA628_270deg,hsl(var(--muted))_270deg)]">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white">
                          <span className="text-xl font-bold text-foreground">
                            75%
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {[
                          "Learning path started",
                          "Buyer profile created",
                          "Documents in progress",
                        ].map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#BC1824]" />
                            <span className="text-xs font-medium text-muted-foreground">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/10 p-4 text-white ring-1 ring-white/15">
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        <Users className="h-4 w-4" />
                      </div>
                      <p className="text-lg font-bold">Buyer</p>
                      <p className="mt-1 text-xs text-white/65">
                        Matching access
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 text-white ring-1 ring-white/15">
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        <Globe2 className="h-4 w-4" />
                      </div>
                      <p className="text-lg font-bold">Global</p>
                      <p className="mt-1 text-xs text-white/65">
                        Market reach
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-4 flex items-center gap-2 rounded-full bg-white/10 px-4 py-3 text-xs font-medium text-white/75 ring-1 ring-white/15">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                    Designed for Indonesian businesses going global
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}