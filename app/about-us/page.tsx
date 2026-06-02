import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import type { ElementType } from "react"
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Camera,
  CheckCircle2,
  Eye,
  FileText,
  Globe2,
  Handshake,
  Heart,
  Lightbulb,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  metadataBase: new URL("https://inexport.id"),
  title: "Tentang INEXPORT | Platform Ekspor Digital Indonesia",
  description:
    "INEXPORT adalah ekosistem digital ekspor Indonesia yang membantu UMKM dan pelaku usaha belajar ekspor, memahami pasar global, terhubung dengan mitra, dan mempersiapkan bisnis untuk go international.",
  keywords: [
    "tentang INEXPORT",
    "platform ekspor Indonesia",
    "ekosistem ekspor digital",
    "ekspor UMKM Indonesia",
    "belajar ekspor online",
    "buyer internasional",
    "pelatihan ekspor",
    "komunitas ekspor",
    "mitra ekspor Indonesia",
    "INEXPORT",
  ],
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "Tentang INEXPORT | Platform Ekspor Digital Indonesia",
    description:
      "INEXPORT membantu pelaku usaha Indonesia belajar ekspor, memahami pasar global, dan membangun kesiapan bisnis untuk masuk ke pasar internasional.",
    url: "https://inexport.id/about-us",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://inexport.id/logo-inexport.jpeg",
        width: 1200,
        height: 630,
        alt: "INEXPORT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang INEXPORT",
    description:
      "Platform ekspor digital untuk membantu bisnis Indonesia masuk pasar global.",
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
    description:
      "Platform ekspor digital Indonesia untuk membantu UMKM dan pelaku usaha masuk pasar global.",
    foundingLocation: {
      "@type": "Place",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: "https://inexport.id/contact",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Tentang INEXPORT",
    url: "https://inexport.id/about-us",
    headline: "Tentang INEXPORT | Platform Ekspor Digital Indonesia",
    description:
      "Halaman tentang INEXPORT, ekosistem digital ekspor Indonesia untuk edukasi, teknologi, kemitraan, dan koneksi pasar global.",
    isPartOf: {
      "@type": "WebSite",
      name: "INEXPORT",
      url: "https://inexport.id",
    },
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
        name: "Tentang Kami",
        item: "https://inexport.id/about-us",
      },
    ],
  },
]

const stats = [
  { value: "5.000+", label: "Bisnis yang Dilayani", icon: Building2 },
  { value: "50+", label: "Materi & Program", icon: BookOpen },
  { value: "30+", label: "Negara Tujuan", icon: Globe2 },
  { value: "1.000+", label: "Koneksi Ekosistem", icon: Handshake },
]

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
      "Kami percaya setiap bisnis Indonesia memiliki peluang untuk bertumbuh dan dikenal di pasar global.",
  },
  {
    icon: Users,
    title: "Kolaborasi",
    description:
      "Kami membangun ekosistem yang mempertemukan pelaku usaha, mentor, komunitas, dan mitra strategis.",
  },
  {
    icon: Globe2,
    title: "Dampak Global",
    description:
      "Kami ingin membantu produk Nusantara mendapatkan panggung yang lebih besar di pasar internasional.",
  },
]

const partnerLogos = [
  {
    name: "Okoce",
    category: "Komunitas Bisnis",
    logo: "/logo_okoce.jpeg",
  },
  {
    name: "Rajutarle",
    category: "Komunitas Dagang",
    logo: "/logo_rajut.jpg",
  },
  {
    name: "Tartaruga",
    category: "Mitra Logistik",
    logo: "/logo_tartaruga.png",
  },
  {
    name: "Universitas Trisakti",
    category: "Mitra Akademik",
    logo: "/logo_usakti.png",
  },
]

const ecosystemItems = [
  {
    icon: BookOpen,
    title: "Edukasi Ekspor",
    description:
      "Jalur pembelajaran praktis untuk pemula, UMKM, dan bisnis yang ingin siap ekspor.",
    href: "/export-academy",
  },
  {
    icon: Network,
    title: "Koneksi Ekosistem",
    description:
      "Terhubung dengan mentor, komunitas, mitra logistik, dan jaringan pendukung ekspor.",
    href: "/partners",
  },
  {
    icon: FileText,
    title: "Persiapan Digital",
    description:
      "Dukungan untuk memahami dokumen, kesiapan produk, peluang pasar, dan alur ekspor.",
    href: "/resources",
  },
]

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        {/* HERO */}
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
                  className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  Tentang INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl">
                  Memberdayakan Bisnis Indonesia untuk{" "}
                  <span className="gradient-primary-text">Go Global</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
                  INEXPORT adalah ekosistem ekspor digital yang dirancang untuk
                  membantu pelaku usaha Indonesia memahami ekspor, membaca
                  peluang pasar, membangun kesiapan bisnis, dan terhubung
                  dengan jaringan pendukung global.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Akademi Ekspor", "Koneksi Mitra", "Akses Pasar Global"].map(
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
                    <Link href="/export-academy">
                      Jelajahi Akademi <ArrowRight className="ml-2 h-4 w-4" />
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

                  <div className="relative overflow-hidden rounded-[1.75rem]">
                    <div className="relative h-[360px] w-full">
                      <Image
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&h=600&fit=crop"
                        alt="Kolaborasi bisnis untuk mendukung ekspor Indonesia"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-sm font-black text-[#BC1824] shadow-lg">
                          IN
                        </div>

                        <div>
                          <p className="font-heading text-sm font-black text-white">
                            IN<span className="text-[#FFA628]">EXPORT</span>
                          </p>
                          <p className="text-xs text-white/70">
                            Dari Nusantara untuk Dunia
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm">
                          <p className="text-xl font-bold text-white">5.000+</p>
                          <p className="mt-0.5 text-xs text-white/65">
                            Bisnis dilayani
                          </p>
                        </div>

                        <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm">
                          <p className="text-xl font-bold text-white">30+</p>
                          <p className="mt-0.5 text-xs text-white/65">
                            Negara tujuan
                          </p>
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
                      <p className="text-sm font-semibold">
                        Gerakan Ekspor Digital
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Dibangun untuk bisnis Indonesia
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y bg-muted/30 py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon

                return (
                  <div key={stat.label} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="gradient-primary-text font-heading text-2xl font-bold">
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* MISI & VISI */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <MissionVisionCard
                icon={Target}
                label="Misi Kami"
                title="Membuat ekspor lebih mudah dijangkau oleh bisnis Indonesia."
                description="Kami membantu pelaku usaha memahami ekspor secara bertahap melalui edukasi, teknologi, dan akses ekosistem yang lebih jelas."
                accent="from-[#BC1824] to-[#FFA628]"
                cta={{ label: "Mulai Ekspor", href: "/export-academy" }}
              />

              <MissionVisionCard
                icon={Eye}
                label="Visi Kami"
                title="Membantu produk Nusantara dipercaya secara global."
                description="Kami ingin menjadi ekosistem ekspor digital yang membantu produk Indonesia dikenal, dipercaya, dan bersaing di pasar dunia."
                accent="from-[#FFA628] to-[#BC1824]"
                cta={{ label: "Lihat Layanan", href: "/export-services" }}
              />
            </div>
          </div>
        </section>

        {/* KISAH KAMI */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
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
                  title="Dari Ide Sederhana Menjadi Gerakan Ekspor Digital"
                  description="INEXPORT lahir dari keyakinan bahwa produk Indonesia punya potensi besar, tetapi banyak bisnis membutuhkan akses yang lebih jelas untuk mulai ekspor."
                  centered={false}
                />

                <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  <p>
                    Banyak bisnis Indonesia memiliki produk yang kuat, namun
                    proses ekspor sering terasa rumit karena regulasi, dokumen,
                    riset pasar, logistik, validasi buyer, dan standar
                    internasional.
                  </p>

                  <p>
                    INEXPORT dibangun untuk menyederhanakan perjalanan tersebut
                    melalui ekosistem digital yang menggabungkan edukasi,
                    teknologi, mentorship, komunitas, dan koneksi mitra.
                  </p>

                  <p>
                    Tujuan kami adalah membantu bisnis lokal bergerak dari
                    ketidakpastian menuju kesiapan, dari pengiriman pertama
                    hingga peluang ekspor yang lebih berkelanjutan.
                  </p>
                </div>

                <div className="mt-8">
                  <Button
                    className="gradient-primary rounded-full border-0 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/export-academy">
                      Mulai Perjalanan Ekspor{" "}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  {stats.map((stat) => {
                    const Icon = stat.icon

                    return (
                      <div
                        key={stat.label}
                        className="group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 text-center shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                        <div className="relative">
                          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                            <Icon className="h-5 w-5" />
                          </div>

                          <p className="gradient-primary-text font-heading text-3xl font-bold">
                            {stat.value}
                          </p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {stat.label}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-4 overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl">
                  <div className="grid gap-4 md:grid-cols-3">
                    {ecosystemItems.map((item) => {
                      const Icon = item.icon

                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="group block rounded-2xl bg-muted/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#BC1824]/5"
                        >
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-[#BC1824] shadow-sm">
                            <Icon className="h-5 w-5" />
                          </div>

                          <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-[#BC1824]">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {item.description}
                          </p>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALERI */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Di Dalam INEXPORT"
              title="Komunitas Ekspor yang Nyata & Berkembang"
              description="Dari workshop pelatihan hingga kolaborasi mitra — inilah gambaran gerakan ekspor Indonesia bersama INEXPORT."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="group relative overflow-hidden rounded-[2rem] border shadow-2xl shadow-black/10">
                  <div className="relative h-[420px] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&h=600&fit=crop"
                      alt="Workshop pelatihan ekspor INEXPORT"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-sm">
                      <Camera className="h-3.5 w-3.5" />
                      Workshop Pelatihan Ekspor
                    </div>

                    <h3 className="font-heading text-2xl font-bold text-white">
                      Belajar Ekspor Langsung dari Ekosistem Pendukung
                    </h3>

                    <p className="mt-2 text-sm text-white/75">
                      Program pelatihan ekspor untuk membantu pelaku usaha
                      memahami kesiapan produk, pasar, dan alur ekspor.
                    </p>

                    <Button
                      size="sm"
                      className="mt-4 rounded-full border-0 bg-white font-semibold text-[#BC1824] hover:bg-white/90"
                      asChild
                    >
                      <Link href="/export-academy">
                        Ikut Program Ini{" "}
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:col-span-5">
                <GalleryCard
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop"
                  alt="Komunitas eksportir INEXPORT"
                  badge="Komunitas Eksportir"
                  title="Jaringan Pelaku Usaha Indonesia"
                  href="/export-services"
                  cta="Gabung komunitas"
                />

                <GalleryCard
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop"
                  alt="Kolaborasi mitra ekspor INEXPORT"
                  badge="Kolaborasi Mitra"
                  title="Kemitraan Strategis untuk Ekspor"
                  href="/partners"
                  cta="Jadi mitra"
                />
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-[2rem] border bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-6 text-white shadow-xl shadow-[#BC1824]/20">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                    <TrendingUp className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      Siap membawa produk Anda ke pasar global?
                    </h3>
                    <p className="mt-1 text-sm text-white/75">
                      Bergabung dengan ekosistem INEXPORT untuk mulai membangun
                      kesiapan ekspor.
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 gap-3">
                  <Button
                    size="sm"
                    className="rounded-full border-0 bg-white font-semibold text-[#BC1824] shadow-lg hover:bg-white/90"
                    asChild
                  >
                    <Link href="/export-academy">Mulai Sekarang</Link>
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full border-white/30 font-semibold text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/contact">Konsultasi Gratis</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MITRA */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-25" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Mitra Brand"
              title="Jaringan yang Mendukung Kolaborasi Ekspor"
              description="Komunitas bisnis, komunitas dagang, mitra logistik, dan institusi akademik yang bersama-sama mendukung ekosistem ekspor Indonesia."
            />

            <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] border bg-background/75 p-4 shadow-sm backdrop-blur-xl sm:p-5">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.name}
                    className="group relative overflow-hidden rounded-2xl border bg-muted/35 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:bg-background hover:shadow-lg"
                  >
                    <div className="mx-auto flex h-20 w-full items-center justify-center rounded-xl border bg-background/80 px-4 shadow-sm">
                      <div className="relative h-12 w-full">
                        <Image
                          src={partner.logo}
                          alt={`Logo ${partner.name}`}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                          sizes="150px"
                        />
                      </div>
                    </div>

                    <p className="mt-3 text-xs font-semibold text-foreground">
                      {partner.name}
                    </p>
                    <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                      {partner.category}
                    </p>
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
                        INEXPORT terbuka untuk kolaborasi dengan institusi
                        pendidikan, komunitas dagang, mentor, dan jaringan
                        bisnis.
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/partners"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
                  >
                    Jelajahi Kemitraan <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NILAI */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Nilai Kami"
              title="Apa yang Mendorong Kami Maju"
              description="Nilai-nilai inti yang memandu cara INEXPORT membangun produk, layanan, dan ekosistem ekspor."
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

                      <h3 className="font-heading text-lg font-semibold text-foreground">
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

        {/* KEHADIRAN */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Kehadiran Kami"
                  title="Dibangun di Indonesia, Dirancang untuk Pasar Global"
                  description="INEXPORT hadir membantu bisnis lokal mempersiapkan diri untuk peluang internasional melalui ekosistem digital yang terhubung."
                  centered={false}
                />

                <div className="mt-6 grid gap-3">
                  {[
                    {
                      text: "Mendukung UMKM dan bisnis siap ekspor",
                      href: "/export-services",
                    },
                    {
                      text: "Menghubungkan dengan mentor, komunitas, dan jaringan mitra",
                      href: "/partners",
                    },
                    {
                      text: "Membantu produk bergerak dari pasar lokal ke peluang internasional",
                      href: "/export-academy",
                    },
                  ].map((item) => (
                    <Link
                      key={item.text}
                      href={item.href}
                      className="group flex items-start gap-3 rounded-2xl border bg-background p-4 transition-all duration-300 hover:border-[#BC1824]/30 hover:bg-[#BC1824]/5"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <p className="text-sm leading-6 text-muted-foreground transition-colors group-hover:text-foreground">
                        {item.text}
                      </p>
                      <ArrowRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-[#BC1824]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-[2rem] border shadow-sm">
                  <div className="relative h-[400px] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=900&h=600&fit=crop"
                      alt="INEXPORT hadir untuk bisnis Indonesia"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 55vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Kota aktif", value: "15+" },
                        { label: "Mitra lokal", value: "50+" },
                        { label: "Fokus", value: "Global" },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-white/10 p-3 text-center ring-1 ring-white/15 backdrop-blur-sm"
                        >
                          <p className="text-xl font-bold text-white">
                            {item.value}
                          </p>
                          <p className="mt-0.5 text-xs text-white/65">
                            {item.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur-sm">
                      <Rocket className="h-3.5 w-3.5 text-[#FFA628]" />
                      Dari Indonesia ke pasar global
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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

function MissionVisionCard({
  icon: Icon,
  label,
  title,
  description,
  accent,
  cta,
}: {
  icon: ElementType
  label: string
  title: string
  description: string
  accent: string
  cta: { label: string; href: string }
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

          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>

          <Link
            href={cta.href}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#BC1824] transition-all duration-300 hover:gap-3"
          >
            {cta.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

function GalleryCard({
  src,
  alt,
  badge,
  title,
  href,
  cta,
}: {
  src: string
  alt: string
  badge: string
  title: string
  href: string
  cta: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] border shadow-sm">
      <div className="relative h-[192px] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 35vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-sm">
          <Handshake className="h-3 w-3" />
          {badge}
        </div>

        <h4 className="font-heading text-base font-semibold text-white">
          {title}
        </h4>

        <Link
          href={href}
          className="mt-2 inline-flex items-center gap-1 text-xs text-white/75 transition-colors hover:text-white"
        >
          {cta} <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}
