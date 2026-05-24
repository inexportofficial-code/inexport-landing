import { SectionHeading } from "@/components/section-heading"
import {
  BookOpen,
  Wrench,
  Globe,
  Users,
  Monitor,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Network,
  Target,
} from "lucide-react"

const benefits = [
  {
    icon: BookOpen,
    title: "Beginner Friendly Export Learning",
    description:
      "Start from zero with courses designed for first-time exporters. No prior experience needed.",
    label: "Learn",
    highlight: "Step-by-step learning path",
  },
  {
    icon: Wrench,
    title: "Integrated Export Tools",
    description:
      "All the tools you need in one platform — from assessment to documentation to tracking.",
    label: "Tools",
    highlight: "Everything in one place",
  },
  {
    icon: Globe,
    title: "Global Market Access",
    description:
      "Connect with buyers from 30+ countries actively looking for Indonesian products.",
    label: "Access",
    highlight: "International buyer network",
  },
  {
    icon: Users,
    title: "Mentorship from Export Experts",
    description:
      "Get guidance from experienced export professionals who have been there before.",
    label: "Mentor",
    highlight: "Expert-led guidance",
  },
  {
    icon: Monitor,
    title: "Digital End-to-End Export Platform",
    description:
      "Manage your entire export journey digitally, from learning to scaling international sales.",
    label: "Platform",
    highlight: "Digital export ecosystem",
  },
]

const trustItems = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "Learn export from fundamentals to advanced strategy.",
  },
  {
    icon: Network,
    title: "Connection",
    description: "Access buyer, mentor, and partner ecosystem.",
  },
  {
    icon: Target,
    title: "Execution",
    description: "Prepare documents, readiness, and export workflow.",
  },
]

export function WhyInexportSection() {
  const featured = benefits[0]
  const FeaturedIcon = featured.icon

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Why Choose INEXPORT"
          title="The Complete Export Ecosystem"
          description="We combine education, technology, and connections to make export accessible for every Indonesian business."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Featured card */}
          <div className="group relative overflow-hidden rounded-[2rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-5 lg:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/12 via-transparent to-[#FFA628]/12" />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#BC1824]/15 blur-3xl transition-transform duration-500 group-hover:scale-125" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FFA628]/10 blur-3xl" />

            <div className="relative flex h-full flex-col justify-between gap-10">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-[#BC1824]" />
                  Core Advantage
                </div>

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/20">
                  <FeaturedIcon className="h-8 w-8" />
                </div>

                <h3 className="max-w-md text-2xl font-semibold tracking-tight text-foreground sm:text-3xl font-heading">
                  Export learning made simple, practical, and business-ready.
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                  INEXPORT is designed to help Indonesian businesses move from confusion
                  to clarity, from local selling to global opportunity, and from manual
                  export preparation to a more guided digital workflow.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border bg-background/75 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold tracking-tight text-foreground">
                    360°
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Learning, tools, buyer access, and support
                  </p>
                </div>

                <div className="rounded-2xl border bg-background/75 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold tracking-tight text-foreground">
                    Global
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Built to bring Indonesian products worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Benefit cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {benefits.slice(1).map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.title}
                  className={[
                    "group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl",
                    index === 1 ? "sm:translate-y-8" : "",
                    index === 2 ? "sm:-translate-y-2" : "",
                    index === 3 ? "sm:translate-y-6" : "",
                  ].join(" ")}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#BC1824]/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                  <div className="relative">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#BC1824] group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#BC1824]">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="mb-4 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                      {benefit.label}
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-foreground font-heading">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {benefit.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-[#BC1824]" />
                      {benefit.highlight}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom trust strip */}
        <div className="mt-14 overflow-hidden rounded-[2rem] border bg-background/75 p-4 shadow-sm backdrop-blur-xl">
          <div className="grid gap-4 md:grid-cols-3">
            {trustItems.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="group flex items-center gap-4 rounded-2xl bg-muted/45 p-4 transition-all duration-300 hover:bg-muted/70"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-background text-[#BC1824] shadow-sm transition-all duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Premium note */}
        <div className="mx-auto mt-6 flex max-w-3xl items-center justify-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-center text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
          Designed to help Indonesian MSMEs and businesses export with more confidence.
        </div>
      </div>
    </section>
  )
}