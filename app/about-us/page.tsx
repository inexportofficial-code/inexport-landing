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
  BadgeCheck,
  BookOpen,
  Boxes,
  Building2,
  CheckCircle2,
  Code2,
  Crown,
  Eye,
  FileText,
  Globe2,
  GraduationCap,
  Handshake,
  Heart,
  ImageIcon,
  Lightbulb,
  MapPin,
  Megaphone,
  Network,
  PlayCircle,
  Quote,
  Rocket,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Video,
} from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We continuously evolve our platform to meet the changing needs of Indonesian exporters.",
  },
  {
    icon: Heart,
    title: "Empowerment",
    description:
      "We believe every Indonesian business has the potential to succeed in global markets.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We build a supportive ecosystem where exporters, mentors, and partners thrive together.",
  },
  {
    icon: Globe2,
    title: "Global Impact",
    description:
      "We are committed to putting Indonesian products on the world map.",
  },
]

const team = [
  {
    name: "Ahmad Rizky",
    role: "Chief Executive Officer",
    shortRole: "CEO",
    icon: Crown,
    bio: "Leads the company vision, export ecosystem strategy, and long-term partnerships for INEXPORT.",
    focus: "Vision & Business Strategy",
  },
  {
    name: "Dewi Sartika",
    role: "Chief Technology Officer",
    shortRole: "CTO",
    icon: Code2,
    bio: "Builds the technology foundation behind the digital export platform, AI tools, and product infrastructure.",
    focus: "Technology & AI Platform",
  },
  {
    name: "Budi Santoso",
    role: "Chief Marketing Officer",
    shortRole: "CMO",
    icon: Megaphone,
    bio: "Drives brand growth, export campaign strategy, market education, and community engagement.",
    focus: "Brand & Growth Marketing",
  },
  {
    name: "Siti Nurhaliza",
    role: "Chief Product Officer",
    shortRole: "CPO",
    icon: Boxes,
    bio: "Designs product experience, export learning journeys, and user-centered platform features.",
    focus: "Product & User Experience",
  },
  {
    name: "Raka Pradana",
    role: "Chief Operating Officer",
    shortRole: "COO",
    icon: Settings2,
    bio: "Manages operations, mentor network, service delivery, and partner collaboration workflow.",
    focus: "Operations & Partnerships",
  },
]

const stats = [
  {
    value: "5,000+",
    label: "Businesses Served",
  },
  {
    value: "50+",
    label: "Export Courses",
  },
  {
    value: "30+",
    label: "Target Countries",
  },
  {
    value: "1,000+",
    label: "Buyer Connections",
  },
]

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
    category: "Trade Community",
    initials: "TC",
    logo: "",
  },
  {
    name: "Partner Logo",
    category: "Business Network",
    initials: "BN",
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

const mediaItems = [
  {
    icon: Video,
    title: "Company Profile Video",
    description: "Attach your brand video, founder message, or platform introduction here.",
    type: "Video Placeholder",
  },
  {
    icon: ImageIcon,
    title: "Exporter Community",
    description: "Use this area for workshop, training, or exporter community photos.",
    type: "Image Placeholder",
  },
  {
    icon: ImageIcon,
    title: "Partner Collaboration",
    description: "Show partnership moments, university programs, or trade community events.",
    type: "Image Placeholder",
  },
]

const ecosystemItems = [
  {
    icon: BookOpen,
    title: "Export Education",
    description: "Structured learning paths for beginners, MSMEs, and export-ready businesses.",
  },
  {
    icon: Network,
    title: "Global Connection",
    description: "Buyer matching, mentors, communities, and partners in one export ecosystem.",
  },
  {
    icon: FileText,
    title: "Digital Execution",
    description: "Export readiness, document templates, market insights, and support tools.",
  },
]

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
        <!-- Google tag (gtag.js) -->
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-3ZTBYS0210"></script>
          <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-3ZTBYS0210');
          </script>
      <main>
        {/* Hero Section */}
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
                  className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824] hover:bg-[#BC1824]/15"
                >
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  About INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Empowering Indonesian Businesses to{" "}
                  <span className="gradient-primary-text">Go Global</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  INEXPORT is a digital export ecosystem designed to help Indonesian
                  businesses succeed in international markets through education,
                  technology, buyer access, and strategic connections.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Export Academy", "AI Export Tools", "Global Buyer Access"].map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/export-academy">
                      Explore Academy
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/partners">
                      Become a Partner
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Hero Visual Placeholder */}
              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

                <div className="relative overflow-hidden rounded-[2.25rem] border bg-background/80 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-4">
                  <div className="mb-3 flex items-center justify-between rounded-2xl border bg-muted/40 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#E86C6C]" />
                      <span className="h-3 w-3 rounded-full bg-[#FFA628]" />
                      <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    </div>

                    <div className="hidden rounded-full bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm sm:block">
                      inexport.id/about-us
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Verified
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[1.75rem] border bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-6 text-white sm:p-8">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative flex min-h-[360px] flex-col justify-between">
                      <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
                          <Video className="h-3.5 w-3.5" />
                          Hero Video / Image Placeholder
                        </div>

                        <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                          From Nusantara to the World
                        </h2>

                        <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                          Place your company profile video, export community footage,
                          or product-to-global-market storytelling visual here.
                        </p>
                      </div>

                      <div className="flex items-end justify-between gap-5">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                            <p className="text-2xl font-bold">360°</p>
                            <p className="mt-1 text-xs text-white/65">
                              Export ecosystem
                            </p>
                          </div>

                          <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                            <p className="text-2xl font-bold">Global</p>
                            <p className="mt-1 text-xs text-white/65">
                              Market access
                            </p>
                          </div>
                        </div>

                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-[#BC1824] shadow-2xl">
                          <PlayCircle className="h-8 w-8" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-5 hidden rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Globe2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Digital Export Movement</p>
                      <p className="text-xs text-muted-foreground">
                        Built for Indonesian businesses
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <MissionVisionCard
                icon={Target}
                label="Our Mission"
                title="Making export more accessible for Indonesian businesses."
                description="Membuka akses ekspor yang lebih mudah, terarah, dan berbasis teknologi untuk pelaku usaha Indonesia. We make export accessible for every Indonesian business, regardless of size or experience."
                accent="from-[#BC1824] to-[#FFA628]"
              />

              <MissionVisionCard
                icon={Eye}
                label="Our Vision"
                title="Helping Nusantara products become trusted globally."
                description="Menjadi ekosistem digital ekspor yang membantu produk Nusantara dikenal dan dipercaya di pasar dunia. We envision a world where Indonesian products are celebrated globally."
                accent="from-[#FFA628] to-[#BC1824]"
              />
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Our Story"
                  title="From a Simple Idea to a National Export Movement"
                  description="INEXPORT was born from the belief that Indonesian products have global potential, but many businesses need clearer access to knowledge, tools, buyers, and export support."
                  centered={false}
                />

                <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  <p>
                    Many Indonesian businesses have strong products, but export processes
                    can feel intimidating: regulations, documentation, market research,
                    logistics, buyer validation, and international standards.
                  </p>
                  <p>
                    INEXPORT was created to simplify that journey through a digital
                    ecosystem that combines education, technology, mentorship, and buyer
                    connection.
                  </p>
                  <p>
                    Our goal is to help local businesses move from uncertainty to readiness,
                    from first shipment to sustainable international sales.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 text-center shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                      <div className="relative">
                        <p className="text-3xl font-bold gradient-primary-text font-heading">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl">
                  <div className="grid gap-4 md:grid-cols-3">
                    {ecosystemItems.map((item) => {
                      const Icon = item.icon

                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl bg-muted/40 p-4"
                        >
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-[#BC1824] shadow-sm">
                            <Icon className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-semibold text-foreground">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Media / Attachment Section */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Inside INEXPORT"
              title="Attach Your Photos, Videos, and Brand Story Assets"
              description="Use this section to display company profile videos, training documentation, community activities, partnership moments, or export success stories."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="group relative overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-2xl shadow-black/10">
                  <div className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
                    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFA628]/20 blur-3xl transition-transform duration-500 group-hover:scale-125" />
                    <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#BC1824]/30 blur-3xl" />

                    <div className="relative flex h-full min-h-[420px] flex-col justify-between">
                      <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-xs font-medium text-background/75 ring-1 ring-background/15">
                          <PlayCircle className="h-3.5 w-3.5" />
                          Main Company Video
                        </div>

                        <h3 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                          Put your strongest brand video or company profile visual here.
                        </h3>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-background/65 sm:text-base">
                          Recommended content: founder message, platform introduction,
                          export training footage, partner collaboration video, or a
                          cinematic “From Nusantara to the World” brand story.
                        </p>
                      </div>

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15">
                            <p className="text-sm font-semibold">Video Ratio</p>
                            <p className="mt-1 text-xs text-background/60">
                              16:9 or 21:9 recommended
                            </p>
                          </div>

                          <div className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15">
                            <p className="text-sm font-semibold">Usage</p>
                            <p className="mt-1 text-xs text-background/60">
                              Brand trust & storytelling
                            </p>
                          </div>
                        </div>

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-background text-[#BC1824] shadow-xl">
                          <PlayCircle className="h-10 w-10" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-5">
                {mediaItems.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.title}
                      className="group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      <div className="relative flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
                          <Icon className="h-6 w-6" />
                        </div>

                        <div>
                          <div className="mb-2 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                            {item.type}
                          </div>
                          <h3 className="text-lg font-semibold text-foreground font-heading">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Brand Partners */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-25" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Brand Partners"
              title="A Growing Network for Export Collaboration"
              description="Add partner logos from universities, trade communities, government programs, export mentors, and business networks that support the INEXPORT ecosystem."
            />

            <div className="mt-12 overflow-hidden rounded-[2rem] border bg-background/75 p-4 shadow-sm backdrop-blur-xl sm:p-5">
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

            <div className="mt-8 overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
              <div className="relative overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />
                <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#BC1824]/30 blur-3xl" />

                <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                      <Handshake className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">
                        Partner-ready ecosystem for export growth.
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-background/65">
                        INEXPORT is open for collaboration with education institutions,
                        trade communities, mentors, government programs, and business networks.
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/partners"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
                  >
                    Explore Partnership
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Values"
              title="What Drives Us Forward"
              description="Our core values guide everything we do at INEXPORT."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon

                return (
                  <div
                    key={value.title}
                    className="group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 text-center shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/20 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground font-heading">
                        {value.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Team"
              title="Meet the People Behind INEXPORT"
              description="A leadership team dedicated to building a trusted digital export ecosystem for Indonesian businesses."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {team.map((member, index) => {
                const Icon = member.icon

                return (
                  <div
                    key={member.name}
                    className={[
                      "group relative overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl",
                      index === 1 ? "lg:translate-y-8" : "",
                      index === 3 ? "lg:translate-y-8" : "",
                    ].join(" ")}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#BC1824]/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                    <div className="relative text-center">
                      {/* Photo Placeholder */}
                      <div className="relative mx-auto mb-5 h-36 w-full overflow-hidden rounded-[1.5rem] border bg-muted/40">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/20">
                            <Icon className="h-8 w-8" />
                          </div>
                          <p className="text-xs font-semibold text-muted-foreground">
                            Photo Placeholder
                          </p>
                        </div>
                      </div>

                      <div className="mb-3 inline-flex rounded-full bg-[#BC1824]/10 px-3 py-1 text-xs font-semibold text-[#BC1824]">
                        {member.shortRole}
                      </div>

                      <h3 className="text-lg font-semibold text-foreground font-heading">
                        {member.name}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#BC1824]">
                        {member.role}
                      </p>

                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {member.bio}
                      </p>

                      <div className="mt-5 rounded-2xl border bg-muted/35 p-4 text-left">
                        <div className="flex items-start gap-3">
                          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#BC1824]" />
                          <div>
                            <p className="text-xs font-semibold text-foreground">
                              Focus Area
                            </p>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                              {member.focus}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border bg-background/80 p-6 text-center shadow-sm backdrop-blur-xl">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                <Quote className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-foreground font-heading">
                “We believe Indonesian products deserve a stronger stage in the global market.”
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                Through education, technology, and collaboration, INEXPORT helps businesses
                move from local potential to international opportunity.
              </p>
            </div>
          </div>
        </section>

        {/* Location / Presence */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Our Presence"
                  title="Built in Indonesia, Designed for Global Markets"
                  description="INEXPORT helps local businesses prepare for international opportunities through a connected digital ecosystem."
                  centered={false}
                />

                <div className="mt-6 grid gap-3">
                  {[
                    "Supporting MSMEs and export-ready businesses",
                    "Connecting with mentors, buyers, and partner networks",
                    "Helping products move from local markets to global opportunities",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border bg-muted/35 p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-[2rem] border bg-muted/35 p-6 shadow-sm backdrop-blur-xl sm:p-8">
                  <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFA628]/15 blur-3xl" />
                  <div className="relative min-h-[360px] rounded-[1.75rem] border bg-background/80 p-6">
                    <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/20">
                        <MapPin className="h-10 w-10" />
                      </div>

                      <h3 className="text-2xl font-semibold tracking-tight text-foreground font-heading">
                        Map / Office / Event Photo Placeholder
                      </h3>

                      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                        You can attach an Indonesia map visual, office photo, export training
                        documentation, partner event photo, or community activity image here.
                      </p>

                      <div className="mt-6 inline-flex items-center gap-2 rounded-full border bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground">
                        <Rocket className="h-4 w-4 text-[#BC1824]" />
                        From Indonesia to the global market
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          title="Join Us in This Journey"
          subtitle="Whether you want to become an exporter, mentor, or partner, there is a place for you at INEXPORT."
          primaryAction={{ label: "Become a Partner", href: "/partners" }}
          secondaryAction={{ label: "Contact Us", href: "/contact" }}
          showAppButton={true}
        />
      </main>

      <Footer />
    </div>
  )
}

function MissionVisionCard({
  icon: Icon,
  label,
  title,
  description,
  accent,
}: {
  icon: ElementType
  label: string
  title: string
  description: string
  accent: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] border bg-background/80 p-1 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className={`h-2 rounded-t-[1.75rem] bg-gradient-to-r ${accent}`} />

      <div className="relative overflow-hidden rounded-b-[1.75rem] p-6 sm:p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#BC1824]/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

        <div className="relative">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
            <Icon className="h-7 w-7" />
          </div>

          <div className="mb-3 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {label}
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
