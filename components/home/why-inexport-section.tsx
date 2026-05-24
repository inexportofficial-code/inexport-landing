import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Wrench, Globe, Users, Monitor } from "lucide-react"

const benefits = [
  {
    icon: BookOpen,
    title: "Beginner Friendly Export Learning",
    description: "Start from zero with courses designed for first-time exporters. No prior experience needed.",
  },
  {
    icon: Wrench,
    title: "Integrated Export Tools",
    description: "All the tools you need in one platform - from assessment to documentation to tracking.",
  },
  {
    icon: Globe,
    title: "Global Market Access",
    description: "Connect with buyers from 30+ countries actively looking for Indonesian products.",
  },
  {
    icon: Users,
    title: "Mentorship from Export Experts",
    description: "Get guidance from experienced export professionals who have been there before.",
  },
  {
    icon: Monitor,
    title: "Digital End-to-End Export Platform",
    description: "Manage your entire export journey digitally, from learning to scaling international sales.",
  },
]

export function WhyInexportSection() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Why Choose INEXPORT"
          title="The Complete Export Ecosystem"
          description="We combine education, technology, and connections to make export accessible for every Indonesian business."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <Card
              key={benefit.title}
              className={`rounded-2xl border border-border/50 hover:shadow-lg transition-shadow ${
                index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-white mb-4">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground font-heading">{benefit.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
