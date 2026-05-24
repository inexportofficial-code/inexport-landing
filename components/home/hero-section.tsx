import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardMockup } from "@/components/dashboard-mockup"
import {
  ArrowRight,
  ExternalLink,
  BookOpen,
  Users,
  Globe2,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  PlayCircle,
  Bot,
  BarChart3,
  Truck,
  GraduationCap,
} from "lucide-react"

const trustPoints = [
  {
    icon: GraduationCap,
    label: "Export Academy",
  },
  {
    icon: Bot,
    label: "AI Assistant",
  },
  {
    icon: Users,
    label: "Buyer Matching",
  },
  {
    icon: BarChart3,
    label: "Market Insights",
  },
  {
    icon: Truck,
    label: "Export Support",
  },
]

const stats = [
  {
    value: "360°",
    label: "Digital Export Ecosystem",
  },
  {
    value: "24/7",
    label: "AI Export Companion",
  },
  {
    value: "Global",
    label: "Buyer & Market Access",
  },
]

export function HeroSection() {
  return (
    <section className="inexport-hero relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Premium Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-120px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute right-[-180px] top-20 h-[520px] w-[520px] rounded-full bg-[#FFA628]/15 blur-3xl" />
        <div className="absolute left-[-180px] bottom-20 h-[520px] w-[520px] rounded-full bg-[#BC1824]/10 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />

        <div className="absolute left-1/2 top-36 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#BC1824]/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Hero Content */}
        <div className="relative mx-auto max-w-5xl text-center">
          <Badge
            variant="secondary"
            className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824] shadow-sm hover:bg-[#BC1824]/15"
          >
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Dari Nusantara untuk Dunia
          </Badge>

          <h1 className="mx-auto max-w-5xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl font-heading text-balance">
            Bawa Produk Lokal Indonesia ke{" "}
            <span className="relative inline-block">
              <span className="gradient-primary-text">Pasar Global</span>
              <span className="absolute -bottom-2 left-0 h-2 w-full rounded-full bg-gradient-to-r from-[#BC1824]/20 to-[#FFA628]/20 blur-sm" />
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg text-pretty">
            INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor,
            menemukan buyer global, membaca peluang pasar, dan mengelola proses ekspor
            secara digital dalam satu platform modern.
          </p>

          {/* Trust Points */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {trustPoints.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl"
                >
                  <Icon className="h-3.5 w-3.5 text-[#BC1824]" />
                  {item.label}
                </div>
              )
            })}
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#BC1824]/25"
              asChild
            >
              <Link href="/export-academy">
                <BookOpen className="mr-2 h-4 w-4" />
                Start Learning Export
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              asChild
            >
              <Link href="/export-services">
                <Users className="mr-2 h-4 w-4" />
                Find Global Buyers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="ghost"
              className="h-12 rounded-full px-6 font-semibold text-[#BC1824] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#BC1824]/10 hover:text-[#BC1824]"
              asChild
            >
              <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Open Inexport App
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Mini Stats */}
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border bg-background/70 p-4 shadow-sm backdrop-blur-xl"
              >
                <p className="text-2xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

       {/* Dashboard Mockup Area */}
<div className="relative mx-auto mt-16 max-w-6xl">
  {/* Outer glow */}
  <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-r from-[#BC1824]/15 via-[#FFA628]/15 to-[#BC1824]/10 blur-3xl dark:from-[#BC1824]/18 dark:via-[#FFA628]/10 dark:to-[#BC1824]/10" />

  {/* Floating badge left */}
  <div className="absolute -left-4 top-16 z-20 hidden max-w-[240px] rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl lg:block dark:border-white/10 dark:bg-[#18181B]/95 dark:shadow-2xl dark:shadow-black/50">
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824] dark:bg-[#BC1824]/15 dark:text-[#FF4B55]">
        <Globe2 className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground dark:text-white">
          Global Buyer Access
        </p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground dark:text-white/60">
          Connect Indonesian products with international market demand.
        </p>
      </div>
    </div>
  </div>

  {/* Floating badge right */}
  <div className="absolute -right-4 top-28 z-20 hidden max-w-[250px] rounded-2xl border bg-background p-4 text-foreground shadow-xl lg:block dark:border-black/10 dark:bg-[#F8F7F4] dark:text-[#2F2F35] dark:shadow-2xl dark:shadow-black/45">
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground ring-1 ring-border dark:bg-[#ECE9E4] dark:text-[#2F2F35] dark:ring-black/10">
        <TrendingUp className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-semibold dark:text-[#2F2F35]">
          Export Growth Dashboard
        </p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground dark:text-[#6F7280]">
          Monitor readiness, insights, documents, and buyer matches.
        </p>
      </div>
    </div>
  </div>

  {/* Floating bottom pill */}
  <div className="absolute -bottom-5 left-1/2 z-20 hidden -translate-x-1/2 rounded-full border bg-background/90 px-5 py-3 text-sm font-semibold text-foreground shadow-xl backdrop-blur-xl md:flex md:items-center md:gap-3 dark:border-white/10 dark:bg-[#18181B]/95 dark:text-white dark:shadow-black/50">
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#BC1824]/10 text-[#BC1824] dark:bg-[#BC1824]/15 dark:text-[#FF4B55]">
      <ShieldCheck className="h-4 w-4" />
    </span>
    Secure digital export platform for Indonesian businesses
  </div>

  {/* Main Dashboard Frame */}
  <div className="hero-dashboard-shell relative overflow-hidden rounded-[2.25rem] border bg-background/80 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-4 dark:border-white/10 dark:bg-white/[0.045] dark:shadow-black/60">
    {/* Top browser bar */}
    <div className="mb-3 flex items-center justify-between rounded-2xl border bg-muted/40 px-4 py-3 dark:border-white/10 dark:bg-white/[0.045]">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#E86C6C]" />
        <span className="h-3 w-3 rounded-full bg-[#FFA628]" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
      </div>

      <div className="hidden flex-1 justify-center px-8 sm:flex">
        <div className="w-full max-w-md rounded-full bg-background/80 px-4 py-1.5 text-left text-xs font-medium text-muted-foreground shadow-sm dark:bg-black/25 dark:text-white/60">
          app.inexport.id/dashboard
        </div>
      </div>

      <div className="flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm dark:bg-black/25 dark:text-white/60">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
        Secure
      </div>
    </div>

    <div className="dashboard-light-scope hero-dashboard-preview relative overflow-hidden rounded-[1.75rem] border bg-[#F8F7F4] text-[#2F2F35] shadow-sm dark:border-white/10 dark:bg-[#F8F7F4]">
      <DashboardMockup />
    </div>
  </div>

          {/* Bottom feature strip */}
          <div className="mx-auto mt-8 grid max-w-5xl gap-3 md:grid-cols-3">
            <div className="rounded-2xl border bg-background/70 p-4 shadow-sm backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    AI Export Assistant
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Smart guidance for export questions.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-background/70 p-4 shadow-sm backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFA628]/10 text-[#FFA628]">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Market Intelligence
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Read demand and export opportunities.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-background/70 p-4 shadow-sm backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Export Readiness
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Prepare documents and logistics flow.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Small center note */}
          <div className="mt-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl">
              <PlayCircle className="h-4 w-4 text-[#BC1824]" />
              From local business to global export ecosystem
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}