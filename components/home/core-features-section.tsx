import { SectionHeading } from "@/components/section-heading"
import {
  GraduationCap,
  Bot,
  Users,
  BarChart3,
  Truck,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Sparkles,
} from "lucide-react"

const coreFeatures = [
  {
    icon: GraduationCap,
    title: "Export Learning Academy",
    description:
      "Comprehensive export education with structured courses, from beginner fundamentals to advanced trade strategies.",
    label: "Learn",
    highlight: "Structured Courses",
  },
  {
    icon: Bot,
    title: "AI Export Assistant",
    description:
      "Your intelligent companion for export queries, market insights, and documentation guidance available 24/7.",
    label: "AI Support",
    highlight: "24/7 Guidance",
  },
  {
    icon: Users,
    title: "Global Buyer Matching",
    description:
      "Connect with verified international buyers looking for Indonesian products across various industries.",
    label: "Network",
    highlight: "Verified Buyers",
  },
  {
    icon: BarChart3,
    title: "Export Market Intelligence",
    description:
      "Access real-time market data, trade analytics, and demand insights for strategic export decisions.",
    label: "Insights",
    highlight: "Market Analytics",
  },
  {
    icon: Truck,
    title: "Logistics & Export Documentation",
    description:
      "Streamline your export process with digital documentation tools and logistics partner network.",
    label: "Operations",
    highlight: "Export Ready",
  },
]

export function CoreFeaturesSection() {
  const featured = coreFeatures[0]
  const FeatureIcon = featured.icon

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.18]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Our Core Features"
          title="Everything You Need to Export Successfully"
          description="A complete suite of tools designed to support your export journey from learning to scaling international sales."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left premium feature panel */}
          <div className="group relative overflow-hidden rounded-[2rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-5 lg:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-transparent to-emerald-500/10 opacity-80" />
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl transition-all duration-500 group-hover:scale-125" />

            <div className="relative flex h-full flex-col justify-between gap-10">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  Flagship Feature
                </div>

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                  <FeatureIcon className="h-8 w-8" />
                </div>

                <h3 className="max-w-md text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {featured.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                  {featured.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border bg-background/75 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold tracking-tight">01</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Beginner to advanced export journey
                  </p>
                </div>

                <div className="rounded-2xl border bg-background/75 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold tracking-tight">360°</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Learning, tools, buyers, and logistics
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right bento layout */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {coreFeatures.slice(1).map((feature, index) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className={[
                    "group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                    index === 1 ? "sm:translate-y-8" : "",
                    index === 2 ? "sm:-translate-y-2" : "",
                  ].join(" ")}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                  <div className="relative">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-muted/60 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="mb-4 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                      {feature.label}
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {feature.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {feature.highlight}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom trust strip */}
        <div className="mt-14 overflow-hidden rounded-[1.75rem] border bg-background/70 p-4 shadow-sm backdrop-blur-xl">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-4 rounded-2xl bg-muted/50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">From Local to Global</p>
                <p className="text-xs text-muted-foreground">
                  Built for Indonesian businesses entering international markets.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-muted/50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">AI-Powered Workflow</p>
                <p className="text-xs text-muted-foreground">
                  Faster research, documentation, and export decision support.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-muted/50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Buyer-Focused Growth</p>
                <p className="text-xs text-muted-foreground">
                  Designed to help exporters connect, validate, and scale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}