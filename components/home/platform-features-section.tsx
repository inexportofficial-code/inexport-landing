import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import {
  ExternalLink,
  BookOpen,
  ClipboardCheck,
  Search,
  Link2,
  FileText,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Globe2,
  BarChart3,
  Users,
  Bot,
  TrendingUp,
} from "lucide-react"

const platformFeatures = [
  {
    icon: BookOpen,
    title: "Export Course Library",
    description: "Access comprehensive courses covering all aspects of international trade.",
    label: "Learn",
  },
  {
    icon: ClipboardCheck,
    title: "Export Readiness Assessment",
    description: "Evaluate your business readiness for international markets.",
    label: "Assess",
  },
  {
    icon: Search,
    title: "Market Research Tools",
    description: "Research target markets with data-driven insights and analytics.",
    label: "Research",
  },
  {
    icon: Link2,
    title: "Buyer Connection System",
    description: "Get matched with verified international buyers in your industry.",
    label: "Connect",
  },
  {
    icon: FileText,
    title: "Export Document Templates",
    description: "Access ready-to-use templates for all export documentation needs.",
    label: "Document",
  },
]

const appStats = [
  {
    label: "Courses",
    value: "50+",
  },
  {
    label: "Buyers",
    value: "1K+",
  },
  {
    label: "Markets",
    value: "30+",
  },
]

const quickActions = [
  {
    icon: BookOpen,
    title: "Start Learning",
    description: "Continue your export academy path",
  },
  {
    icon: Users,
    title: "Find Buyers",
    description: "View matched international buyers",
  },
  {
    icon: ClipboardCheck,
    title: "Check Readiness",
    description: "Review your export preparation score",
  },
]

export function PlatformFeaturesSection() {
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
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-12 lg:gap-10">
          {/* Features List */}
          <div className="lg:col-span-5">
            <SectionHeading
              badge="Platform Features"
              title="Powerful Tools for Export Success"
              description="Our platform provides everything you need to manage your export business efficiently."
              centered={false}
            />

            <div className="mt-8 space-y-4">
              {platformFeatures.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.title}
                    className="group relative overflow-hidden rounded-2xl border bg-background/75 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                    <div className="relative flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#BC1824] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center justify-between gap-3">
                          <h3 className="font-semibold text-foreground font-heading">
                            {feature.title}
                          </h3>

                          <span className="hidden rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground sm:inline-flex">
                            {feature.label}
                          </span>
                        </div>

                        <p className="text-sm leading-6 text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>

                      <div className="mt-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#BC1824] sm:flex">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#BC1824]/25"
                asChild
              >
                <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                  Open Inexport App
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <div className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Secure digital export platform
              </div>
            </div>
          </div>

          {/* App Preview */}
          <div className="relative lg:col-span-7">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

            {/* Floating top card */}
            <div className="absolute -left-4 top-10 z-20 hidden max-w-[235px] rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl lg:block">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                  <Globe2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Global Access</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Connect with buyers and market opportunities worldwide.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating right card */}
            <div className="absolute -right-4 bottom-20 z-20 hidden max-w-[255px] rounded-2xl border bg-foreground p-4 text-background shadow-xl lg:block">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background/10 ring-1 ring-background/15">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Export Growth Tools</p>
                  <p className="mt-1 text-xs leading-5 text-background/60">
                    Learning, readiness, buyer matching, and documents in one place.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2.25rem] border bg-background/80 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-4">
              {/* Browser bar */}
              <div className="mb-3 flex items-center justify-between rounded-2xl border bg-muted/40 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#E86C6C]" />
                  <span className="h-3 w-3 rounded-full bg-[#FFA628]" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>

                <div className="hidden flex-1 justify-center px-8 sm:flex">
                  <div className="w-full max-w-md rounded-full bg-background/80 px-4 py-1.5 text-left text-xs font-medium text-muted-foreground shadow-sm">
                    app.inexport.id/platform
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Secure
                </div>
              </div>

              {/* App frame */}
              <div className="overflow-hidden rounded-[1.75rem] border bg-background">
                {/* App Header */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-6 text-white">
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/15 blur-3xl" />
                  <div className="absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

                  <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15">
                        <Sparkles className="h-3.5 w-3.5" />
                        INEXPORT App
                      </div>

                      <h3 className="mt-4 text-2xl font-bold tracking-tight font-heading">
                        Your export journey, simplified.
                      </h3>

                      <p className="mt-2 max-w-md text-sm leading-6 text-white/75">
                        Manage learning, market research, buyer connections, and export
                        documentation from one digital workspace.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                          <Bot className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">AI Assistant</p>
                          <p className="text-xs text-white/65">Ready 24/7</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    {appStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border bg-muted/40 p-4 text-center shadow-sm"
                      >
                        <p className="text-2xl font-bold text-[#BC1824] font-heading">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-medium text-muted-foreground">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Dashboard preview */}
                  <div className="grid gap-4 lg:grid-cols-5">
                    {/* Readiness card */}
                    <div className="rounded-2xl border bg-background p-5 shadow-sm lg:col-span-2">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            Export Readiness
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Business preparation score
                          </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                          <ClipboardCheck className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[conic-gradient(from_90deg,#BC1824_0deg,#FFA628_270deg,hsl(var(--muted))_270deg)]">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background">
                          <span className="text-2xl font-bold text-foreground">75%</span>
                        </div>
                      </div>

                      <p className="mt-4 text-center text-xs font-medium text-muted-foreground">
                        Almost ready to export
                      </p>
                    </div>

                    {/* Quick actions */}
                    <div className="rounded-2xl border bg-background p-5 shadow-sm lg:col-span-3">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            Quick Actions
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Continue your export workflow
                          </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFA628]/10 text-[#FFA628]">
                          <ArrowRight className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        {quickActions.map((action) => {
                          const Icon = action.icon

                          return (
                            <div
                              key={action.title}
                              className="flex items-center justify-between rounded-xl border bg-muted/30 p-3"
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background text-[#BC1824]">
                                  <Icon className="h-4 w-4" />
                                </div>

                                <div>
                                  <p className="text-sm font-semibold text-foreground">
                                    {action.title}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {action.description}
                                  </p>
                                </div>
                              </div>

                              <ArrowRight className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom insight row */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border bg-muted/30 p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-[#BC1824]" />
                          <p className="text-sm font-semibold text-foreground">
                            Buyer Matches
                          </p>
                        </div>
                        <span className="rounded-full bg-[#BC1824]/10 px-2.5 py-1 text-xs font-semibold text-[#BC1824]">
                          Live
                        </span>
                      </div>

                      <div className="space-y-2">
                        {[
                          { country: "SG", buyer: "Singapore Food...", score: "95%" },
                          { country: "MY", buyer: "Malaysia Trade...", score: "88%" },
                          { country: "TH", buyer: "Thailand Import", score: "82%" },
                        ].map((item) => (
                          <div
                            key={item.buyer}
                            className="flex items-center justify-between rounded-xl bg-background/70 px-3 py-2"
                          >
                            <div className="flex items-center gap-2">
                              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-xs font-semibold">
                                {item.country}
                              </span>
                              <span className="text-xs font-medium text-foreground">
                                {item.buyer}
                              </span>
                            </div>
                            <span className="text-xs font-semibold text-[#BC1824]">
                              {item.score}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border bg-muted/30 p-4">
                      <div className="mb-4 flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-[#FFA628]" />
                        <p className="text-sm font-semibold text-foreground">
                          Market Insights
                        </p>
                      </div>

                      <div className="flex h-32 items-end gap-2">
                        {[42, 58, 48, 72, 54, 82, 65].map((height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-lg bg-gradient-to-t from-[#BC1824] to-[#FFA628]"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Jan</span>
                        <span>Export demand trend</span>
                        <span>Jul</span>
                      </div>
                    </div>
                  </div>

                  {/* Document status */}
                  <div className="rounded-2xl border bg-background p-4 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                          <CheckCircle2 className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            Export Documents
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Commercial Invoice, Packing List, Certificate of Origin
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        3 templates ready
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End App Preview */}
        </div>
      </div>
    </section>
  )
}