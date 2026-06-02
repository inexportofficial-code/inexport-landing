import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  Globe2,
  Handshake,
  Lightbulb,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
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
  title: "Tentang INEXPORT | Cerita Ekosistem Ekspor Digital Indonesia",
  description:
    "INEXPORT lahir untuk membantu pelaku usaha Indonesia memahami ekspor, membangun kesiapan bisnis, dan membawa produk Nusantara menuju pasar global melalui edukasi, teknologi, dan kolaborasi.",
  keywords: [
    "tentang INEXPORT",
    "cerita INEXPORT",
    "platform ekspor Indonesia",
    "ekosistem ekspor digital",
    "ekspor UMKM Indonesia",
    "produk Indonesia go global",
    "belajar ekspor",
    "produk Nusantara",
    "pasar global",
  ],
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "Tentang INEXPORT | Cerita Ekosistem Ekspor Digital Indonesia",
    description:
      "Cerita di balik INEXPORT: membantu produk Indonesia bergerak dari pasar lokal menuju peluang global.",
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
      "Cerita di balik ekosistem ekspor digital untuk membantu produk Indonesia masuk pasar global.",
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
      "Ekosistem ekspor digital Indonesia yang membantu pelaku usaha memahami ekspor dan mempersiapkan bisnis menuju pasar global.",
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
    "@type": "AboutPage",
    name: "Tentang INEXPORT",
    url: "https://inexport.id/about-us",
    headline: "Cerita di Balik INEXPORT",
    description:
      "Halaman tentang cerita, misi, visi, dan pendekatan INEXPORT dalam membangun ekosistem ekspor digital Indonesia.",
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

const storyPoints = [
  {
    title: "Produk lokal punya potensi, tetapi jalur ekspor sering terasa jauh.",
    description:
      "Banyak pelaku usaha sudah memiliki produk yang kuat, namun masih bingung memulai dari dokumen, standar produk, harga, buyer, hingga logistik.",
  },
  {
    title: "Informasi ekspor sering tersebar dan terlalu teknis.",
    description:
      "INEXPORT hadir untuk menyusun informasi itu menjadi perjalanan yang lebih mudah dipahami, terutama untuk bisnis yang baru ingin masuk pasar global.",
  },
  {
    title: "Kami ingin membangun titik awal yang lebih jelas.",
    description:
      "Bukan sekadar platform, INEXPORT dirancang sebagai ruang belajar, persiapan, dan kolaborasi untuk membantu bisnis Indonesia melangkah lebih percaya diri.",
  },
]

const beliefs = [
  {
    icon: Lightbulb,
    title: "Ekspor bisa dipelajari",
    description:
      "Dengan alur yang tepat, ekspor tidak harus terasa rumit sejak awal.",
  },
  {
    icon: Users,
    title: "Bisnis butuh ekosistem",
    description:
      "Pelaku usaha membutuhkan komunitas, mentor, mitra, dan arahan yang relevan.",
  },
  {
    icon: Globe2,
    title: "Produk Indonesia layak global",
    description:
      "Produk Nusantara memiliki kualitas, cerita, dan potensi untuk dipercaya dunia.",
  },
]

const approach = [
  {
    icon: BookOpen,
    title: "Edukasi yang bertahap",
    description:
      "Kami menyusun pembelajaran ekspor agar lebih ramah untuk pemula dan bisnis yang sedang naik kelas.",
  },
  {
    icon: FileText,
    title: "Persiapan yang praktis",
    description:
      "Mulai dari kesiapan produk, dokumen, harga, packaging, sampai dasar operasional ekspor.",
  },
  {
    icon: Network,
    title: "Koneksi yang relevan",
    description:
      "Kami menghubungkan pelaku usaha dengan komunitas, mentor, mitra, dan ekosistem pendukung.",
  },
  {
    icon: Handshake,
    title: "Kolaborasi berkelanjutan",
    description:
      "INEXPORT dibangun untuk menjadi ruang tumbuh bersama, bukan hanya tempat mencari informasi.",
  },
]

const timeline = [
  {
    label: "Awal Cerita",
    title: "Melihat potensi besar produk Indonesia",
    description:
      "Kami melihat banyak produk lokal memiliki kualitas yang bisa bersaing, tetapi belum semua bisnis tahu cara masuk ke pasar internasional.",
  },
  {
    label: "Masalah Utama",
    title: "Ekspor terasa kompleks bagi pemula",
    description:
      "Regulasi, dokumen, riset pasar, harga, logistik, dan buyer sering membuat pelaku usaha ragu untuk memulai.",
  },
  {
    label: "Peran INEXPORT",
    title: "Menyusun perjalanan ekspor yang lebih jelas",
    description:
      "Kami membantu pelaku usaha memahami langkah awal, membangun kesiapan, dan menemukan dukungan yang relevan.",
  },
  {
    label: "Tujuan Kami",
    title: "Membawa lebih banyak produk Nusantara ke dunia",
    description:
      "Kami ingin produk Indonesia tidak hanya dikenal lokal, tetapi juga dipercaya dan diterima di pasar global.",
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
                  Cerita INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl">
                  Kami membangun jembatan untuk{" "}
                  <span className="gradient-primary-text">
                    produk Indonesia
                  </span>{" "}
                  menuju dunia
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
                  INEXPORT lahir dari keyakinan bahwa banyak produk Indonesia
                  punya kualitas dan cerita yang layak dikenal global. Yang
                  sering kurang bukan potensinya, tetapi akses, arah, dan
                  pendampingan yang mudah dipahami.
                </p>

                <div className="mt-8 rounded-[2rem] border bg-background/75 p-5 text-left shadow-sm backdrop-blur-xl">
                  <p className="text-sm leading-7 text-muted-foreground">
                    Kami ingin membantu pelaku usaha bergerak dari kebingungan
                    menuju kesiapan: memahami pasar, menyiapkan produk, dan
                    membangun koneksi yang tepat untuk mulai melangkah.
                  </p>
                </div>

                <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/export-academy">
                      Pelajari Ekspor <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/contact">Hubungi Kami</Link>
                  </Button>
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

                <div className="relative overflow-hidden rounded-[2.25rem] border bg-background/80 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
                  <div className="grid gap-4">
                    <div className="relative overflow-hidden rounded-[1.75rem]">
                      <div className="relative h-[310px] w-full">
                        <Image
                          src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1000&h=700&fit=crop"
                          alt="Diskusi bisnis untuk membangun arah ekspor"
                          fill
                          priority
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur-md">
                          <Compass className="h-3.5 w-3.5 text-[#FFA628]" />
                          Arah yang lebih jelas
                        </div>

                        <h2 className="max-w-xl font-heading text-2xl font-bold text-white">
                          Ekspor bukan hanya soal mengirim barang. Ekspor adalah
                          soal kesiapan, kepercayaan, dan koneksi.
                        </h2>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[1.5rem] border bg-background p-5">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                          <Target className="h-5 w-5" />
                        </div>
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          Fokus pada kesiapan
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          Produk, dokumen, pasar, dan langkah awal ekspor dibuat
                          lebih mudah dipahami.
                        </p>
                      </div>

                      <div className="rounded-[1.5rem] border bg-foreground p-5 text-background">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-background/10 text-[#FFA628]">
                          <Globe2 className="h-5 w-5" />
                        </div>
                        <h3 className="font-heading text-lg font-semibold">
                          Berpikir global
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-background/65">
                          Membantu produk Nusantara menemukan peluang yang lebih
                          luas di pasar internasional.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-5 hidden rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Rocket className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">
                        Gerakan Ekspor Digital
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Dibangun dari Indonesia
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="Mengapa Kami Hadir"
                  title="Karena banyak bisnis siap bertumbuh, tapi belum tahu pintu masuknya"
                  description="INEXPORT berangkat dari realita bahwa potensi produk Indonesia sangat besar, tetapi akses menuju ekspor sering terasa tidak sederhana."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Lightbulb className="h-6 w-6 text-[#FFA628]" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight">
                    Kami ingin membuat ekspor terasa lebih dekat.
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Bukan dengan menyederhanakan realitanya, tetapi dengan
                    menyusun jalurnya agar pelaku usaha bisa memahami langkahnya
                    satu per satu.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-5">
                  {storyPoints.map((item, index) => (
                    <div
                      key={item.title}
                      className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                    >
                      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

                      <div className="relative grid gap-4 sm:grid-cols-[64px_1fr]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] font-heading text-sm font-bold text-white">
                          0{index + 1}
                        </div>

                        <div>
                          <h3 className="font-heading text-xl font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[2rem] border bg-muted/35 p-6">
                  <p className="text-sm leading-7 text-muted-foreground">
                    Karena itu, About Us ini tidak mengulang isi home. Halaman
                    ini menjelaskan alasan INEXPORT dibangun: agar pelaku usaha
                    Indonesia punya titik awal yang lebih jelas untuk memahami
                    dan memulai ekspor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Perjalanan Kami"
              title="INEXPORT dibangun sebagai perjalanan, bukan sekadar platform"
              description="Kami melihat ekspor sebagai proses bertahap: memahami, mempersiapkan, terhubung, lalu bertumbuh."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-4">
              {timeline.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-full bg-[#BC1824]/10 px-3 py-1 text-xs font-semibold text-[#BC1824]">
                    {item.label}
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BELIEF */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <Badge
                  variant="secondary"
                  className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <Lightbulb className="mr-2 h-3.5 w-3.5" />
                  Yang Kami Percaya
                </Badge>

                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Ekspor akan lebih mudah dimulai ketika pelaku usaha tidak
                  berjalan sendiri
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Karena itu, INEXPORT dibangun dengan pendekatan yang lebih
                  manusiawi: mengedukasi, memberi konteks, lalu menghubungkan
                  pelaku usaha dengan ekosistem yang relevan.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-5 sm:grid-cols-3">
                  {beliefs.map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.title}
                        className="rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                      >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Cara Kami Bekerja"
              title="Kami menyusun ekspor menjadi proses yang lebih mudah dipahami"
              description="INEXPORT tidak hanya menampilkan informasi. Kami merancang alur agar pelaku usaha bisa memahami konteks, mengambil keputusan, dan melangkah lebih siap."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {approach.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="relative">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-2xl">
              <div className="relative overflow-hidden rounded-[1.75rem] p-7 sm:p-10">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />
                <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#BC1824]/30 blur-3xl" />

                <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-xs font-semibold text-background/80 ring-1 ring-background/15">
                      <Sparkles className="h-3.5 w-3.5 text-[#FFA628]" />
                      Dari Nusantara untuk Dunia
                    </div>

                    <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                      Kami sedang membangun ruang agar lebih banyak produk
                      Indonesia berani melangkah keluar.
                    </h2>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-background/65 sm:text-base">
                      INEXPORT adalah bagian dari perjalanan panjang itu:
                      membantu pelaku usaha belajar, bersiap, dan menemukan
                      ekosistem yang tepat untuk tumbuh menuju pasar global.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-[1.5rem] bg-background/10 p-5 ring-1 ring-background/15">
                      <p className="text-sm leading-7 text-background/70">
                        “Produk Indonesia tidak kekurangan potensi. Yang sering
                        kurang adalah akses, arah, dan pendampingan yang mudah
                        dipahami. Di situlah INEXPORT ingin mengambil peran.”
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Button
                        className="rounded-full bg-background font-semibold text-foreground hover:bg-background/90"
                        asChild
                      >
                        <Link href="/export-academy">
                          Mulai Belajar <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>

                      <Button
                        variant="outline"
                        className="rounded-full border-background/30 text-background hover:bg-background/10"
                        asChild
                      >
                        <Link href="/contact">Hubungi Kami</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Bergabunglah dalam Perjalanan Ini"
          subtitle="Baik sebagai eksportir, mentor, atau mitra — ada tempat untuk Anda di ekosistem INEXPORT."
          primaryAction={{ label: "Jadi Mitra", href: "/partners" }}
          secondaryAction={{ label: "Hubungi Kami", href: "/contact" }}
          showAppButton={true}
        />
      </main>

      <Footer />
    </div>
  )
}
