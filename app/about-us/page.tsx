import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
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

// ─── SEO Metadata ───────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Tentang Kami | INEXPORT – Platform Ekspor Digital Indonesia",
  description:
    "INEXPORT adalah ekosistem digital ekspor yang membantu UMKM dan pelaku usaha Indonesia menembus pasar global melalui edukasi ekspor, teknologi AI, dan koneksi buyer internasional.",
  keywords: [
    "tentang inexport",
    "platform ekspor indonesia",
    "ekosistem ekspor digital",
    "ekspor umkm indonesia",
    "belajar ekspor online",
    "buyer internasional",
    "pelatihan ekspor",
    "inexport",
  ],
  alternates: {
    canonical: "https://inexport.id/about-us",
  },
  openGraph: {
    title: "Tentang Kami | INEXPORT – Platform Ekspor Digital Indonesia",
    description:
      "Kami membantu UMKM dan pelaku usaha Indonesia menjual produk lokal ke pasar global melalui edukasi, teknologi, dan jaringan buyer internasional.",
    url: "https://inexport.id/about-us",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://inexport.id/logo-inexport.jpeg",
        width: 1200,
        height: 630,
        alt: "INEXPORT – Platform Ekspor Digital Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Kami | INEXPORT",
    description:
      "Platform ekspor digital untuk UMKM Indonesia – belajar ekspor, temukan buyer global, kelola proses ekspor dalam satu platform.",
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

// ─── Data ────────────────────────────────────────────────────────────────────
const values = [
  {
    icon: Lightbulb,
    title: "Inovasi",
    description:
      "Kami terus mengembangkan platform agar sesuai dengan kebutuhan eksportir Indonesia yang terus berubah.",
  },
  {
    icon: Heart,
    title: "Pemberdayaan",
    description:
      "Kami percaya setiap bisnis Indonesia memiliki potensi untuk sukses di pasar global.",
  },
  {
    icon: Users,
    title: "Komunitas",
    description:
      "Kami membangun ekosistem yang suportif bagi eksportir, mentor, dan mitra untuk berkembang bersama.",
  },
  {
    icon: Globe2,
    title: "Dampak Global",
    description:
      "Kami berkomitmen menempatkan produk Indonesia di peta dunia.",
  },
]

const team = [
  {
    name: "Hasna Choirunnisa",
    role: "Chief Executive Officer",
    shortRole: "CEO",
    icon: Crown,
    bio: "Memimpin visi perusahaan, strategi ekosistem ekspor, dan kemitraan jangka panjang INEXPORT.",
    focus: "Visi & Strategi Bisnis",
  },
  {
    name: "Shafira Maudyna",
    role: "Chief Technology Officer",
    shortRole: "CTO",
    icon: Code2,
    bio: "Membangun fondasi teknologi di balik platform ekspor digital, tools AI, dan infrastruktur produk.",
    focus: "Teknologi & Platform AI",
  },
  {
    name: "Clara",
    role: "Chief Marketing Officer",
    shortRole: "CMO",
    icon: Megaphone,
    bio: "Mendorong pertumbuhan brand, strategi kampanye ekspor, edukasi pasar, dan keterlibatan komunitas.",
    focus: "Brand & Growth Marketing",
  },
  {
    name: "Munaa Raudhatul Jannah",
    role: "Chief Product Officer",
    shortRole: "CPO",
    icon: Boxes,
    bio: "Merancang pengalaman produk, perjalanan belajar ekspor, dan fitur platform yang berpusat pada pengguna.",
    focus: "Produk & Pengalaman Pengguna",
  },
  {
    name: "Chaerudin Saputra",
    role: "Chief Operating Officer",
    shortRole: "COO",
    icon: Settings2,
    bio: "Mengelola operasional, jaringan mentor, pengiriman layanan, dan alur kolaborasi mitra.",
    focus: "Operasional & Kemitraan",
  },
]

const stats = [
  { value: "5.000+", label: "Bisnis yang Dilayani" },
  { value: "50+", label: "Kursus Ekspor" },
  { value: "30+", label: "Negara Tujuan" },
  { value: "1.000+", label: "Koneksi Buyer" },
]

const partnerLogos = [
  { name: "INEXPORT", category: "Mitra Ekspor", initials: "IN", logo: "/logo-inexport.jpeg" },
  { name: "Okoce", category: "Komunitas Bisnis", initials: "OK", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", category: "Komunitas Dagang", initials: "RJ", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", category: "Jaringan Bisnis", initials: "TT", logo: "/logo_tartaruga.png" },
  { name: "Usakti", category: "Mitra Universitas", initials: "US", logo: "/logo_usakti.png" },
  { name: "Mitra Pemerintah", category: "Mitra Pemerintah", initials: "GP", logo: "" },
]

const mediaItems = [
  {
    icon: Video,
    title: "Video Profil Perusahaan",
    description: "Lampirkan video brand, pesan pendiri, atau pengenalan platform di sini.",
    type: "Placeholder Video",
  },
  {
    icon: ImageIcon,
    title: "Komunitas Eksportir",
    description: "Gunakan area ini untuk foto workshop, pelatihan, atau komunitas eksportir.",
    type: "Placeholder Gambar",
  },
  {
    icon: ImageIcon,
    title: "Kolaborasi Mitra",
    description: "Tampilkan momen kemitraan, program universitas, atau acara komunitas dagang.",
    type: "Placeholder Gambar",
  },
]

const ecosystemItems = [
  {
    icon: BookOpen,
    title: "Edukasi Ekspor",
    description: "Jalur pembelajaran terstruktur untuk pemula, UMKM, dan bisnis siap ekspor.",
  },
  {
    icon: Network,
    title: "Koneksi Global",
    description: "Pencocokan buyer, mentor, komunitas, dan mitra dalam satu ekosistem ekspor.",
  },
  {
    icon: FileText,
    title: "Eksekusi Digital",
    description: "Kesiapan ekspor, template dokumen, wawasan pasar, dan tools pendukung.",
  },
]

// ─── JSON-LD Structured Data ─────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "INEXPORT",
  url: "https://inexport.id",
  logo: "https://inexport.id/logo-inexport.jpeg",
  description:
    "INEXPORT adalah platform ekspor digital Indonesia yang membantu UMKM belajar ekspor, menemukan buyer global, dan mengelola proses ekspor secara digital.",
  foundingLocation: {
    "@type": "Place",
    addressCountry: "ID",
  },
  sameAs: ["https://app.inexport.id"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: "https://inexport.id/contact",
  },
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />
      <main>
        {/* ── Hero ── */}
        <section
          aria-label="Tentang INEXPORT"
          className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-16 sm:py-24"
        >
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
                  Tentang INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Memberdayakan Bisnis Indonesia untuk{" "}
                  <span className="gradient-primary-text">Go Global</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  INEXPORT adalah ekosistem ekspor digital yang dirancang untuk membantu
                  bisnis Indonesia sukses di pasar internasional melalui edukasi,
                  teknologi, akses buyer, dan koneksi strategis.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Akademi Ekspor", "Tools AI Ekspor", "Akses Buyer Global"].map((item) => (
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
                      Jelajahi Akademi
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/partners">Jadi Mitra</Link>
                  </Button>
                </div>
              </div>

              {/* Hero Visual */}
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
                      Terverifikasi
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[1.75rem] border bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-6 text-white sm:p-8">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative flex min-h-[360px] flex-col justify-between">
                      <div>
                        {/* Logo INEXPORT */}
                        <div className="mb-5 flex items-center gap-3">
                          <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20">
                            <Image
                              src="/logo-inexport.jpeg"
                              alt="Logo INEXPORT"
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                          <div>
                            <p className="text-lg font-black tracking-tight font-heading">
                              IN<span className="text-[#FFA628]">EXPORT</span>
                            </p>
                            <p className="text-xs text-white/70">Dari Nusantara untuk Dunia</p>
                          </div>
                        </div>

                        <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                          Dari Nusantara untuk Dunia
                        </h2>

                        <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                          Tempatkan video profil perusahaan, rekaman komunitas ekspor,
                          atau visual cerita produk-ke-pasar-global di sini.
                        </p>
                      </div>

                      <div className="flex items-end justify-between gap-5">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                            <p className="text-2xl font-bold">360°</p>
                            <p className="mt-1 text-xs text-white/65">Ekosistem ekspor</p>
                          </div>
                          <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                            <p className="text-2xl font-bold">Global</p>
                            <p className="mt-1 text-xs text-white/65">Akses pasar</p>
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
                      <p className="text-sm font-semibold">Gerakan Ekspor Digital</p>
                      <p className="text-xs text-muted-foreground">Dibangun untuk bisnis Indonesia</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Misi & Visi ── */}
        <section aria-label="Misi dan Visi" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <MissionVisionCard
                icon={Target}
                label="Misi Kami"
                title="Membuat ekspor lebih mudah dijangkau oleh bisnis Indonesia."
                description="Membuka akses ekspor yang lebih mudah, terarah, dan berbasis teknologi untuk pelaku usaha Indonesia. Kami membuat ekspor dapat diakses oleh setiap bisnis Indonesia, tanpa memandang skala atau pengalaman."
                accent="from-[#BC1824] to-[#FFA628]"
              />
              <MissionVisionCard
                icon={Eye}
                label="Visi Kami"
                title="Membantu produk Nusantara dipercaya secara global."
                description="Menjadi ekosistem digital ekspor yang membantu produk Nusantara dikenal dan dipercaya di pasar dunia. Kami membayangkan dunia di mana produk Indonesia dirayakan secara global."
                accent="from-[#FFA628] to-[#BC1824]"
              />
            </div>
          </div>
        </section>

        {/* ── Kisah Kami ── */}
        <section aria-label="Kisah INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Kisah Kami"
                  title="Dari Ide Sederhana Menjadi Gerakan Ekspor Nasional"
                  description="INEXPORT lahir dari keyakinan bahwa produk Indonesia memiliki potensi global, namun banyak bisnis membutuhkan akses yang lebih jelas terhadap pengetahuan, tools, buyer, dan dukungan ekspor."
                  centered={false}
                />

                <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  <p>
                    Banyak bisnis Indonesia memiliki produk yang kuat, namun proses ekspor
                    bisa terasa menakutkan: regulasi, dokumentasi, riset pasar,
                    logistik, validasi buyer, dan standar internasional.
                  </p>
                  <p>
                    INEXPORT diciptakan untuk menyederhanakan perjalanan tersebut melalui
                    ekosistem digital yang menggabungkan edukasi, teknologi, mentorship, dan
                    koneksi buyer.
                  </p>
                  <p>
                    Tujuan kami adalah membantu bisnis lokal bergerak dari ketidakpastian
                    menuju kesiapan, dari pengiriman pertama hingga penjualan internasional yang berkelanjutan.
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
                        <p className="text-3xl font-bold gradient-primary-text font-heading">{stat.value}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl">
                  <div className="grid gap-4 md:grid-cols-3">
                    {ecosystemItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <div key={item.title} className="rounded-2xl bg-muted/40 p-4">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-[#BC1824] shadow-sm">
                            <Icon className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-semibold text-foreground">{item.title}</p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.description}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Media ── */}
        <section aria-label="Media INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Di Dalam INEXPORT"
              title="Lampirkan Foto, Video, dan Aset Cerita Brand Anda"
              description="Gunakan bagian ini untuk menampilkan video profil perusahaan, dokumentasi pelatihan, kegiatan komunitas, momen kemitraan, atau kisah sukses ekspor."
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
                          Video Utama Perusahaan
                        </div>
                        <h3 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl font-heading">
                          Taruh video brand atau visual profil perusahaan terkuat Anda di sini.
                        </h3>
                        <p className="mt-4 max-w-xl text-sm leading-7 text-background/65 sm:text-base">
                          Konten yang direkomendasikan: pesan pendiri, pengenalan platform,
                          rekaman pelatihan ekspor, video kolaborasi mitra, atau cerita brand
                          sinematik "Dari Nusantara untuk Dunia".
                        </p>
                      </div>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15">
                            <p className="text-sm font-semibold">Rasio Video</p>
                            <p className="mt-1 text-xs text-background/60">16:9 atau 21:9 disarankan</p>
                          </div>
                          <div className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15">
                            <p className="text-sm font-semibold">Kegunaan</p>
                            <p className="mt-1 text-xs text-background/60">Kepercayaan brand & storytelling</p>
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
                          <div className="mb-2 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{item.type}</div>
                          <h3 className="text-lg font-semibold text-foreground font-heading">{item.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Mitra ── */}
        <section aria-label="Mitra INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-25" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Mitra Brand"
              title="Jaringan yang Terus Berkembang untuk Kolaborasi Ekspor"
              description="Tambahkan logo mitra dari universitas, komunitas dagang, program pemerintah, mentor ekspor, dan jaringan bisnis yang mendukung ekosistem INEXPORT."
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
                          <div className="relative h-9 w-full">
                            <Image
                              src={partner.logo}
                              alt={`Logo ${partner.name}`}
                              fill
                              className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                              sizes="80px"
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">
                              {partner.initials}
                            </div>
                            <span className="text-xs font-semibold text-muted-foreground">LOGO</span>
                          </div>
                        )}
                      </div>
                      <p className="mt-3 text-xs font-semibold text-foreground">{partner.name}</p>
                      <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{partner.category}</p>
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
                        Ekosistem siap-mitra untuk pertumbuhan ekspor.
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-background/65">
                        INEXPORT terbuka untuk kolaborasi dengan institusi pendidikan,
                        komunitas dagang, mentor, program pemerintah, dan jaringan bisnis.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/partners"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
                  >
                    Jelajahi Kemitraan
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Nilai ── */}
        <section aria-label="Nilai-nilai INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Nilai Kami"
              title="Apa yang Mendorong Kami Maju"
              description="Nilai-nilai inti kami memandu semua yang kami lakukan di INEXPORT."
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
                      <h3 className="text-lg font-semibold text-foreground font-heading">{value.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── Tim ── */}
        <section aria-label="Tim INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-muted/30">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Tim Kami"
              title="Kenali Orang-orang di Balik INEXPORT"
              description="Tim kepemimpinan yang berdedikasi membangun ekosistem ekspor digital terpercaya untuk bisnis Indonesia."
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
                      <div className="relative mx-auto mb-5 h-36 w-full overflow-hidden rounded-[1.5rem] border bg-muted/40">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white shadow-lg shadow-[#BC1824]/20">
                            <Icon className="h-8 w-8" />
                          </div>
                          <p className="text-xs font-semibold text-muted-foreground">Placeholder Foto</p>
                        </div>
                      </div>

                      <div className="mb-3 inline-flex rounded-full bg-[#BC1824]/10 px-3 py-1 text-xs font-semibold text-[#BC1824]">
                        {member.shortRole}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground font-heading">{member.name}</h3>
                      <p className="mt-1 text-sm font-medium text-[#BC1824]">{member.role}</p>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{member.bio}</p>

                      <div className="mt-5 rounded-2xl border bg-muted/35 p-4 text-left">
                        <div className="flex items-start gap-3">
                          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#BC1824]" />
                          <div>
                            <p className="text-xs font-semibold text-foreground">Area Fokus</p>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">{member.focus}</p>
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
                "Kami percaya produk Indonesia layak mendapat panggung yang lebih besar di pasar global."
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                Melalui edukasi, teknologi, dan kolaborasi, INEXPORT membantu bisnis
                bergerak dari potensi lokal menuju peluang internasional.
              </p>
            </div>
          </div>
        </section>

        {/* ── Kehadiran ── */}
        <section aria-label="Kehadiran INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Kehadiran Kami"
                  title="Dibangun di Indonesia, Dirancang untuk Pasar Global"
                  description="INEXPORT membantu bisnis lokal mempersiapkan diri untuk peluang internasional melalui ekosistem digital yang terhubung."
                  centered={false}
                />
                <div className="mt-6 grid gap-3">
                  {[
                    "Mendukung UMKM dan bisnis siap ekspor",
                    "Menghubungkan dengan mentor, buyer, dan jaringan mitra",
                    "Membantu produk bergerak dari pasar lokal ke peluang global",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border bg-muted/35 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <p className="text-sm leading-6 text-muted-foreground">{item}</p>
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
                        Placeholder Peta / Kantor / Foto Acara
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                        Anda dapat melampirkan visual peta Indonesia, foto kantor, dokumentasi
                        pelatihan ekspor, foto acara mitra, atau gambar kegiatan komunitas di sini.
                      </p>
                      <div className="mt-6 inline-flex items-center gap-2 rounded-full border bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground">
                        <Rocket className="h-4 w-4 text-[#BC1824]" />
                        Dari Indonesia ke pasar global
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <CTASection
          title="Bergabunglah dalam Perjalanan Ini"
          subtitle="Baik sebagai eksportir, mentor, atau mitra — ada tempat untuk Anda di INEXPORT."
          primaryAction={{ label: "Jadi Mitra", href: "/partners" }}
          secondaryAction={{ label: "Hubungi Kami", href: "/contact" }}
          showAppButton={true}
        />
      </main>

      <Footer />
    </div>
  )
}

// ─── Sub-component ────────────────────────────────────────────────────────────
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
          <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">{title}</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>
        </div>
      </div>
    </div>
  )
}
