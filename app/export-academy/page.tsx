import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ElementType } from "react"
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
  Handshake,
  Library,
  MessageCircle,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Users,
  Video,
} from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  metadataBase: new URL("https://inexport.id"),
  title: "INEXPORT Academy | Belajar Ekspor Online untuk UMKM Indonesia",
  description:
    "INEXPORT Academy adalah pusat belajar ekspor online untuk UMKM, eksportir pemula, dan bisnis Indonesia yang ingin memahami dokumen ekspor, riset pasar, buyer, logistik, dan strategi go global.",
  keywords: [
    "INEXPORT Academy",
    "belajar ekspor online",
    "kursus ekspor Indonesia",
    "pelatihan ekspor UMKM",
    "kelas ekspor online",
    "dokumen ekspor",
    "cara mencari buyer luar negeri",
    "riset pasar ekspor",
    "export academy Indonesia",
    "pelatihan ekspor digital",
  ],
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
  alternates: {
    canonical: "/export-academy",
  },
  openGraph: {
    title: "INEXPORT Academy | Belajar Ekspor Online dari Nol",
    description:
      "Belajar ekspor secara bertahap: dasar ekspor, dokumen, riset pasar, buyer, logistik, dan strategi masuk pasar global.",
    url: "https://inexport.id/export-academy",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://inexport.id/logo-inexport.jpeg",
        width: 1200,
        height: 630,
        alt: "INEXPORT Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INEXPORT Academy | Belajar Ekspor Online",
    description:
      "Platform belajar ekspor untuk membantu UMKM dan bisnis Indonesia siap masuk pasar global.",
    images: ["https://inexport.id/logo-inexport.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "INEXPORT",
    url: "https://inexport.id",
    logo: "https://inexport.id/logo-inexport.jpeg",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "INEXPORT Academy",
    url: "https://inexport.id/export-academy",
    headline: "INEXPORT Academy | Belajar Ekspor Online untuk UMKM Indonesia",
    description:
      "Pusat pembelajaran ekspor digital untuk membantu UMKM dan eksportir pemula memahami ekspor dari dasar hingga siap masuk pasar global.",
    isPartOf: {
      "@type": "WebSite",
      name: "INEXPORT",
      url: "https://inexport.id",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "INEXPORT Academy",
    description:
      "Program belajar ekspor online yang membahas dasar ekspor, dokumen, riset pasar, pencarian buyer, logistik, dan strategi go global.",
    provider: {
      "@type": "Organization",
      name: "INEXPORT",
      sameAs: "https://inexport.id",
    },
    educationalLevel: "Beginner to Advanced",
    teaches: [
      "Export fundamentals",
      "Export documentation",
      "International market research",
      "Buyer acquisition",
      "Export logistics",
      "Export business strategy",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://inexport.id",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Export Academy",
        item: "https://inexport.id/export-academy",
      },
    ],
  },
]

const academyStats = [
  { value: "4", label: "Learning Stage" },
  { value: "Live", label: "Webinar Session" },
  { value: "Praktis", label: "Template & Checklist" },
  { value: "Global", label: "Market Orientation" },
]

const learningFormats = [
  {
    icon: BookOpen,
    title: "Modul Bertahap",
    description:
      "Belajar ekspor dari dasar dengan alur yang mudah diikuti: produk, dokumen, pasar, buyer, dan pengiriman.",
  },
  {
    icon: Video,
    title: "Webinar & Live Class",
    description:
      "Ikuti sesi live untuk membahas studi kasus, update peluang pasar, dokumen ekspor, dan strategi masuk pasar.",
  },
  {
    icon: FileText,
    title: "Template Praktis",
    description:
      "Gunakan checklist, contoh dokumen, worksheet riset pasar, dan panduan kesiapan produk untuk latihan mandiri.",
  },
  {
    icon: MessageCircle,
    title: "Diskusi Mentor",
    description:
      "Bahas tantangan bisnis, validasi produk, strategi harga, dan kesiapan ekspor bersama ekosistem pendukung.",
  },
]

const learningPath = [
  {
    step: "01",
    title: "Export Foundation",
    description:
      "Mulai dari memahami apa itu ekspor, alur perdagangan internasional, istilah dasar, risiko, dan mindset bisnis global.",
    lessons: ["Dasar ekspor", "Trade terms", "Export mindset"],
  },
  {
    step: "02",
    title: "Product & Business Readiness",
    description:
      "Cek kesiapan produk, kapasitas produksi, legalitas, packaging, harga, dan kemampuan memenuhi permintaan buyer.",
    lessons: ["Product readiness", "Pricing", "Packaging"],
  },
  {
    step: "03",
    title: "Market Research & Buyer",
    description:
      "Pelajari cara memilih negara tujuan, membaca permintaan pasar, memahami kompetitor, dan menyusun profil buyer.",
    lessons: ["Target market", "Demand analysis", "Buyer profile"],
  },
  {
    step: "04",
    title: "Documentation & Execution",
    description:
      "Pahami dokumen ekspor, komunikasi buyer, negosiasi, logistik, dan langkah awal untuk mulai transaksi internasional.",
    lessons: ["Documents", "Buyer communication", "Logistics"],
  },
]

const courses = [
  {
    icon: BookOpen,
    title: "Export Fundamental for Beginners",
    description:
      "Kelas dasar untuk memahami alur ekspor, istilah perdagangan, peluang global, dan kesiapan awal bisnis.",
    level: "Beginner",
    duration: "8 jam",
    modules: "12 modul",
    type: "Foundation",
  },
  {
    icon: FileText,
    title: "Export Documentation & Compliance",
    description:
      "Pelajari invoice, packing list, COO, HS Code, Incoterms, dan dokumen penting dalam proses ekspor.",
    level: "Intermediate",
    duration: "6 jam",
    modules: "8 modul",
    type: "Workshop",
  },
  {
    icon: Search,
    title: "International Market Research",
    description:
      "Belajar memilih negara tujuan, membaca demand, menganalisis kompetitor, dan menentukan strategi masuk pasar.",
    level: "Intermediate",
    duration: "10 jam",
    modules: "15 modul",
    type: "Research",
  },
  {
    icon: Handshake,
    title: "Global Buyer Acquisition",
    description:
      "Strategi menemukan buyer global, menyusun offer, membangun komunikasi B2B, dan melakukan follow-up.",
    level: "Advanced",
    duration: "9 jam",
    modules: "10 modul",
    type: "Masterclass",
  },
  {
    icon: Truck,
    title: "Export Logistics & Shipping",
    description:
      "Pahami pengiriman, freight forwarding, estimasi biaya, packaging, dan koordinasi logistik ekspor.",
    level: "Intermediate",
    duration: "7 jam",
    modules: "9 modul",
    type: "Logistics",
  },
  {
    icon: BarChart3,
    title: "Export Business Scaling",
    description:
      "Bangun sistem penjualan ekspor yang lebih scalable melalui data, repeat order, distributor, dan partnership.",
    level: "Advanced",
    duration: "11 jam",
    modules: "16 modul",
    type: "Growth",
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
  "Memahami alur dasar ekspor dan istilah perdagangan internasional.",
  "Mengetahui dokumen penting dan kesiapan produk sebelum ekspor.",
  "Mampu membaca peluang negara tujuan dan kebutuhan buyer.",
  "Lebih percaya diri menyusun harga, penawaran, dan komunikasi buyer.",
  "Punya roadmap lebih jelas dari bisnis lokal menuju pasar internasional.",
]

export default function ExportAcademyPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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

                <h1 className="mx-auto max-w-4xl font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl">
                  Belajar ekspor dari nol sampai{" "}
                  <span className="gradient-primary-text">
                    siap masuk pasar global
                  </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
                  INEXPORT Academy membantu UMKM, eksportir pemula, dan bisnis
                  Indonesia memahami ekspor secara bertahap: mulai dari dasar,
                  kesiapan produk, dokumen, riset pasar, buyer, hingga logistik.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Modul Bertahap", "Live Class", "Template Praktis"].map(
                    (item) => (
                      <div
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                        {item}
                      </div>
                    ),
                  )}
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
                      Mulai Belajar
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#learning-path">
                      Lihat Roadmap
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

                <div className="relative overflow-hidden rounded-[2.25rem] border bg-background/80 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
                  <div className="relative overflow-hidden rounded-[1.75rem]">
                    <div className="relative h-[420px] w-full">
                      <Image
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=900&fit=crop"
                        alt="Peserta belajar ekspor bersama INEXPORT Academy"
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    </div>

                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3">
                      <div className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur-md">
                        Export Learning Path
                      </div>

                      <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur-md">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                        Guided
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur-md">
                        <PlayCircle className="h-3.5 w-3.5 text-[#FFA628]" />
                        Video lesson, webinar, template, dan checklist
                      </div>

                      <h2 className="max-w-xl font-heading text-2xl font-bold text-white">
                        Belajar ekspor tidak harus langsung rumit. Mulai dari
                        fondasi, lalu naik level secara bertahap.
                      </h2>

                      <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        <MiniStat value="01" label="Foundation" />
                        <MiniStat value="02" label="Readiness" />
                        <MiniStat value="03" label="Buyer" />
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
                      <p className="text-sm font-semibold">
                        Roadmap belajar terarah
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Dari pemula sampai export-ready
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {academyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-background/75 p-5 text-center shadow-sm backdrop-blur-xl"
                >
                  <p className="gradient-primary-text font-heading text-3xl font-bold">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEARNING FORMAT */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Learning Experience"
              title="Format belajar yang fleksibel dan praktis"
              description="Academy ini dirancang bukan sekadar kumpulan video, tetapi alur belajar yang membantu peserta memahami ekspor lewat materi, praktik, live class, dan template."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {learningFormats.map((item) => (
                <FeatureBlock key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* LEARNING PATH */}
        <section
          id="learning-path"
          className="relative overflow-hidden bg-muted/30 py-16 sm:py-24"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="Learning Path"
                  title="Roadmap belajar dari pemula sampai siap ekspor"
                  description="Setiap tahap membantu peserta memahami konsep, membangun kesiapan, membaca peluang pasar, dan mengeksekusi proses ekspor dengan lebih percaya diri."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Target className="h-6 w-6 text-[#FFA628]" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight">
                    Learn. Validate. Connect. Export.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Peserta tidak hanya belajar teori, tetapi diarahkan untuk
                    memahami kesiapan bisnis dan langkah nyata menuju pasar
                    global.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative">
                  <div className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-[#BC1824] via-[#FFA628] to-[#BC1824]/20" />

                  <div className="space-y-6">
                    {learningPath.map((item) => (
                      <div key={item.step} className="relative pl-16">
                        <div className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border bg-background shadow-lg">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">
                            {item.step}
                          </div>
                        </div>

                        <div className="rounded-[1.75rem] border bg-background p-6 shadow-sm">
                          <h3 className="font-heading text-xl font-semibold text-foreground">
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

        {/* COURSE CATALOG */}
        <section
          id="course-catalog"
          className="relative overflow-hidden bg-background py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Course Catalog"
              title="Program pembelajaran ekspor yang lebih terstruktur"
              description="Pilih kelas sesuai kebutuhan bisnis: mulai dari dasar ekspor, dokumen, riset pasar, pencarian buyer, logistik, hingga strategi scaling."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.title} {...course} />
              ))}
            </div>
          </div>
        </section>

        {/* WEBINAR */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Webinar & Live Class"
                  title="Belajar langsung dari sesi live dan studi kasus"
                  description="Selain modul mandiri, peserta dapat mengikuti webinar, masterclass, dan sesi diskusi untuk memahami praktik ekspor lebih dekat."
                  centered={false}
                />

                <div className="mt-8 overflow-hidden rounded-[2rem] border shadow-xl">
                  <div className="relative h-[320px] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&h=700&fit=crop"
                      alt="Webinar dan live class ekspor INEXPORT Academy"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  </div>

                  <div className="absolute" />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-5">
                  {webinars.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                    >
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#BC1824]/10 px-3 py-1.5 text-xs font-semibold text-[#BC1824]">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.date}
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-foreground">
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
            </div>
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Learning Outcomes"
                  title="Apa yang akan peserta kuasai?"
                  description="Setelah mengikuti academy, peserta diharapkan punya pemahaman dan arah yang lebih jelas untuk mulai menyiapkan ekspor."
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
          title="Mulai belajar ekspor bersama INEXPORT Academy"
          subtitle="Bangun pemahaman ekspor dari dasar, pelajari dokumen, validasi market, dan siapkan bisnismu menuju pasar global."
          primaryAction={{ label: "Start Learning", href: "https://app.inexport.id" }}
          secondaryAction={{ label: "Book Consultation", href: "/contact" }}
          showAppButton={true}
        />
      </main>

      <Footer />
    </div>
  )
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-md">
      <p className="font-heading text-xl font-bold text-white">{value}</p>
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
    <div className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="font-heading text-lg font-semibold text-foreground">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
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

        <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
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
