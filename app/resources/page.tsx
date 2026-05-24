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
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  Globe2,
  GraduationCap,
  Layers3,
  Library,
  Newspaper,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Video,
  Wrench,
} from "lucide-react"

const resourceCategories = [
  {
    icon: BookOpen,
    title: "Export Guides",
    description:
      "Panduan langkah demi langkah untuk memahami proses ekspor dari dasar sampai siap jalan.",
    count: "25+ guides",
  },
  {
    icon: BarChart3,
    title: "Market Reports",
    description:
      "Insight pasar, demand produk, tren negara tujuan, dan peluang ekspor potensial.",
    count: "15+ reports",
  },
  {
    icon: FileText,
    title: "Templates & Documents",
    description:
      "Template dokumen ekspor seperti invoice, packing list, checklist, dan SOP dasar.",
    count: "20+ templates",
  },
  {
    icon: Wrench,
    title: "Export Tools",
    description:
      "Calculator, checklist, dan tools sederhana untuk membantu persiapan ekspor.",
    count: "10+ tools",
  },
]

const featuredResources = [
  {
    title: "Complete Guide to Export Documentation",
    category: "Guide",
    description:
      "Pelajari dokumen penting seperti commercial invoice, packing list, certificate of origin, HS Code, dan alur dasar administrasi ekspor.",
    readTime: "15 min read",
    icon: FileCheck2,
    href: "#",
  },
  {
    title: "Southeast Asia Market Opportunity Report",
    category: "Report",
    description:
      "Analisis peluang ekspor ke pasar ASEAN, termasuk kategori produk potensial, demand, dan gambaran buyer behavior.",
    readTime: "25 min read",
    icon: BarChart3,
    href: "#",
  },
  {
    title: "Export Readiness Checklist",
    category: "Checklist",
    description:
      "Checklist sederhana untuk menilai kesiapan produk, legalitas, kapasitas produksi, pricing, dan dokumen awal.",
    readTime: "Interactive",
    icon: CheckCircle2,
    href: "#",
  },
]

const resourceLibrary = [
  {
    type: "Guide",
    title: "How to Start Export from Zero",
    description:
      "Panduan awal untuk UMKM dan eksportir pemula yang ingin memahami proses ekspor secara bertahap.",
    meta: "Beginner · 10 min read",
  },
  {
    type: "Template",
    title: "Commercial Invoice Template",
    description:
      "Template dokumen invoice untuk kebutuhan transaksi ekspor dan komunikasi dengan buyer.",
    meta: "DOCX/PDF · Download",
  },
  {
    type: "Tool",
    title: "Export Pricing Calculator",
    description:
      "Bantu hitung harga ekspor dengan mempertimbangkan biaya produksi, shipping, margin, dan estimasi lainnya.",
    meta: "Spreadsheet · Interactive",
  },
  {
    type: "Article",
    title: "How Indonesian Coffee Brands Enter Global Market",
    description:
      "Insight tentang bagaimana produk lokal dapat membangun positioning untuk pasar internasional.",
    meta: "Case Study · 8 min read",
  },
  {
    type: "Report",
    title: "Food & Beverage Export Regulations",
    description:
      "Ringkasan hal penting untuk kategori F&B seperti sertifikasi, label, izin, dan standar negara tujuan.",
    meta: "Intermediate · 20 min read",
  },
  {
    type: "Replay",
    title: "Webinar Replay: Export Starter Class",
    description:
      "Rekaman webinar untuk memahami peluang ekspor, kesalahan umum eksportir pemula, dan langkah awal.",
    meta: "Video · 45 min",
  },
]

const starterKitItems = [
  "Export readiness checklist",
  "Commercial invoice template",
  "Packing list template",
  "Market research starter guide",
  "Buyer outreach email sample",
  "Export pricing calculator",
]

const learningCollections = [
  {
    icon: GraduationCap,
    title: "Beginner Exporter Pack",
    description:
      "Kumpulan resources untuk pengguna yang baru mulai belajar ekspor dari nol.",
  },
  {
    icon: Target,
    title: "Market Research Pack",
    description:
      "Materi untuk menentukan negara tujuan, membaca demand, dan memahami buyer profile.",
  },
  {
    icon: FileText,
    title: "Documentation Pack",
    description:
      "Template dan panduan dokumen agar proses ekspor terasa lebih terstruktur.",
  },
]

const updates = [
  {
    icon: Newspaper,
    title: "Weekly Export Insight",
    description:
      "Update singkat seputar peluang pasar, tren ekspor, dan tips praktis untuk bisnis Indonesia.",
  },
  {
    icon: Calendar,
    title: "Webinar Schedule",
    description:
      "Jadwal live class dan webinar tentang ekspor, buyer, dokumen, market research, dan logistik.",
  },
  {
    icon: Video,
    title: "Video Learning Replay",
    description:
      "Kumpulan video replay dari sesi pembelajaran dan masterclass INEXPORT Academy.",
  },
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-180px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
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
                  Resources Center
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Export Knowledge Hub untuk{" "}
                  <span className="gradient-primary-text">Bisnis Go Global</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  Akses panduan ekspor, market report, template dokumen, webinar replay,
                  checklist, dan tools praktis untuk membantu bisnis Indonesia memahami
                  proses ekspor dengan lebih mudah.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Guides", "Templates", "Market Reports", "Webinar Replay"].map((item) => (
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
                    <Link href="#resource-library">
                      Explore Resources
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#starter-kit">
                      Download Starter Kit
                      <Download className="ml-2 h-4 w-4" />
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
                      inexport.id/resources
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
                        <Library className="h-3.5 w-3.5" />
                        Digital Resource Library
                      </div>

                      <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                        Learn, download, watch, and prepare your export journey.
                      </h2>

                      <div className="mt-8 grid gap-3">
                        {[
                          {
                            icon: BookOpen,
                            title: "Export Guide",
                            text: "Step-by-step learning material",
                          },
                          {
                            icon: BarChart3,
                            title: "Market Report",
                            text: "Demand and country insights",
                          },
                          {
                            icon: FileText,
                            title: "Document Template",
                            text: "Ready-to-use export documents",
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

                              <ArrowRight className="h-4 w-4 text-white/70" />
                            </div>
                          )
                        })}
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        <MiniStat value="100+" label="Articles" />
                        <MiniStat value="50+" label="Downloads" />
                        <MiniStat value="Live" label="Updates" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-5 hidden rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Download className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Free Starter Kit</p>
                      <p className="text-xs text-muted-foreground">
                        Checklist, template, and guide
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORY */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Resource Categories"
              title="Find the Right Export Resources"
              description="Pilih resource berdasarkan kebutuhanmu: belajar dasar ekspor, riset market, dokumen, atau tools pendukung."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {resourceCategories.map((category) => (
                <CategoryBlock key={category.title} {...category} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Featured Resources"
              title="Start with These Essential Materials"
              description="Resource pilihan yang paling cocok untuk eksportir pemula dan bisnis yang sedang mempersiapkan ekspor pertama."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {featuredResources.map((resource, index) => (
                <FeaturedResource key={resource.title} {...resource} featured={index === 0} />
              ))}
            </div>
          </div>
        </section>

        {/* RESOURCE LIBRARY */}
        <section
          id="resource-library"
          className="relative overflow-hidden py-16 sm:py-24 bg-background"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <SectionHeading
                  badge="Library"
                  title="Browse the Export Resource Library"
                  description="Kumpulan artikel, tools, template, report, dan video yang bisa kamu gunakan untuk mempercepat proses belajar ekspor."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Search className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight font-heading">
                    Search by need, not just by topic.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Gunakan resource sesuai tahap ekspor kamu: belajar dasar, riset pasar,
                    siapkan dokumen, cari buyer, atau hitung pricing.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-border rounded-[2rem] border bg-background px-5 shadow-sm sm:px-6">
                  {resourceLibrary.map((item) => (
                    <ResourceRow key={item.title} {...item} />
                  ))}
                </div>

                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 rounded-full bg-background px-6 font-semibold"
                  >
                    View All Resources
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STARTER KIT */}
        <section
          id="starter-kit"
          className="relative overflow-hidden py-16 sm:py-24 bg-muted/30"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <div className="relative h-full overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
                  <div className="relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
                    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />
                    <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#BC1824]/30 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-xs font-medium text-background/70 ring-1 ring-background/15">
                        <Download className="h-3.5 w-3.5" />
                        Free Download
                      </div>

                      <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                        Export Starter Kit for Indonesian Businesses
                      </h2>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-background/65 sm:text-base">
                        Download paket awal untuk memahami kesiapan ekspor, dokumen dasar,
                        riset market, buyer outreach, dan perhitungan harga ekspor.
                      </p>
                    </div>

                    <div className="relative mt-10">
                      <div className="grid gap-3 sm:grid-cols-2">
                        {starterKitItems.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 rounded-2xl bg-background/10 px-4 py-3 text-sm text-background/75 ring-1 ring-background/15"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFA628]" />
                            {item}
                          </div>
                        ))}
                      </div>

                      <Button
                        size="lg"
                        className="mt-8 h-12 rounded-full bg-background px-6 font-semibold text-foreground hover:bg-background/90"
                      >
                        Download Free Kit
                        <Download className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-5">
                <div className="rounded-[2rem] border bg-background p-6 shadow-sm">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                    <TrendingUp className="h-7 w-7" />
                  </div>

                  <p className="text-4xl font-bold gradient-primary-text font-heading">
                    10,000+
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Starter kits downloaded by aspiring exporters and Indonesian businesses.
                  </p>
                </div>

                {learningCollections.map((item) => (
                  <CollectionBlock key={item.title} {...item} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MEDIA / UPDATE */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Learning Updates"
              title="More Than Reading Materials"
              description="Resources INEXPORT juga bisa berisi webinar replay, video pembelajaran, update market, dan dokumentasi edukasi ekspor."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {updates.map((item) => (
                <UpdateBlock key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        <CTASection
          title="Need Personalized Export Guidance?"
          subtitle="Our export specialists can help you choose the right guides, reports, tools, and templates based on your business needs."
          primaryAction={{ label: "Talk to an Expert", href: "/contact" }}
          secondaryAction={{ label: "Explore Academy", href: "/export-academy" }}
          showAppButton={true}
        />
      </main>

      <Footer />
    </div>
  )
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
      <p className="text-xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-white/65">{label}</p>
    </div>
  )
}

function CategoryBlock({
  icon: Icon,
  title,
  description,
  count,
}: {
  icon: ElementType
  title: string
  description: string
  count: string
}) {
  return (
    <div className="group border-t border-[#BC1824]/25 bg-background px-1 pt-6">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824] transition-all duration-300 group-hover:bg-[#BC1824] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-lg font-semibold text-foreground font-heading">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {description}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#BC1824]">{count}</span>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#BC1824]" />
      </div>
    </div>
  )
}

function FeaturedResource({
  icon: Icon,
  title,
  category,
  description,
  readTime,
  href,
  featured,
}: {
  icon: ElementType
  title: string
  category: string
  description: string
  readTime: string
  href: string
  featured?: boolean
}) {
  return (
    <Link
      href={href}
      className={[
        "group relative overflow-hidden rounded-[1.75rem] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        featured
          ? "bg-foreground text-background"
          : "bg-background text-foreground",
      ].join(" ")}
    >
      <div className="relative">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div
            className={[
              "flex h-12 w-12 items-center justify-center rounded-xl",
              featured
                ? "bg-background/10 text-background ring-1 ring-background/15"
                : "bg-[#BC1824]/10 text-[#BC1824]",
            ].join(" ")}
          >
            <Icon className="h-6 w-6" />
          </div>

          <Badge
            variant="secondary"
            className={
              featured
                ? "bg-background/10 text-background/75 hover:bg-background/10"
                : "bg-[#BC1824]/10 text-[#BC1824] hover:bg-[#BC1824]/10"
            }
          >
            {category}
          </Badge>
        </div>

        <h3 className="text-xl font-semibold tracking-tight font-heading">
          {title}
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
            "mt-6 flex items-center justify-between border-t pt-5",
            featured ? "border-background/10" : "border-border",
          ].join(" ")}
        >
          <div
            className={[
              "flex items-center gap-2 text-sm",
              featured ? "text-background/55" : "text-muted-foreground",
            ].join(" ")}
          >
            {readTime === "Interactive" ? (
              <Eye className="h-4 w-4" />
            ) : (
              <Clock className="h-4 w-4" />
            )}
            {readTime}
          </div>

          <span
            className={[
              "inline-flex items-center gap-2 text-sm font-semibold",
              featured ? "text-background" : "text-[#BC1824]",
            ].join(" ")}
          >
            Open
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}

function ResourceRow({
  type,
  title,
  description,
  meta,
}: {
  type: string
  title: string
  description: string
  meta: string
}) {
  return (
    <div className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-2xl">
        <div className="mb-3 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {type}
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-foreground font-heading">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          {description}
        </p>

        <p className="mt-3 text-xs font-medium text-[#BC1824]">
          {meta}
        </p>
      </div>

      <Button
        variant="ghost"
        className="w-fit rounded-full px-4 text-[#BC1824] hover:bg-[#BC1824]/10 hover:text-[#BC1824]"
      >
        View
        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Button>
    </div>
  )
}

function CollectionBlock({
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

function UpdateBlock({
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

      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#BC1824]">
        Explore Update
        <ArrowRight className="h-4 w-4" />
      </div>
    </div>
  )
}