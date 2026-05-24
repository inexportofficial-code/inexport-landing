"use client"

import { SectionHeading } from "@/components/section-heading"
import { Globe, BookOpen, BarChart3, Network } from "lucide-react"

const features = [
  {
    icon: BookOpen,
    label: "Education",
    desc: "Belajar export dari basic sampai advanced",
  },
  {
    icon: Globe,
    label: "Technology",
    desc: "Platform berbasis AI untuk scale global",
  },
  {
    icon: BarChart3,
    label: "Data & Insights",
    desc: "Market intelligence untuk keputusan export",
  },
  {
    icon: Network,
    label: "Buyer Connection",
    desc: "Terhubung langsung ke buyer global",
  },
]

export function AboutSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-background overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#BC1824]/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#FFA628]/10 blur-3xl rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <SectionHeading
              badge="Who We Are"
              title="Ekosistem Digital untuk Scale Bisnis ke Pasar Global"
              description="INEXPORT membantu bisnis Indonesia naik kelas melalui kombinasi edukasi, AI, data market, dan koneksi buyer global dalam satu platform terintegrasi."
              centered={false}
            />

            {/* FEATURES */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((feature) => (
                <div
                  key={feature.label}
                  className="group relative p-5 rounded-2xl border border-border/50 bg-card/60 backdrop-blur-xl hover:shadow-lg transition-all duration-300"
                >
                  {/* gradient hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-[#BC1824]/5 to-[#FFA628]/5" />

                  <div className="relative flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#BC1824]/15 to-[#FFA628]/15 flex items-center justify-center group-hover:scale-110 transition">
                      <feature.icon className="h-5 w-5 text-[#BC1824]" />
                    </div>

                    <div>
                      <p className="font-semibold text-foreground">
                        {feature.label}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* STATS */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-bold text-[#BC1824]">1000+</p>
                <p className="text-sm text-muted-foreground">UMKM Ready Export</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#BC1824]">50+</p>
                <p className="text-sm text-muted-foreground">Negara Tujuan</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#BC1824]">AI Powered</p>
                <p className="text-sm text-muted-foreground">Export Assistant</p>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative">
            <div className="relative rounded-3xl p-8 border border-border/50 bg-card/60 backdrop-blur-xl overflow-hidden">

              {/* glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/5 to-[#FFA628]/5" />

              <div className="relative aspect-square">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  
                  {/* Outer Rings */}
                  <circle cx="200" cy="200" r="150" fill="none" stroke="#BC1824" strokeWidth="1.5" opacity="0.2" />
                  <circle cx="200" cy="200" r="120" fill="none" stroke="#FFA628" strokeWidth="1" opacity="0.3" strokeDasharray="4,6" />
                  <circle cx="200" cy="200" r="90" fill="none" stroke="#BC1824" strokeWidth="1" opacity="0.2" strokeDasharray="2,4" />

                  {/* Indonesia Core */}
                  <circle cx="200" cy="220" r="10" fill="#BC1824" />
                  <circle cx="200" cy="220" r="22" fill="none" stroke="#BC1824" strokeWidth="2" opacity="0.4" />

                  {/* Pulse Animation */}
                  <circle cx="200" cy="220" r="22" fill="none" stroke="#BC1824" strokeWidth="2" opacity="0.2">
                    <animate
                      attributeName="r"
                      values="22;40"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.4;0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>

                  {/* Routes */}
                  <path d="M200,220 Q280,150 320,120" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="6,6" />
                  <path d="M200,220 Q150,120 100,100" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="6,6" />
                  <path d="M200,220 Q300,200 340,180" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="6,6" />
                  <path d="M200,220 Q100,220 60,200" fill="none" stroke="#FFA628" strokeWidth="2" strokeDasharray="6,6" />

                  {/* Nodes */}
                  <circle cx="320" cy="120" r="6" fill="#FFA628" />
                  <circle cx="100" cy="100" r="6" fill="#FFA628" />
                  <circle cx="340" cy="180" r="6" fill="#FFA628" />
                  <circle cx="60" cy="200" r="6" fill="#FFA628" />

                  {/* Labels */}
                  <text x="320" y="100" textAnchor="middle" className="text-[10px] fill-muted-foreground">Asia</text>
                  <text x="100" y="80" textAnchor="middle" className="text-[10px] fill-muted-foreground">Europe</text>
                  <text x="360" y="180" textAnchor="start" className="text-[10px] fill-muted-foreground">Australia</text>
                  <text x="40" y="220" textAnchor="middle" className="text-[10px] fill-muted-foreground">US</text>

                  {/* Indonesia label */}
                  <text x="200" y="260" textAnchor="middle" className="text-xs font-medium fill-foreground">
                    Indonesia (Origin)
                  </text>
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}