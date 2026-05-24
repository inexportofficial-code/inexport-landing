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
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe2,
  Handshake,
  Headphones,
  ImageIcon,
  Layers3,
  MessageSquare,
  PackageCheck,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
  Users,
} from "lucide-react"

const services = [
  {
    icon: Users,
    label: "Buyer Access",
    title: "Global Buyer Matching",
    description:
      "Temukan dan hubungkan bisnismu dengan buyer internasional yang relevan berdasarkan kategori produk, negara tujuan, dan kesiapan ekspor.",
    features: [
      "AI-powered buyer recommendation",
      "Verified buyer profile",
      "Buyer interest mapping",
      "B2B communication support",
    ],
    deliverable: "Buyer shortlist & matching insight",
  },
  {
    icon: MessageSquare,
    label: "Consulting",
    title: "Export Consultation",
    description:
      "Dapatkan arahan personal dari tim dan mentor ekspor untuk menyusun strategi masuk pasar, validasi produk, dan langkah operasional.",
    features: [
      "One-on-one consultation",
      "Export readiness review",
      "Market entry planning",
      "Risk and opportunity mapping",
    ],
    deliverable: "Export action plan",
  },
  {
    icon: FileText,
    label: "Documents",
    title: "Export Documentation Assistance",
    description:
      "Permudah proses persiapan dokumen ekspor dengan guidance, template, checklist, dan review dokumen penting.",
    features: [
      "Commercial invoice guidance",
      "Packing list template",
      "Certificate of origin preparation",
      "Compliance checklist",
    ],
    deliverable: "Document preparation checklist",
  },
  {
    icon: Truck,
    label: "Logistics",
    title: "Logistics & Shipping Support",
    description:
      "Bantu bisnis memahami alur pengiriman internasional, estimasi biaya, freight forwarder, dan proses customs clearance.",
    features: [
      "Freight forwarder connection",
      "Shipping cost estimation",
      "Customs clearance guidance",
      "Shipment tracking coordination",
    ],
    deliverable: "Logistics coordination plan",
  },
]

const processSteps = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "Kita mulai dengan memahami produk, target pasar, kapasitas bisnis, dan tujuan ekspor kamu.",
  },
  {
    step: "02",
    title: "Readiness Review",
    description:
      "Tim INEXPORT menilai kesiapan produk, dokumen, legalitas, pricing, dan kebutuhan operasional.",
  },
  {
    step: "03",
    title: "Service Roadmap",
    description:
      "Kamu mendapatkan arahan layanan yang paling relevan: buyer matching, dokumen, konsultasi, atau logistik.",
  },
  {
    step: "04",
    title: "Execution Support",
    description:
      "Kami bantu proses implementasi, mulai dari koneksi buyer hingga persiapan dokumen dan pengiriman.",
  },
]

const benefits = [
  {
    icon: Globe2,
    title: "Global Buyer Network",
    description:
      "Akses peluang buyer dari berbagai negara dan kategori industri yang relevan dengan produk Indonesia.",
  },
  {
    icon: ShieldCheck,
    title: "Verified & Guided Process",
    description:
      "Proses ekspor dibantu dengan pendekatan yang lebih aman, terarah, dan berbasis kesiapan bisnis.",
  },
  {
    icon: Clock,
    title: "Faster Export Preparation",
    description:
      "Kurangi kebingungan dalam dokumen, riset market, buyer outreach, dan alur pengiriman internasional.",
  },
  {
    icon: Headphones,
    title: "Human + Digital Support",
    description:
      "Gabungan platform digital, AI assistant, mentor, dan support team untuk membantu perjalanan ekspor.",
  },
]

const packages = [
  {
    name: "Starter",
    badge: "For Beginner Exporter",
    description:
      "Untuk bisnis yang baru mulai memahami ekspor dan butuh arahan awal.",
    features: [
      "Export readiness assessment",
      "Basic consultation",
      "Document checklist",
      "Learning recommendation",
    ],
  },
  {
    name: "Growth",
    badge: "For Export Ready Business",
    description:
      "Untuk bisnis yang sudah punya produk siap dan ingin mulai mencari buyer.",
    features: [
      "Buyer matching support",
      "Market opportunity review",
      "Document preparation guidance",
      "B2B communication support",
    ],
  },
  {
    name: "Premium",
    badge: "For Scaling Export",
    description:
      "Untuk bisnis yang ingin ekspor lebih serius dengan support lebih lengkap.",
    features: [
      "Dedicated export support",
      "Advanced market entry planning",
      "Logistics coordination",
      "Ongoing export consultation",
    ],
  },
]

const serviceHighlights = [
  {
    icon: Target,
    title: "Market Direction",
    description: "Tentukan negara tujuan dan peluang pasar yang lebih realistis.",
  },
  {
    icon: FileCheck2,
    title: "Document Readiness",
    description: "Siapkan dokumen utama agar proses ekspor lebih terarah.",
  },
  {
    icon: PackageCheck,
    title: "Shipment Preparation",
    description: "Pahami kebutuhan pengiriman, logistik, dan compliance.",
  },
]

export default function ExportServicesPage() {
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
                  Export Services
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  End-to-End Support untuk Bawa Produkmu ke{" "}
                  <span className="gradient-primary-text">Pasar Global</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  INEXPORT Services membantu bisnis Indonesia menyiapkan proses ekspor
                  secara lebih terarah, mulai dari konsultasi, validasi kesiapan, buyer
                  matching, dokumentasi, hingga dukungan logistik internasional.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Buyer Matching", "Export Consultation", "Documentation Support"].map(
                    (item) => (
                      <div
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                        {item}
                      </div>
                    )
                  )}
                </div>

                <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/contact">
                      Book Consultation
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#services">
                      Explore Services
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

                    <div className="hidden rounded-full bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground sm:block">
                      app.inexport.id/services
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Secure
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-7 text-white sm:p-8">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
                        <Layers3 className="h-3.5 w-3.5" />
                        Export Service Workspace
                      </div>

                      <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                        Manage buyer, documents, consultation, and logistics in one flow.
                      </h2>

                      <div className="mt-8 grid gap-3">
                        {[
                          {
                            icon: Users,
                            title: "Buyer Matching",
                            text: "3 potential buyers found",
                          },
                          {
                            icon: FileText,
                            title: "Documentation",
                            text: "Commercial invoice checklist ready",
                          },
                          {
                            icon: Truck,
                            title: "Logistics",
                            text: "Shipping route estimation prepared",
                          },
                        ].map((item) => {
                          const Icon = item.icon

                          return (
                            <div
                              key={item.title}
                              className="flex items-center justify-between rounded-2xl bg-white/10 p-4 ring-1 ring-white/15"
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold">{item.title}</p>
                                  <p className="mt-1 text-xs text-white/65">{item.text}</p>
                                </div>
                              </div>

                              <BadgeCheck className="h-5 w-5 text-white/80" />
                            </div>
                          )
                        })}
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        <MiniStat value="30+" label="Countries" />
                        <MiniStat value="360°" label="Support" />
                        <MiniStat value="B2B" label="Buyer Access" />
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
                      <p className="text-sm font-semibold">Global Ready Support</p>
                      <p className="text-xs text-muted-foreground">
                        From local business to international market
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Services"
              title="Comprehensive Export Support"
              description="Layanan INEXPORT dirancang untuk membantu bisnis melewati tahap paling penting dalam proses ekspor: buyer, konsultasi, dokumen, dan logistik."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {services.map((service) => (
                <ServiceBlock key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="How It Works"
                  title="Simple Process, Clear Direction"
                  description="Kami bantu menyusun proses ekspor agar lebih jelas, bertahap, dan tidak terasa membingungkan untuk bisnis yang baru mulai maupun yang siap scale."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <ClipboardCheck className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight font-heading">
                    From readiness to real execution.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Bukan hanya konsultasi. INEXPORT membantu menghubungkan strategi,
                    buyer, dokumen, dan kebutuhan operasional ekspor dalam satu alur.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative">
                  <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-[#BC1824] via-[#FFA628] to-[#BC1824]/20" />

                  <div className="space-y-6">
                    {processSteps.map((item) => (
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

        {/* PACKAGES */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Service Packages"
              title="Choose Support Based on Your Export Stage"
              description="Setiap bisnis punya tahap yang berbeda. Pilih jalur layanan yang paling sesuai dengan kesiapan dan target ekspor kamu."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {packages.map((item, index) => (
                <PackageBlock key={item.name} {...item} featured={index === 1} />
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Why INEXPORT Services"
              title="Export Support That Combines Platform, People, and Process"
              description="Kami menggabungkan teknologi digital, buyer access, mentor, dan service support agar proses ekspor terasa lebih praktis."
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="h-full rounded-[2rem] border bg-background p-6 shadow-sm sm:p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/20">
                    <Target className="h-7 w-7" />
                  </div>

                  <h3 className="text-3xl font-bold tracking-tight text-foreground font-heading">
                    Built for Indonesian businesses that want to export smarter.
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    Banyak bisnis punya produk yang bagus, tapi belum tahu cara masuk
                    pasar global. INEXPORT Services membantu memecah proses ekspor menjadi
                    langkah yang lebih mudah dipahami dan bisa dieksekusi.
                  </p>

                  <div className="mt-8 grid gap-3">
                    {serviceHighlights.map((item) => {
                      const Icon = item.icon

                      return (
                        <div key={item.title} className="flex items-start gap-3 border-t pt-4">
                          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {item.title}
                            </p>
                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {benefits.map((benefit) => (
                  <BenefitBlock key={benefit.title} {...benefit} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MEDIA / CASE PLACEHOLDER */}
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
                        Service Case / Video Placeholder
                      </div>

                      <h3 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                        Add real export service stories, consultation footage, or buyer matching demo here.
                      </h3>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-background/65 sm:text-base">
                        Section ini bisa dipakai untuk video penjelasan layanan, dokumentasi
                        konsultasi, testimonial eksportir, atau demo singkat proses buyer
                        matching di INEXPORT app.
                      </p>
                    </div>

                    <div className="relative mt-10 grid gap-3 sm:grid-cols-3">
                      <MiniStat value="Buyer" label="Matching Demo" />
                      <MiniStat value="Docs" label="Checklist Preview" />
                      <MiniStat value="Ship" label="Logistics Flow" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-5">
                <MediaBlock
                  icon={ImageIcon}
                  title="Exporter Consultation Photo"
                  description="Tambahkan foto sesi konsultasi, mentoring ekspor, atau dokumentasi bersama pelaku usaha."
                />
                <MediaBlock
                  icon={BarChart3}
                  title="Market Insight Preview"
                  description="Tampilkan screenshot dashboard, market report, atau insight peluang negara tujuan."
                />
                <MediaBlock
                  icon={Handshake}
                  title="Buyer & Partner Documentation"
                  description="Gunakan untuk menampilkan dokumentasi partner, buyer meeting, atau business matching."
                />
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to Start Your Export Journey?"
          subtitle="Book a consultation and let INEXPORT help you map the right export services for your business stage."
          primaryAction={{ label: "Book Consultation", href: "/contact" }}
          secondaryAction={{ label: "Explore Academy", href: "/export-academy" }}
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

function ServiceBlock({
  icon: Icon,
  label,
  title,
  description,
  features,
  deliverable,
}: {
  icon: ElementType
  label: string
  title: string
  description: string
  features: string[]
  deliverable: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl sm:p-7">
      <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
              <Icon className="h-7 w-7" />
            </div>

            <div>
              <div className="mb-2 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                {label}
              </div>
              <h3 className="text-xl font-semibold text-foreground font-heading">
                {title}
              </h3>
            </div>
          </div>
        </div>

        <p className="text-sm leading-7 text-muted-foreground">
          {description}
        </p>

        <div className="mt-6 grid gap-2">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#BC1824]" />
              {feature}
            </div>
          ))}
        </div>

        <div className="mt-6 border-t pt-5">
          <p className="text-xs font-medium text-muted-foreground">Expected deliverable</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{deliverable}</p>
        </div>

        <Button
          variant="outline"
          className="mt-6 h-11 rounded-full bg-background px-5 font-semibold"
          asChild
        >
          <Link href="/contact">
            Request Service
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}

function PackageBlock({
  name,
  badge,
  description,
  features,
  featured,
}: {
  name: string
  badge: string
  description: string
  features: string[]
  featured?: boolean
}) {
  return (
    <div
      className={[
        "rounded-[2rem] border p-6 shadow-sm sm:p-7",
        featured
          ? "bg-foreground text-background shadow-xl"
          : "bg-background text-foreground",
      ].join(" ")}
    >
      <div
        className={[
          "mb-5 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold",
          featured
            ? "bg-background/10 text-background/75 ring-1 ring-background/15"
            : "bg-[#BC1824]/10 text-[#BC1824]",
        ].join(" ")}
      >
        {badge}
      </div>

      <h3 className="text-2xl font-bold tracking-tight font-heading">
        {name}
      </h3>

      <p
        className={[
          "mt-3 text-sm leading-7",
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
        {features.map((feature) => (
          <div key={feature} className="flex items-start gap-3">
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
              {feature}
            </p>
          </div>
        ))}
      </div>

      <Button
        className={[
          "mt-8 h-11 w-full rounded-full font-semibold",
          featured
            ? "bg-background text-foreground hover:bg-background/90"
            : "gradient-primary border-0 text-white",
        ].join(" ")}
        asChild
      >
        <Link href="/contact">
          Get Started
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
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