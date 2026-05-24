import { SectionHeading } from "@/components/section-heading"
import { ProcessStep } from "@/components/process-step"

const steps = [
  {
    step: 1,
    title: "Learn Export Fundamentals",
    description: "Start with our structured courses to understand export basics, regulations, and best practices.",
  },
  {
    step: 2,
    title: "Validate Export Readiness",
    description: "Assess your business, products, and operations to ensure you are ready for international markets.",
  },
  {
    step: 3,
    title: "Connect with Global Buyers",
    description: "Get matched with verified international buyers looking for products in your industry.",
  },
  {
    step: 4,
    title: "Manage Export Process",
    description: "Use our tools to handle documentation, compliance, and logistics efficiently.",
  },
  {
    step: 5,
    title: "Scale International Sales",
    description: "Expand to new markets and grow your international business with continuous support.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              badge="How It Works"
              title="Your Path to Export Success"
              description="Follow our proven 5-step process to take your products from local markets to global success."
              centered={false}
            />

            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#BC1824]/5 to-[#FFA628]/5 border border-border/50">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Did you know?</span> Indonesian exports reached over $290 billion in 2023, with MSMEs contributing significantly to this growth. Join the movement and take your products global with INEXPORT.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div>
            {steps.map((step, index) => (
              <ProcessStep
                key={step.step}
                step={step.step}
                title={step.title}
                description={step.description}
                isLast={index === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
