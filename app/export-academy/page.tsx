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
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Laptop,
  Library,
  MessageCircle,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Video,
} from "lucide-react"

const academyStats = [
  { value: "50+", label: "Online Courses" },
  { value: "200+", label: "Video Lessons" },
  { value: "Live", label: "Webinar Sessions" },
  { value: "24/7", label: "Self-paced Access" },
]

const learningFormats = [
  {
    icon: Laptop,
    title: "Self-Paced Online Course",
    description:
      "Belajar ekspor kapan saja melalui modul video, materi bacaan, checklist, dan quiz interaktif.",
  },
  {
    icon: Video,
    title: "Live Webinar & Masterclass",
    description:
      "Ikuti sesi live bersama mentor ekspor, praktisi logistik, buyer relation, dan ahli dokumen ekspor.",
  },
  {
    icon: MessageCircle,
    title: "Mentor Discussion",
    description:
      "Diskusi studi kasus, validasi produk, strategi market entry, dan tanya jawab seputar ekspor.",
  },
  {
    icon: Award,
    title: "Certificate of Completion",
    description:
      "Dapatkan sertifikat setelah menyelesaikan learning path dan assessment di dalam platform.",
  },
]

const courses = [
  {
    icon: BookOpen,
    title: "Export Fundamental for Beginners",
    description:
      "Pahami dasar-dasar ekspor, istilah perdagangan internasional, alur proses, risiko, dan peluang pasar global.",
    level: "Beginner",
    duration: "8 hours",
    modules: "12 modules",
    type: "Online Course",
  },
  {
    icon: FileText,
    title: "Export Documentation & Compliance",
    description:
      "Pelajari commercial invoice, packing list, certificate of origin, HS Code, Incoterms, dan dokumen penting lainnya.",
    level: "Intermediate",
    duration: "6 hours",
    modules: "8 modules",
    type: "Workshop",
  },
  {
    icon: Search,
    title: "International Market Research",
    description:
      "Belajar mencari negara tujuan, membaca demand, menganalisis kompetitor, dan menentukan market entry strategy.",
    level: "Intermediate",
    duration: "10 hours",
    modules: "15 modules",
    type: "Online Course",
  },
  {
    icon: TrendingUp,
    title: "Global Buyer Acquisition",
    description:
      "Strategi menemukan buyer global, membuat buyer profile, menyusun offer, dan membangun komunikasi B2B.",
    level: "Advanced",
    duration: "9 hours",
    modules: "10 modules",
    type: "Masterclass",
  },
  {
    icon: Globe2,
    title: "Export Market Entry Strategy",
    description:
      "Pelajari strategi masuk pasar internasional, validasi produk, pricing, channel distribution, dan positioning.",
    level: "Advanced",
    duration: "12 hours",
    modules: "14 modules",
    type: "Online Course",
  },
  {
    icon: BarChart3,
    title: "Export Business Scaling",
    description:
      "Bangun sistem penjualan ekspor yang lebih scalable melalui data, repeat order, distributor, dan partnership.",
    level: "Advanced",
    duration: "11 hours",
    modules: "16 modules",
    type: "Program",
  },
]

const learningPath = [
  {
    step: "01",
    title: "Foundation",
    description:
      "Mulai dari pemahaman dasar ekspor, istilah perdagangan, regulasi umum, dan kesiapan mental bisnis global.",
    lessons: ["Export Basic", "Trade Terms", "Export Mindset"],
  },
  {
    step: "02",
    title: "Readiness",
    description:
      "Validasi kesiapan produk, kapasitas produksi, legalitas, pricing, dokumen, dan operasional bisnis.",
    lessons: ["Product Readiness", "Pricing", "Compliance"],
  },
  {
    step: "03",
    title: "Market Research",
    description:
      "Pelajari cara memilih negara tujuan, menganalisis demand, membaca kompetitor, dan memahami buyer profile.",
    lessons: ["Target Market", "Demand Analysis", "Buyer Persona"],
  },
  {
    step: "04",
    title: "Buyer & Execution",
    description:
      "Bangun strategi komunikasi buyer, siapkan dokumen, negosiasi, pengiriman, dan tindak lanjut penjualan.",
    lessons: ["Buyer Matching", "Documentation", "Logistics"],
  },
]

const webinars = [
  {
    date: "Monthly",
    title: "Export Starter Webinar",
    description:
      "Sesi pengenalan untuk UMKM dan eksportir pemula yang ingin memahami peluang ekspor dari nol.",
    tag: "Beginner Friendly",
  },
  {
    date: "Bi-weekly",
    title: "Market Insight Class",
    description:
      "Update tren pasar, demand produk Indonesia, negara potensial, dan cara membaca peluang ekspor.",
    tag: "Market Intelligence",
  },
  {
    date: "Quarterly",
    title: "Expert Export Masterclass",
    description:
      "Kelas lanjutan bersama praktisi untuk membahas dokumen, buyer negotiation, compliance, dan scaling.",
    tag: "Expert Session",
  },
]

const outcomes = [
  "Understand export fundamentals and international trade workflow",
  "Know how to prepare export documents and product readiness",
  "Learn how to research target markets and buyer opportunities",
  "Build confidence to communicate with potential global buyers",
  "Get a clearer roadmap from local selling to international sales",
]

export default function ExportAcademyPage() {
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
                  INEXPORT Academy
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Belajar Ekspor Online dari Nol sampai{" "}
                  <span className="gradient-primary-text">Siap Go Global</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  INEXPORT Academy adalah pusat pembelajaran ekspor digital yang
                  menggabungkan online course, webinar, live class, mentor session,
                  template dokumen, dan roadmap praktis untuk membantu UMKM dan
                  bisnis Indonesia masuk ke pasar global.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Online Course", "Live Webinar", "Export Certificate"].map((item) => (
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
                    <a
                      href="https://app.inexport.id"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start Learning Now
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#course-catalog">
                      Explore Courses
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Hero Visual */}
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
                      academy.inexport.id
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Learning
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-7 text-white sm:p-8">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
                        <PlayCircle className="h-3.5 w-3.5" />
                        Online Learning Dashboard
                      </div>

                      <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                        Learn export through video lessons, webinars, and expert guidance.
                      </h2>

                      <div className="mt-8 overflow-hidden rounded-2xl bg-white/12 ring-1 ring-white/15 backdrop-blur">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                          <div>
                            <p className="text-sm font-semibold">
                              Export Fundamental Class
                            </p>
                            <p className="mt-1 text-xs text-white/60">
                              Module 04: Finding Global Buyers
                            </p>
                          </div>
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#BC1824]">
                            <PlayCircle className="h-5 w-5" />
                          </div>
                        </div>

                        <div className="grid gap-3 p-4 sm:grid-cols-3">
                          <MiniStat value="12" label="Modules" />
                          <MiniStat value="8h" label="Duration" />
                          <MiniStat value="Cert" label="Included" />
                        </div>
                      </div>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                            <Video className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-semibold">Live Webinar</p>
                          <p className="mt-1 text-xs text-white/65">
                            Monthly export learning session
                          </p>
                        </div>

                        <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                            <GraduationCap className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-semibold">Guided Path</p>
                          <p className="mt-1 text-xs text-white/65">
                            From beginner to export-ready
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-5 hidden rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Certificate Ready</p>
                      <p className="text-xs text-muted-foreground">
                        Complete course and assessment
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {academyStats.map((stat) => (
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

        {/* LEARNING FORMAT */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Learning Experience"
              title="Belajar Ekspor dengan Format yang Lebih Fleksibel"
              description="Tidak hanya kursus biasa. INEXPORT Academy dirancang seperti ekosistem belajar digital dengan video, webinar, mentor, template, dan assessment."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {learningFormats.map((item) => (
                <FeatureBlock key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* COURSE CATALOG */}
        <section
          id="course-catalog"
          className="relative overflow-hidden py-16 sm:py-24 bg-muted/30"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Course Catalog"
              title="Program Pembelajaran Ekspor yang Lebih Terstruktur"
              description="Pilih kelas sesuai kebutuhan bisnis: mulai dari dasar ekspor, dokumen, riset pasar, pencarian buyer, hingga strategi scaling."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.title} {...course} />
              ))}
            </div>
          </div>
        </section>

        {/* LEARNING PATH */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="Learning Path"
                  title="Roadmap Belajar dari Pemula sampai Siap Ekspor"
                  description="Academy ini dibuat bukan sekadar kumpulan video, tapi alur pembelajaran yang membantu kamu naik level secara bertahap."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight font-heading">
                    Learn. Validate. Connect. Export.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Setiap tahap membantu peserta memahami konsep, mempersiapkan bisnis,
                    membaca peluang pasar, dan mengeksekusi proses ekspor dengan lebih percaya diri.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative">
                  <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-[#BC1824] via-[#FFA628] to-[#BC1824]/20" />

                  <div className="space-y-6">
                    {learningPath.map((item) => (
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

                          <div className="mt-5 flex flex-wrap gap-2">
                            {item.lessons.map((lesson) => (
                              <span
                                key={lesson}
                                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                              >
                                {lesson}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WEBINAR */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Webinar & Live Class"
              title="Ikuti Webinar Ekspor dan Sesi Live Bersama Praktisi"
              description="Selain course mandiri, peserta juga bisa belajar melalui webinar, live masterclass, dan sesi diskusi bersama mentor."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {webinars.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[#BC1824]/25 bg-background px-1 pt-6"
                >
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#BC1824]/10 px-3 py-1.5 text-xs font-semibold text-[#BC1824]">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </div>

                  <h3 className="text-xl font-semibold text-foreground font-heading">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="mt-5 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {item.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Learning Outcomes"
                  title="Apa yang Akan Kamu Kuasai?"
                  description="Setelah mengikuti academy, peserta diharapkan punya pemahaman dan arah yang lebih jelas untuk memulai ekspor."
                  centered={false}
                />
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[2rem] border bg-background p-6 shadow-sm sm:p-8">
                  <div className="grid gap-4">
                    {outcomes.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                        <p className="text-sm leading-7 text-muted-foreground">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border-t pt-6">
                    <Button
                      className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white"
                      asChild
                    >
                      <a
                        href="https://app.inexport.id"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Access Academy Dashboard
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Start Learning Export with INEXPORT Academy"
          subtitle="Bangun pemahaman ekspor dari dasar, ikuti webinar, pelajari dokumen, validasi market, dan siapkan bisnismu menuju pasar global."
          primaryAction={{ label: "Start Learning", href: "/export-academy" }}
          secondaryAction={{ label: "Book Consultation", href: "/contact" }}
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

function FeatureBlock({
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

function CourseCard({
  icon: Icon,
  title,
  description,
  level,
  duration,
  modules,
  type,
}: {
  icon: ElementType
  title: string
  description: string
  level: string
  duration: string
  modules: string
  type: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
            <Icon className="h-6 w-6" />
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {type}
          </span>
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-foreground font-heading">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {description}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-2 border-t pt-5">
          <MetaItem icon={GraduationCap} value={level} />
          <MetaItem icon={Clock} value={duration} />
          <MetaItem icon={Library} value={modules} />
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#BC1824]">
          View Course
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  )
}

function MetaItem({
  icon: Icon,
  value,
}: {
  icon: ElementType
  value: string
}) {
  return (
    <div>
      <Icon className="mb-2 h-4 w-4 text-[#BC1824]" />
      <p className="text-xs font-medium text-muted-foreground">{value}</p>
    </div>
  )
}