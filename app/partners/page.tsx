import Link from "next/link"
import type { ElementType } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Handshake,
  ImageIcon,
  Layers3,
  Lightbulb,
  MapPin,
  Network,
  PackageCheck,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
  Users,
  Video,
} from "lucide-react"

const partnerCategories = [
  {
    icon: Truck,
    title: "Logistics Partners",
    description:
      "Kolaborasi dengan shipping, freight forwarding, warehousing, dan customs support untuk membantu proses pengiriman ekspor.",
    partners: ["JNE Logistics", "Pos Indonesia", "DB Schenker", "DHL Express"],
  },
  {
    icon: Building2,
    title: "Government Programs",
    description:
      "Kolaborasi dengan program pemerintah, lembaga perdagangan, dan inisiatif penguatan ekspor nasional.",
    partners: ["Kemendag RI", "BKPM", "KADIN Indonesia", "LPEI"],
  },
  {
    icon: Users,
    title: "Trade Communities",
    description:
      "Kemitraan dengan asosiasi, komunitas bisnis, dan jaringan eksportir untuk memperluas akses edukasi dan peluang pasar.",
    partners: ["APINDO", "GAPMMI", "ASITA", "GPEI"],
  },
  {
    icon: GraduationCap,
    title: "University & Training Partners",
    description:
      "Kolaborasi akademik untuk pelatihan ekspor, kurikulum, riset, student program, dan pengembangan talenta ekspor.",
    partners: ["Universitas Trisakti", "ITB", "UI", "UGM"],
  },
  {
    icon: Code2,
    title: "Technology Partners",
    description:
      "Integrasi dengan solusi digital, data, AI, fintech, marketplace, dan tools pendukung operasional ekspor.",
    partners: ["Tech Provider", "Data Platform", "Fintech Partner", "SaaS Tools"],
  },
  {
    icon: Handshake,
    title: "Mentor & Consultant Network",
    description:
      "Jaringan mentor, konsultan, dan praktisi ekspor yang membantu bisnis memahami strategi dan eksekusi pasar global.",
    partners: ["Export Mentor", "Trade Advisor", "Business Coach", "Market Expert"],
  },
]

const featuredPartners = [
  {
    name: "Universitas Trisakti",
    type: "Academic Partner",
    initials: "UT",
    description:
      "Strategic partnership for export education curriculum, research collaboration, student program, and export training development.",
    benefits: [
      "Joint certification programs",
      "Student internship opportunities",
      "Research collaboration",
      "Export training workshops",
    ],
  },
  {
    name: "PT Tartaruga Logistics",
    type: "Logistics Partner",
    initials: "TL",
    description:
      "Premier logistics partner supporting shipping consultation, freight handling, customs guidance, and export delivery workflow.",
    benefits: [
      "Shipping rate support",
      "Priority handling",
      "Real-time tracking workflow",
      "Customs clearance guidance",
    ],
  },
  {
    name: "Export Mentor Network",
    type: "Mentor Partner",
    initials: "EM",
    description:
      "A network of export practitioners and consultants helping MSMEs understand export readiness, market entry, and buyer communication.",
    benefits: [
      "Mentor-led learning sessions",
      "Business readiness review",
      "Export case study discussion",
      "Practical market guidance",
    ],
  },
]

const partnerLogos = [
  { name: "Partner Logo", category: "Academic", initials: "AC", logo: "" },
  { name: "Partner Logo", category: "Logistics", initials: "LG", logo: "" },
  { name: "Partner Logo", category: "Government", initials: "GV", logo: "" },
  { name: "Partner Logo", category: "Community", initials: "CM", logo: "" },
  { name: "Partner Logo", category: "Technology", initials: "TC", logo: "" },
  { name: "Partner Logo", category: "Mentor", initials: "MT", logo: "" },
]

const partnershipBenefits = [
  {
    icon: Globe2,
    title: "Extended Market Reach",
    description:
      "Perluas jangkauan layanan, program, atau produkmu ke komunitas bisnis Indonesia yang ingin masuk pasar global.",
  },
  {
    icon: Handshake,
    title: "Co-Branding Opportunities",
    description:
      "Bangun program bersama seperti webinar, export bootcamp, workshop, campaign, dan publikasi edukasi.",
  },
  {
    icon: Users,
    title: "Community Access",
    description:
      "Terhubung dengan calon eksportir, UMKM, mentor, institusi pendidikan, dan business network di dalam ekosistem.",
  },
  {
    icon: Layers3,
    title: "Platform Integration",
    description:
      "Integrasikan layanan partner ke dalam alur platform INEXPORT, mulai dari edukasi, buyer, dokumen, sampai logistik.",
  },
]

const partnershipTypes = [
  {
    icon: Truck,
    title: "Logistics Partner",
    description:
      "Untuk shipping, freight forwarding, customs clearance, warehousing, dan export delivery support.",
  },
  {
    icon: GraduationCap,
    title: "Academic Partner",
    description:
      "Untuk kampus, training center, sekolah bisnis, dan institusi edukasi yang ingin membuat program ekspor.",
  },
  {
    icon: Users,
    title: "Community Partner",
    description:
      "Untuk komunitas UMKM, asosiasi perdagangan, business club, dan export community.",
  },
  {
    icon: Code2,
    title: "Technology Partner",
    description:
      "Untuk SaaS, data provider, fintech, marketplace, AI tools, dan solusi digital pendukung ekspor.",
  },
  {
    icon: Award,
    title: "Mentor Partner",
    description:
      "Untuk praktisi, konsultan, dan expert yang ingin membantu bisnis Indonesia memahami ekspor.",
  },
]

const collaborationProcess = [
  {
    step: "01",
    title: "Partnership Inquiry",
    description:
      "Partner mengirimkan profil organisasi, bidang kolaborasi, dan tujuan kerja sama melalui form kontak.",
  },
  {
    step: "02",
    title: "Ecosystem Fit Review",
    description:
      "Tim INEXPORT meninjau kecocokan partner dengan kebutuhan eksportir, academy, service, dan platform.",
  },
  {
    step: "03",
    title: "Program Mapping",
    description:
      "Kita susun bentuk kerja sama: webinar, training, service integration, campaign, atau community program.",
  },
  {
    step: "04",
    title: "Launch Collaboration",
    description:
      "Program dijalankan bersama dengan positioning, komunikasi, dan alur support yang jelas.",
  },
]

const impactStats = [
  { value: "6+", label: "Partner Categories" },
  { value: "360°", label: "Export Ecosystem" },
  { value: "B2B", label: "Collaboration Focus" },
  { value: "Global", label: "Market Direction" },
]

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-160px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="text-center lg:col-span-6 lg:text-left">
                <Badge
                  variant="secondary"
                  className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  INEXPORT Partners
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Building a Stronger{" "}
                  <span className="gradient-primary-text">Export Ecosystem</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  INEXPORT berkolaborasi dengan logistics provider, institusi pendidikan,
                  komunitas bisnis, mentor, technology partner, dan program strategis untuk
                  membantu lebih banyak bisnis Indonesia masuk ke pasar global.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Logistics", "University", "Community", "Technology"].map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                      {item} Partner
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#become-partner">
                      Become a Partner
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#partner-network">
                      Explore Network
                    </Link>
                  </Button>
                </div>
              </div>

              {/* HERO VISUAL */}
              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

                <div className="relative overflow-hidden rounded-[2rem] border bg-background/80 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
                  <div className="mb-4 flex items-center justify-between rounded-2xl border bg-muted/40 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#E86C6C]" />
                      <span className="h-3 w-3 rounded-full bg-[#FFA628]" />
                      <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    </div>

                    <div className="hidden rounded-full bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm sm:block">
                      inexport.id/partners
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Verified
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-7 text-white sm:p-8">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
                        <Network className="h-3.5 w-3.5" />
                        Partner Ecosystem Map
                      </div>

                      <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                        Connect education, logistics, technology, and export communities.
                      </h2>

                      <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        {[
                          { icon: GraduationCap, title: "Academy", text: "Training & certification" },
                          { icon: Truck, title: "Logistics", text: "Shipping & customs support" },
                          { icon: Users, title: "Community", text: "Exporter network access" },
                          { icon: Code2, title: "Technology", text: "Platform integration" },
                        ].map((item) => {
                          const Icon = item.icon

                          return (
                            <div
                              key={item.title}
                              className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur"
                            >
                              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                                <Icon className="h-5 w-5" />
                              </div>
                              <p className="text-sm font-semibold">{item.title}</p>
                              <p className="mt-1 text-xs text-white/65">{item.text}</p>
                            </div>
                          )
                        })}
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        <MiniStat value="6+" label="Categories" />
                        <MiniStat value="B2B" label="Network" />
                        <MiniStat value="Global" label="Impact" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-5 hidden rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Handshake className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Open for Collaboration</p>
                      <p className="text-xs text-muted-foreground">
                        Build export ecosystem together
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Stats */}
            <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-background/75 p-5 text-center shadow-sm backdrop-blur-xl"
                >
                  <p className="text-3xl font-bold gradient-primary-text font-heading">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARTNER LOGOS */}
        <section className="relative overflow-hidden py-16 sm:py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-xs font-semibold text-muted-foreground shadow-sm backdrop-blur-xl">
                <BadgeCheck className="h-3.5 w-3.5 text-[#BC1824]" />
                Trusted Partner Network
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl font-heading">
                Supported by Organizations Across the Export Ecosystem
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                Tambahkan logo partner resmi, kampus, komunitas, logistik, dan network bisnis
                yang mendukung perjalanan ekspor bersama INEXPORT.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-[2rem] border bg-muted/30 p-4 shadow-sm sm:p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {partnerLogos.map((partner, index) => (
                  <PartnerLogo key={`${partner.category}-${index}`} {...partner} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PARTNER CATEGORIES */}
        <section
          id="partner-network"
          className="relative overflow-hidden py-16 sm:py-24 bg-muted/30"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Partner Network"
              title="Collaboration Across Multiple Export Support Areas"
              description="INEXPORT membangun jaringan kolaborasi lintas sektor untuk memperkuat edukasi, akses pasar, teknologi, operasional, dan support ekspor."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {partnerCategories.map((category) => (
                <PartnerCategoryBlock key={category.title} {...category} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PARTNERS */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Featured Partners"
              title="Strategic Partnerships Driving Export Growth"
              description="Highlight partner yang berperan dalam edukasi, operasional, mentorship, dan akses ekosistem ekspor."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {featuredPartners.map((partner, index) => (
                <FeaturedPartnerBlock
                  key={partner.name}
                  {...partner}
                  featured={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        {/* BECOME PARTNER */}
        <section
          id="become-partner"
          className="relative overflow-hidden py-16 sm:py-24 bg-muted/30"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="Become a Partner"
                  title="Join the INEXPORT Ecosystem"
                  description="Kami membuka peluang kolaborasi untuk organisasi yang ingin membantu bisnis Indonesia lebih siap, lebih percaya diri, dan lebih terhubung ke pasar global."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight font-heading">
                    Build real export impact together.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Partner bisa berkontribusi melalui edukasi, layanan profesional,
                    integrasi platform, community program, event, webinar, dan support
                    operasional ekspor.
                  </p>
                </div>

                <Button
                  size="lg"
                  className="mt-8 gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white"
                  asChild
                >
                  <Link href="/contact">
                    Apply for Partnership
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  {partnershipBenefits.map((benefit) => (
                    <BenefitBlock key={benefit.title} {...benefit} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARTNERSHIP TYPES */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Partnership Types"
              title="Choose the Right Collaboration Model"
              description="INEXPORT bisa berkolaborasi dengan berbagai jenis partner berdasarkan expertise dan kontribusi terhadap ekosistem ekspor."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {partnershipTypes.map((type) => (
                <PartnershipTypeBlock key={type.title} {...type} />
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Collaboration Process"
                  title="From Partnership Inquiry to Program Launch"
                  description="Proses kolaborasi dibuat sederhana, terarah, dan fokus pada value yang bisa diberikan untuk eksportir Indonesia."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-background p-6 shadow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground font-heading">
                    Clear scope. Clear program. Clear impact.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Kami membantu memetakan bentuk kerja sama agar partner tidak hanya
                    “terdaftar”, tapi benar-benar punya peran dalam journey ekspor pengguna.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative">
                  <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-[#BC1824] via-[#FFA628] to-[#BC1824]/20" />

                  <div className="space-y-6">
                    {collaborationProcess.map((item) => (
                      <div key={item.step} className="relative pl-16">
                        <div className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border bg-background shadow-lg">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">
                            {item.step}
                          </div>
                        </div>

                        <div className="rounded-[1.75rem] border bg-background p-6 shadow-sm">
                          <h3 className="text-xl font-semibold text-foreground font-heading">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MEDIA PLACEHOLDER */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
                  <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
                    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />
                    <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#BC1824]/30 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-xs font-medium text-background/70 ring-1 ring-background/15">
                        <PlayCircle className="h-3.5 w-3.5" />
                        Partner Story / Video Placeholder
                      </div>

                      <h3 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                        Add partner video, collaboration photos, or event documentation here.
                      </h3>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-background/65 sm:text-base">
                        Section ini bisa dipakai untuk menampilkan video partnership,
                        dokumentasi webinar, training kampus, business matching, logistics
                        collaboration, atau event komunitas ekspor.
                      </p>
                    </div>

                    <div className="relative mt-10 grid gap-3 sm:grid-cols-3">
                      <MiniStat value="Webinar" label="Partner Event" />
                      <MiniStat value="Training" label="Academy Program" />
                      <MiniStat value="Network" label="Community Impact" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-5">
                <MediaBlock
                  icon={ImageIcon}
                  title="Partner Event Photo"
                  description="Tambahkan foto kegiatan partner, seminar, workshop, atau community event."
                />
                <MediaBlock
                  icon={Video}
                  title="Collaboration Video"
                  description="Gunakan untuk video aftermovie, company profile partner, atau program highlight."
                />
                <MediaBlock
                  icon={MapPin}
                  title="Regional Partner Activity"
                  description="Tampilkan dokumentasi kegiatan partner di kota atau wilayah tertentu."
                />
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to Build Export Impact Together?"
          subtitle="Join INEXPORT as a partner and help Indonesian businesses learn, connect, and grow into global markets."
          primaryAction={{ label: "Apply for Partnership", href: "/contact" }}
          secondaryAction={{ label: "Book Discussion", href: "/contact" }}
          showAppButton={true}
        />
      </main>

      <Footer />
    </div>
  )
}

function MiniStat({
  value,
  label,
}: {
  value: string
  label: string
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
      <p className="text-xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-white/65">{label}</p>
    </div>
  )
}

function PartnerLogo({
  name,
  category,
  initials,
  logo,
  index,
}: {
  name: string
  category: string
  initials: string
  logo: string
  index: number
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-background p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-lg">
      <div className="relative">
        <div className="mx-auto flex h-16 w-full items-center justify-center rounded-xl border bg-muted/30 px-4">
          {logo ? (
            <img
              src={logo}
              alt={name}
              className="max-h-9 max-w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
            />
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">
                {initials}
              </div>
              <span className="text-xs font-semibold text-muted-foreground">
                LOGO
              </span>
            </div>
          )}
        </div>

        <p className="mt-3 text-xs font-semibold text-foreground">
          {name} {index + 1}
        </p>
        <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
          {category}
        </p>
      </div>
    </div>
  )
}

function PartnerCategoryBlock({
  icon: Icon,
  title,
  description,
  partners,
}: {
  icon: ElementType
  title: string
  description: string
  partners: string[]
}) {
  return (
    <div className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="text-xl font-semibold text-foreground font-heading">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {partners.map((partner) => (
            <span
              key={partner}
              className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function FeaturedPartnerBlock({
  name,
  type,
  initials,
  description,
  benefits,
  featured,
}: {
  name: string
  type: string
  initials: string
  description: string
  benefits: string[]
  featured?: boolean
}) {
  return (
    <div
      className={[
        "rounded-[2rem] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7",
        featured
          ? "bg-foreground text-background"
          : "bg-background text-foreground",
      ].join(" ")}
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div
            className={[
              "mb-3 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold",
              featured
                ? "bg-background/10 text-background/75 ring-1 ring-background/15"
                : "bg-[#BC1824]/10 text-[#BC1824]",
            ].join(" ")}
          >
            {type}
          </div>

          <h3 className="text-2xl font-bold tracking-tight font-heading">
            {name}
          </h3>
        </div>

        <div
          className={[
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-sm font-bold",
            featured
              ? "bg-background/10 text-background ring-1 ring-background/15"
              : "bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white",
          ].join(" ")}
        >
          {initials}
        </div>
      </div>

      <p
        className={[
          "text-sm leading-7",
          featured ? "text-background/65" : "text-muted-foreground",
        ].join(" ")}
      >
        {description}
      </p>

      <div
        className={[
          "mt-6 space-y-3 border-t pt-6",
          featured ? "border-background/10" : "border-border",
        ].join(" ")}
      >
        {benefits.map((benefit) => (
          <div key={benefit} className="flex items-start gap-3">
            <CheckCircle2
              className={[
                "mt-0.5 h-4 w-4 shrink-0",
                featured ? "text-[#FFA628]" : "text-[#BC1824]",
              ].join(" ")}
            />
            <p
              className={[
                "text-sm leading-6",
                featured ? "text-background/70" : "text-muted-foreground",
              ].join(" ")}
            >
              {benefit}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function BenefitBlock({
  icon: Icon,
  title,
  description,
}: {
  icon: ElementType
  title: string
  description: string
}) {
  return (
    <div className="border-t border-[#BC1824]/25 bg-background px-1 pt-6">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-lg font-semibold text-foreground font-heading">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function PartnershipTypeBlock({
  icon: Icon,
  title,
  description,
}: {
  icon: ElementType
  title: string
  description: string
}) {
  return (
    <div className="rounded-[1.5rem] border bg-background p-5 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-lg font-semibold text-foreground font-heading">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

function MediaBlock({
  icon: Icon,
  title,
  description,
}: {
  icon: ElementType
  title: string
  description: string
}) {
  return (
    <div className="rounded-[1.5rem] border bg-background p-5 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-lg font-semibold text-foreground font-heading">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}