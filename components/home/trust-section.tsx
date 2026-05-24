import { Building2, GraduationCap, Users, Briefcase, Handshake } from "lucide-react"

const trustItems = [
  { icon: Building2, label: "MSME Exporters" },
  { icon: Users, label: "Export Mentors" },
  { icon: GraduationCap, label: "Universities" },
  { icon: Briefcase, label: "Trade Communities" },
  { icon: Handshake, label: "Business Partners" },
]

export function TrustSection() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          Trusted by Indonesian exporters and partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-4 py-2 rounded-xl bg-card border border-border/50 shadow-sm"
            >
              <item.icon className="h-5 w-5 text-[#BC1824]" />
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
