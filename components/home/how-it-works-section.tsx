import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Users,
  FileText,
  TrendingUp,
  Globe2,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Route,
  Target,
  Layers3,
} from "lucide-react"

const steps = [
  {
    step: 1,
    icon: BookOpen,
    label: "Foundation",
    title: "Learn Export Fundamentals",
    description:
      "Start with structured courses to understand export basics, regulations, buyer requirements, and global trade best practices.",
    result: "Build a clear export mindset and roadmap.",
  },
  {
    step: 2,
    icon: ClipboardCheck,
    label: "Readiness",
    title: "Validate Export Readiness",
    description:
      "Assess your business, product, documentation, capacity, pricing, and operations before entering international markets.",
    result: "Know what needs to be prepared first.",
  },
  {
    step: 3,
    icon: Users,
    label: "Connection",
    title: "Connect with Global Buyers",
    description:
      "Get matched with verified international buyers who are looking for Indonesian products across multiple industries.",
    result: "Find potential buyers with better direction.",
  },
  {
    step: 4,
    icon: FileText,
    label: "Execution",
    title: "Manage Export Process",
    description:
      "Use digital tools to handle export documents, compliance needs, product requirements, and logistics preparation.",
    result: "Run the export process more efficiently.",
  },
  {
    step: 5,
    icon: TrendingUp,
    label: "Growth",
    title: "Scale International Sales",
    description:
      "Expand into new markets, improve your export strategy, and grow your business with continuous support and insights.",
    result: "Move from first shipment to scalable export growth.",
  },
]

const highlights = [
  {
    icon: BookOpen,
    title: "Learn",
    description: "Understand the export journey from zero.",
  },
  {
    icon: Target,
    title: "Validate",
    description: "Check business and product readiness.",
  },
  {
    icon: Globe2,
    title: "Scale",
    description: "Grow toward international markets.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute -right-24 top-32 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Content */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              badge="How It Works"
              title="Your Path to Export Success"
              description="Follow a clear step-by-step export journey from learning the fundamentals to scaling international sales."
              centered={false}
            />

            {/* Premium Journey Card */}
            <div className="mt-8 overflow-hidden rounded-[2rem] border bg-background/80 shadow-sm backdrop-blur-xl">
              <div className="relative overflow-hidden bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-6 text-white sm:p-7">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
                <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

                <div className="relative">
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
                    <Sparkles className="h-3.5 w-3.5" />
                    Export Journey Framework
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/15">
                      <Route className="h-7 w-7" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold tracking-tight font-heading">
                        5-Step Export Operating System
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/75">
                        A guided flow to help Indonesian businesses learn, prepare, connect,
                        execute, and scale export opportunities with more confidence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border bg-muted/40 p-4"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-[#BC1824] shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Insight Note */}
            <div className="mt-5 rounded-[1.5rem] border bg-muted/40 p-5 shadow-sm backdrop-blur-xl">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Built for guided export growth
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    INEXPORT helps users avoid jumping directly into buyer searching
                    without preparing the fundamentals, readiness, documents, and market
                    direction first.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#BC1824]/25"
                asChild
              >
                <Link href="/export-academy">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full bg-background/70 px-6 font-semibold backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                asChild
              >
                <Link href="/export-services">
                  Explore Services
                </Link>
              </Button>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-[#BC1824] via-[#FFA628] to-[#BC1824]/20" />

              <div className="space-y-6">
                {steps.map((item, index) => {
                  const Icon = item.icon
                  const isLast = index === steps.length - 1

                  return (
                    <div key={item.step} className="relative pl-16">
                      {/* Step number */}
                      <div className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border bg-background shadow-lg">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-sm font-bold text-white shadow-lg shadow-[#BC1824]/20">
                          {String(item.step).padStart(2, "0")}
                        </div>
                      </div>

                      <div className="group relative overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl sm:p-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#BC1824]/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                        <div className="relative">
                          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-4">
                              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#BC1824] group-hover:text-white">
                                <Icon className="h-6 w-6" />
                              </div>

                              <div>
                                <div className="mb-2 inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                                  {item.label}
                                </div>

                                <h3 className="text-xl font-semibold tracking-tight text-foreground font-heading">
                                  {item.title}
                                </h3>
                              </div>
                            </div>

                            {!isLast && (
                              <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#BC1824] sm:flex">
                                <ArrowRight className="h-4 w-4" />
                              </div>
                            )}

                            {isLast && (
                              <div className="hidden rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 sm:inline-flex">
                                Final Stage
                              </div>
                            )}
                          </div>

                          <p className="text-sm leading-7 text-muted-foreground">
                            {item.description}
                          </p>

                          <div className="mt-5 rounded-2xl border bg-muted/35 p-4">
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BC1824]" />
                              <div>
                                <p className="text-sm font-semibold text-foreground">
                                  Expected outcome
                                </p>
                                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                  {item.result}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
              <div className="relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-background/10 blur-3xl" />
                <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                      <Layers3 className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        Ready to move from local to global?
                      </h3>
                      <p className="mt-1 max-w-xl text-sm leading-6 text-background/65">
                        Start with learning, validate your readiness, then connect with
                        the right export opportunities.
                      </p>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="h-12 rounded-full bg-background px-6 font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
                    asChild
                  >
                    <Link href="/export-academy">
                      Begin Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}