import { SectionHeading } from "@/components/section-heading"
import { Globe, BookOpen, BarChart3, Network } from "lucide-react"

const features = [
  { icon: BookOpen, label: "Education" },
  { icon: Globe, label: "Technology" },
  { icon: BarChart3, label: "Data & Insights" },
  { icon: Network, label: "Buyer Connection" },
]

export function AboutSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <SectionHeading
              badge="Who We Are"
              title="Satu Ekosistem Digital untuk Perjalanan Ekspor"
              description="INEXPORT dirancang untuk membantu bisnis Indonesia naik kelas dari pasar lokal menuju pasar global melalui kombinasi edukasi, teknologi, data, koneksi buyer, dan pendampingan ekspor."
              centered={false}
            />
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50"
                >
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-[#BC1824]" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#BC1824]/5 to-[#FFA628]/5 p-8 border border-border/50">
              {/* World Map Illustration */}
              <div className="aspect-square relative">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  {/* Globe outline */}
                  <circle cx="200" cy="200" r="150" fill="none" stroke="#BC1824" strokeWidth="2" opacity="0.2" />
                  <circle cx="200" cy="200" r="120" fill="none" stroke="#FFA628" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" />
                  <circle cx="200" cy="200" r="90" fill="none" stroke="#BC1824" strokeWidth="1" opacity="0.2" strokeDasharray="3,3" />
                  
                  {/* Indonesia marker */}
                  <circle cx="200" cy="220" r="12" fill="#BC1824" />
                  <circle cx="200" cy="220" r="20" fill="none" stroke="#BC1824" strokeWidth="2" opacity="0.5" />
                  <text x="200" y="260" textAnchor="middle" className="text-xs font-medium fill-foreground">Indonesia</text>
                  
                  {/* Export route lines */}
                  <path d="M200,220 Q280,150 320,120" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="8,4" />
                  <path d="M200,220 Q150,120 100,100" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="8,4" />
                  <path d="M200,220 Q300,200 340,180" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="8,4" />
                  <path d="M200,220 Q100,220 60,200" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="8,4" />
                  
                  {/* Target markets */}
                  <circle cx="320" cy="120" r="8" fill="#FFA628" />
                  <circle cx="100" cy="100" r="8" fill="#FFA628" />
                  <circle cx="340" cy="180" r="8" fill="#FFA628" />
                  <circle cx="60" cy="200" r="8" fill="#FFA628" />
                  
                  {/* Labels */}
                  <text x="320" y="100" textAnchor="middle" className="text-[10px] fill-muted-foreground">Asia Pacific</text>
                  <text x="100" y="80" textAnchor="middle" className="text-[10px] fill-muted-foreground">Europe</text>
                  <text x="360" y="180" textAnchor="start" className="text-[10px] fill-muted-foreground">Australia</text>
                  <text x="40" y="220" textAnchor="middle" className="text-[10px] fill-muted-foreground">Americas</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
