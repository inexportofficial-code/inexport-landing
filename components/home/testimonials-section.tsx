import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Quote,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const testimonials = [
  {
    quote:
      "INEXPORT helped us expand our specialty coffee brand to Singapore and Malaysia. The buyer matching feature connected us with the right distributors, and the export documentation tools saved us countless hours.",
    author: "Andi Pratama",
    role: "Founder",
    company: "Nusantara Coffee Co.",
    category: "Coffee Exporter",
    market: "Singapore & Malaysia",
    result: "New distributor access",
    initials: "AP",
  },
  {
    quote:
      "As a handicraft MSME, export documentation was always intimidating. The step-by-step guidance and template library made our first export to Japan possible. Now we ship to 5 countries!",
    author: "Sri Wahyuni",
    role: "Owner",
    company: "Batik Sekar Jaya",
    category: "Handicraft MSME",
    market: "Japan",
    result: "Ships to 5 countries",
    initials: "SW",
  },
  {
    quote:
      "The AI Export Assistant is like having an export consultant available 24/7. It helped us validate market demand in Europe before we invested in product certification.",
    author: "Budi Santoso",
    role: "Export Manager",
    company: "Indo Spice Foods",
    category: "Food Export",
    market: "Europe",
    result: "Market demand validated",
    initials: "BS",
  },
]

const proofStats = [
  {
    icon: Users,
    value: "MSME",
    label: "Friendly export guidance",
  },
  {
    icon: Globe2,
    value: "Global",
    label: "Buyer and market access",
  },
  {
    icon: TrendingUp,
    value: "Scale",
    label: "From first shipment to growth",
  },
]

export function TestimonialsSection() {
  const featured = testimonials[0]

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Success Stories"
          title="From Local Heroes to Global Players"
          description="See how Indonesian businesses are achieving export success with INEXPORT."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Featured testimonial */}
          <div className="group relative overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-2xl shadow-black/10 lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFA628]/20 blur-3xl transition-transform duration-500 group-hover:scale-125" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#BC1824]/30 blur-3xl" />

              <div className="relative">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-xs font-medium text-background/75 ring-1 ring-background/15">
                  <Sparkles className="h-3.5 w-3.5" />
                  Featured Success Story
                </div>

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                  <Quote className="h-8 w-8" />
                </div>

                <p className="text-xl font-medium leading-9 tracking-tight sm:text-2xl">
                  “{featured.quote}”
                </p>
              </div>

              <div className="relative mt-10">
                <div className="mb-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15">
                    <p className="text-xs font-medium text-background/60">
                      Market Reached
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {featured.market}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15">
                    <p className="text-xs font-medium text-background/60">
                      Key Result
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {featured.result}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 border-t border-background/10 pt-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-sm font-bold text-white shadow-lg">
                    {featured.initials}
                  </div>

                  <div>
                    <p className="font-semibold">{featured.author}</p>
                    <p className="mt-1 text-sm text-background/60">
                      {featured.role}, {featured.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right testimonial grid */}
          <div className="grid gap-6 lg:col-span-7">
            {/* Proof strip */}
            <div className="grid gap-4 md:grid-cols-3">
              {proofStats.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.label}
                    className="rounded-[1.5rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="text-xl font-bold tracking-tight text-foreground">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Other testimonials */}
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.slice(1).map((testimonial, index) => (
                <div
                  key={testimonial.author}
                  className={[
                    "group relative overflow-hidden rounded-[2rem] border bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl",
                    index === 1 ? "md:translate-y-8" : "",
                  ].join(" ")}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#BC1824]/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                  <div className="relative">
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="inline-flex items-center gap-1 rounded-full bg-[#FFA628]/10 px-3 py-1.5 text-xs font-semibold text-[#BC1824]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="h-3.5 w-3.5 fill-current"
                          />
                        ))}
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#BC1824]">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-sm font-bold text-white shadow-lg shadow-[#BC1824]/20">
                      {testimonial.initials}
                    </div>

                    <p className="text-sm leading-7 text-muted-foreground">
                      “{testimonial.quote}”
                    </p>

                    <div className="mt-6 rounded-2xl border bg-muted/35 p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BC1824]" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {testimonial.result}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Market: {testimonial.market}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 border-t pt-5">
                      <p className="font-semibold text-foreground">
                        {testimonial.author}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                      <p className="mt-2 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        {testimonial.category}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom statement */}
            <div className="overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl md:mt-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                    <Globe2 className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      Built for Indonesian businesses ready to go global.
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      From learning export basics to finding buyers and preparing documents,
                      INEXPORT helps turn local potential into global opportunity.
                    </p>
                  </div>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2 rounded-full border bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Export success ecosystem
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}