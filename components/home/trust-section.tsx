import {
  Building2,
  GraduationCap,
  Users,
  Briefcase,
  Handshake,
  Globe2,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"

const partnerLogos = [
  {
    name: "Partner Logo",
    category: "Export Partner",
    initials: "EP",
    logo: "",
  },
  {
    name: "Partner Logo",
    category: "University",
    initials: "UN",
    logo: "",
  },
  {
    name: "Partner Logo",
    category: "Business Community",
    initials: "BC",
    logo: "",
  },
  {
    name: "Partner Logo",
    category: "Trade Network",
    initials: "TN",
    logo: "",
  },
  {
    name: "Partner Logo",
    category: "Mentor Network",
    initials: "MN",
    logo: "",
  },
  {
    name: "Partner Logo",
    category: "Government Partner",
    initials: "GP",
    logo: "",
  },
]

const trustItems = [
  {
    icon: Building2,
    label: "MSME Exporters",
    description: "Supporting local businesses to enter global markets.",
  },
  {
    icon: Users,
    label: "Export Mentors",
    description: "Guidance from experienced export professionals.",
  },
  {
    icon: GraduationCap,
    label: "Universities",
    description: "Education ecosystem for future export talents.",
  },
  {
    icon: Briefcase,
    label: "Trade Communities",
    description: "Connecting communities with export opportunities.",
  },
  {
    icon: Handshake,
    label: "Business Partners",
    description: "Collaborative network for export growth.",
  },
]

export function TrustSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-muted/30">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#FFA628]/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#BC1824]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-xs font-semibold text-muted-foreground shadow-sm backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5 text-[#BC1824]" />
            Trusted Ecosystem
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl font-heading">
            Supported by Exporters, Partners, and Growth Ecosystems
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            INEXPORT is built to connect Indonesian businesses with learning access,
            export mentors, trade communities, and global market opportunities.
          </p>
        </div>

        {/* Partner logo placeholder grid */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border bg-background/75 p-4 shadow-sm backdrop-blur-xl sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {partnerLogos.map((partner, index) => (
              <div
                key={`${partner.category}-${index}`}
                className="group relative overflow-hidden rounded-2xl border bg-muted/35 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:bg-background hover:shadow-lg"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mx-auto flex h-16 w-full items-center justify-center rounded-xl border bg-background/80 px-4 shadow-sm">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="max-h-9 max-w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">
                          {partner.initials}
                        </div>
                        <span className="text-xs font-semibold text-muted-foreground">
                          LOGO
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-xs font-semibold text-foreground">
                    {partner.name} {index + 1}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                    {partner.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust categories */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {trustItems.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-[1.5rem] border bg-background/75 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                <div className="relative">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#BC1824] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background/70 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#BC1824]">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="text-sm font-semibold text-foreground">
                    {item.label}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom proof strip */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
          <div className="relative overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />
            <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#BC1824]/30 blur-3xl" />

            <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                  <Globe2 className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    From local businesses to global export opportunities.
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-background/65">
                    A partner-ready ecosystem designed to support Indonesian exporters,
                    mentors, communities, universities, and business networks.
                  </p>
                </div>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-xs font-semibold text-background/75 ring-1 ring-background/15">
                <ShieldCheck className="h-4 w-4 text-emerald-300" />
                Trusted partner network
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}