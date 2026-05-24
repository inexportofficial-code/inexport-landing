import { SectionHeading } from "@/components/section-heading"
import { FeatureCard } from "@/components/feature-card"
import { GraduationCap, Bot, Users, BarChart3, Truck } from "lucide-react"

const coreFeatures = [
  {
    icon: GraduationCap,
    title: "Export Learning Academy",
    description: "Comprehensive export education with structured courses, from beginner fundamentals to advanced trade strategies.",
  },
  {
    icon: Bot,
    title: "AI Export Assistant",
    description: "Your intelligent companion for export queries, market insights, and documentation guidance available 24/7.",
  },
  {
    icon: Users,
    title: "Global Buyer Matching",
    description: "Connect with verified international buyers looking for Indonesian products across various industries.",
  },
  {
    icon: BarChart3,
    title: "Export Market Intelligence",
    description: "Access real-time market data, trade analytics, and demand insights for strategic export decisions.",
  },
  {
    icon: Truck,
    title: "Logistics & Export Documentation",
    description: "Streamline your export process with digital documentation tools and logistics partner network.",
  },
]

export function CoreFeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Our Core Features"
          title="Everything You Need to Export Successfully"
          description="A complete suite of tools designed to support your export journey from learning to scaling international sales."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
