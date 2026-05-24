"use client"

import { useState } from "react"
import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Rocket,
  Building2,
  TrendingUp,
  UserCheck,
  Shirt,
  UtensilsCrossed,
  Palette,
  Wheat,
  Factory,
  GraduationCap,
  ShoppingCart,
  HeartHandshake,
  Headphones,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Globe2,
  Layers3,
  Sparkles,
  ShieldCheck,
} from "lucide-react"

const solutionsByUser = [
  {
    icon: Rocket,
    title: "Beginner Exporter",
    description: "Start your export journey with foundational courses and step-by-step guidance.",
    href: "/export-academy",
    label: "Start",
    highlight: "Step-by-step export roadmap",
  },
  {
    icon: Building2,
    title: "MSME / UMKM",
    description: "Scale your local business globally with tailored export solutions and buyer matching.",
    href: "/export-services",
    label: "Grow",
    highlight: "Built for local businesses",
  },
  {
    icon: TrendingUp,
    title: "Export Ready Businesses",
    description: "Accelerate market entry with advanced tools, analytics, and premium buyer access.",
    href: "/export-services",
    label: "Scale",
    highlight: "Advanced market expansion",
  },
  {
    icon: UserCheck,
    title: "Export Consultant & Mentor",
    description: "Join our mentor network and help Indonesian businesses succeed in global markets.",
    href: "/partners",
    label: "Partner",
    highlight: "Mentor ecosystem",
  },
]

const solutionsByIndustry = [
  {
    icon: Shirt,
    title: "Fashion & Apparel",
    description: "Export Indonesian fashion, textiles, and apparel to global fashion markets.",
    href: "/export-services",
    label: "Fashion",
    highlight: "Textile & apparel export",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverage",
    description: "Bring Indonesian culinary products and beverages to international consumers.",
    href: "/export-services",
    label: "F&B",
    highlight: "Global consumer market",
  },
  {
    icon: Palette,
    title: "Handicraft",
    description: "Showcase Indonesian craftsmanship and artisanal products worldwide.",
    href: "/export-services",
    label: "Craft",
    highlight: "Artisanal product showcase",
  },
  {
    icon: Wheat,
    title: "Agriculture & Plantation",
    description: "Export premium Indonesian agricultural products to global markets.",
    href: "/export-services",
    label: "Agri",
    highlight: "Premium commodity export",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Connect Indonesian manufacturers with international B2B buyers.",
    href: "/export-services",
    label: "Industry",
    highlight: "B2B supplier network",
  },
]

const solutionsByApplication = [
  {
    icon: GraduationCap,
    title: "Export Education Platform",
    description: "Structured learning paths and certification programs for export professionals.",
    href: "/export-academy",
    label: "Academy",
    highlight: "Certified learning path",
  },
  {
    icon: ShoppingCart,
    title: "Digital Export Marketplace",
    description: "B2B platform connecting Indonesian suppliers with global buyers.",
    href: "/export-services",
    label: "Marketplace",
    highlight: "Supplier-buyer connection",
  },
  {
    icon: HeartHandshake,
    title: "Export Mentorship System",
    description: "One-on-one guidance from experienced export professionals and consultants.",
    href: "/partners",
    label: "Mentorship",
    highlight: "Expert-led guidance",
  },
  {
    icon: Headphones,
    title: "End-to-End Export Support",
    description: "Complete support from documentation to logistics for seamless export operations.",
    href: "/export-services",
    label: "Support",
    highlight: "Documentation to logistics",
  },
]

const solutionGroups = {
  user: {
    eyebrow: "Solution by User",
    title: "Choose the right export path based on your business stage.",
    description:
      "From first-time exporters to export-ready businesses, Inexport helps each user move with a clearer roadmap, better tools, and stronger global access.",
    stat: "4",
    statLabel: "User segments",
    icon: Compass,
    items: solutionsByUser,
  },
  industry: {
    eyebrow: "Solution by Industry",
    title: "Export solutions designed around Indonesia’s strongest sectors.",
    description:
      "Support for high-potential product categories, from fashion and F&B to agriculture, handicraft, and manufacturing.",
    stat: "5",
    statLabel: "Key industries",
    icon: Globe2,
    items: solutionsByIndustry,
  },
  application: {
    eyebrow: "Solution by Application",
    title: "A complete digital ecosystem for modern export growth.",
    description:
      "Combine education, marketplace access, mentorship, and operational support into one export enablement platform.",
    stat: "360°",
    statLabel: "Export support",
    icon: Layers3,
    items: solutionsByApplication,
  },
}

export function SolutionsSection() {
  const [activeTab, setActiveTab] = useState<keyof typeof solutionGroups>("user")

  const activeGroup = solutionGroups[activeTab]
  const ActiveGroupIcon = activeGroup.icon
  const featuredSolution = activeGroup.items[0]
  const FeaturedIcon = featuredSolution.icon

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 top-32 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Our Solutions"
          title="Solutions Tailored for Your Export Needs"
          description="Whether you are a first-time exporter or an established business, we have the right solution for you."
        />

        <Tabs
          defaultValue="user"
          className="mt-12"
          onValueChange={(value) => setActiveTab(value as keyof typeof solutionGroups)}
        >
          <div className="mx-auto max-w-4xl rounded-[2rem] border bg-background/70 p-2 shadow-sm backdrop-blur-xl">
            <TabsList className="grid h-auto w-full grid-cols-1 gap-2 bg-transparent p-0 sm:grid-cols-3">
              <TabsTrigger
                value="user"
                className="group h-auto justify-start rounded-[1.5rem] px-4 py-4 text-left data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border bg-background/70 text-primary group-data-[state=active]:border-primary-foreground/20 group-data-[state=active]:bg-primary-foreground/15 group-data-[state=active]:text-primary-foreground">
                    <Compass className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">By User</span>
                    <span className="block text-xs opacity-70">Exporter stage</span>
                  </span>
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="industry"
                className="group h-auto justify-start rounded-[1.5rem] px-4 py-4 text-left data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border bg-background/70 text-primary group-data-[state=active]:border-primary-foreground/20 group-data-[state=active]:bg-primary-foreground/15 group-data-[state=active]:text-primary-foreground">
                    <Globe2 className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">By Industry</span>
                    <span className="block text-xs opacity-70">Product category</span>
                  </span>
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="application"
                className="group h-auto justify-start rounded-[1.5rem] px-4 py-4 text-left data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border bg-background/70 text-primary group-data-[state=active]:border-primary-foreground/20 group-data-[state=active]:bg-primary-foreground/15 group-data-[state=active]:text-primary-foreground">
                    <Layers3 className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">By Application</span>
                    <span className="block text-xs opacity-70">Platform needs</span>
                  </span>
                </span>
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left dynamic overview */}
            <div className="relative overflow-hidden rounded-[2rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl lg:col-span-5 lg:p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-transparent to-emerald-500/10" />
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />

              <div className="relative flex h-full flex-col justify-between gap-10">
                <div>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    {activeGroup.eyebrow}
                  </div>

                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                    <ActiveGroupIcon className="h-8 w-8" />
                  </div>

                  <h3 className="max-w-md text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {activeGroup.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                    {activeGroup.description}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border bg-background/75 p-4 backdrop-blur">
                    <p className="text-2xl font-semibold tracking-tight">{activeGroup.stat}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{activeGroup.statLabel}</p>
                  </div>

                  <div className="rounded-2xl border bg-background/75 p-4 backdrop-blur">
                    <p className="text-2xl font-semibold tracking-tight">Global</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Built to connect Indonesian products to international markets
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right active content */}
            <div className="lg:col-span-7">
              <TabsContent value="user" className="mt-0">
                <SolutionGrid items={solutionsByUser} />
              </TabsContent>

              <TabsContent value="industry" className="mt-0">
                <SolutionGrid items={solutionsByIndustry} />
              </TabsContent>

              <TabsContent value="application" className="mt-0">
                <SolutionGrid items={solutionsByApplication} />
              </TabsContent>
            </div>
          </div>

          {/* Featured pathway strip */}
          <div className="mt-6 overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
            <div className="relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-background/10 blur-3xl" />
              <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-primary/30 blur-3xl" />

              <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-background/10 text-background ring-1 ring-background/15">
                    <FeaturedIcon className="h-7 w-7" />
                  </div>

                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1 text-xs font-medium text-background/75 ring-1 ring-background/15">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Recommended pathway
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {featuredSolution.title}
                    </h3>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-background/70">
                      {featuredSolution.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <div className="rounded-2xl bg-background/10 px-4 py-3 ring-1 ring-background/15">
                    <p className="text-sm font-semibold">{featuredSolution.highlight}</p>
                    <p className="mt-1 text-xs text-background/60">Based on current selected solution type</p>
                  </div>

                  <Link
                    href={featuredSolution.href}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
                  >
                    Explore Solution
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  )
}

function SolutionGrid({
  items,
}: {
  items: {
    icon: React.ElementType
    title: string
    description: string
    href: string
    label: string
    highlight: string
  }[]
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((solution, index) => {
        const Icon = solution.icon

        return (
          <Link
            key={solution.title}
            href={solution.href}
            className={[
              "group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
              index === 0 ? "sm:col-span-2" : "",
            ].join(" ")}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

            <div className="relative">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-muted/60 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {solution.label}
                  </div>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {solution.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {solution.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {solution.highlight}
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}