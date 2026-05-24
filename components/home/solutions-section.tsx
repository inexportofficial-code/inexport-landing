"use client"

import { useState } from "react"
import { SectionHeading } from "@/components/section-heading"
import { SolutionCard } from "@/components/solution-card"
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
} from "lucide-react"

const solutionsByUser = [
  {
    icon: Rocket,
    title: "Beginner Exporter",
    description: "Start your export journey with foundational courses and step-by-step guidance.",
    href: "/export-academy",
  },
  {
    icon: Building2,
    title: "MSME / UMKM",
    description: "Scale your local business globally with tailored export solutions and buyer matching.",
    href: "/export-services",
  },
  {
    icon: TrendingUp,
    title: "Export Ready Businesses",
    description: "Accelerate market entry with advanced tools, analytics, and premium buyer access.",
    href: "/export-services",
  },
  {
    icon: UserCheck,
    title: "Export Consultant & Mentor",
    description: "Join our mentor network and help Indonesian businesses succeed in global markets.",
    href: "/partners",
  },
]

const solutionsByIndustry = [
  {
    icon: Shirt,
    title: "Fashion & Apparel",
    description: "Export Indonesian fashion, textiles, and apparel to global fashion markets.",
    href: "/export-services",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverage",
    description: "Bring Indonesian culinary products and beverages to international consumers.",
    href: "/export-services",
  },
  {
    icon: Palette,
    title: "Handicraft",
    description: "Showcase Indonesian craftsmanship and artisanal products worldwide.",
    href: "/export-services",
  },
  {
    icon: Wheat,
    title: "Agriculture & Plantation",
    description: "Export premium Indonesian agricultural products to global markets.",
    href: "/export-services",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Connect Indonesian manufacturers with international B2B buyers.",
    href: "/export-services",
  },
]

const solutionsByApplication = [
  {
    icon: GraduationCap,
    title: "Export Education Platform",
    description: "Structured learning paths and certification programs for export professionals.",
    href: "/export-academy",
  },
  {
    icon: ShoppingCart,
    title: "Digital Export Marketplace",
    description: "B2B platform connecting Indonesian suppliers with global buyers.",
    href: "/export-services",
  },
  {
    icon: HeartHandshake,
    title: "Export Mentorship System",
    description: "One-on-one guidance from experienced export professionals and consultants.",
    href: "/partners",
  },
  {
    icon: Headphones,
    title: "End-to-End Export Support",
    description: "Complete support from documentation to logistics for seamless export operations.",
    href: "/export-services",
  },
]

export function SolutionsSection() {
  const [activeTab, setActiveTab] = useState("user")

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Our Solutions"
          title="Solutions Tailored for Your Export Needs"
          description="Whether you are a first-time exporter or an established business, we have the right solution for you."
        />

        <Tabs defaultValue="user" className="mt-12" onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="user" className="text-sm">By User</TabsTrigger>
            <TabsTrigger value="industry" className="text-sm">By Industry</TabsTrigger>
            <TabsTrigger value="application" className="text-sm">By Application</TabsTrigger>
          </TabsList>

          <TabsContent value="user">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {solutionsByUser.map((solution) => (
                <SolutionCard
                  key={solution.title}
                  icon={solution.icon}
                  title={solution.title}
                  description={solution.description}
                  href={solution.href}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="industry">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutionsByIndustry.map((solution) => (
                <SolutionCard
                  key={solution.title}
                  icon={solution.icon}
                  title={solution.title}
                  description={solution.description}
                  href={solution.href}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="application">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {solutionsByApplication.map((solution) => (
                <SolutionCard
                  key={solution.title}
                  icon={solution.icon}
                  title={solution.title}
                  description={solution.description}
                  href={solution.href}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
