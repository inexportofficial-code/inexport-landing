import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, BookOpen, ClipboardCheck, Search, Link2, FileText } from "lucide-react"

const platformFeatures = [
  {
    icon: BookOpen,
    title: "Export Course Library",
    description: "Access comprehensive courses covering all aspects of international trade.",
  },
  {
    icon: ClipboardCheck,
    title: "Export Readiness Assessment",
    description: "Evaluate your business readiness for international markets.",
  },
  {
    icon: Search,
    title: "Market Research Tools",
    description: "Research target markets with data-driven insights and analytics.",
  },
  {
    icon: Link2,
    title: "Buyer Connection System",
    description: "Get matched with verified international buyers in your industry.",
  },
  {
    icon: FileText,
    title: "Export Document Templates",
    description: "Access ready-to-use templates for all export documentation needs.",
  },
]

export function PlatformFeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Features List */}
          <div>
            <SectionHeading
              badge="Platform Features"
              title="Powerful Tools for Export Success"
              description="Our platform provides everything you need to manage your export business efficiently."
              centered={false}
            />

            <div className="mt-8 space-y-4">
              {platformFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-[#BC1824]/30 transition-colors"
                >
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-[#BC1824]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground font-heading">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="mt-8 gradient-primary text-white border-0" asChild>
              <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Open Inexport App
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* App Preview */}
          <div className="relative">
            <Card className="rounded-3xl overflow-hidden border border-border/50 shadow-xl">
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-[#BC1824] to-[#FFA628] p-6 text-white">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold font-heading">IN</span>
                    <span className="text-xl font-bold font-heading">EXPORT</span>
                    <span className="text-xs opacity-80 ml-2">App</span>
                  </div>
                  <p className="mt-2 text-sm text-white/80">Your export journey, simplified.</p>
                </div>
                <div className="p-6 space-y-4 bg-card">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Courses", value: "50+" },
                      { label: "Buyers", value: "1K+" },
                      { label: "Markets", value: "30+" },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center p-3 rounded-xl bg-muted/50">
                        <p className="text-2xl font-bold text-[#BC1824] font-heading">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quick Actions */}
                  <div className="space-y-2">
                    {["Start Learning", "Find Buyers", "Check Readiness"].map((action) => (
                      <div
                        key={action}
                        className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border/50"
                      >
                        <span className="text-sm font-medium text-foreground">{action}</span>
                        <div className="h-2 w-2 rounded-full bg-[#FFA628]" />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
