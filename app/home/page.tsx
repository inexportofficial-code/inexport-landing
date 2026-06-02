import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Globe2,
  Handshake,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
  WalletCards,
} from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  metadataBase: new URL("https://inexport.id"),
  title: "INEXPORT | Bawa Produk Indonesia ke Pasar Global",
  description:
    "INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, memahami peluang pasar, melihat gambaran kurs, dan membangun kesiapan bisnis menuju pasar global.",
  keywords: [
    "INEXPORT",
    "platform ekspor Indonesia",
    "belajar ekspor",
    "ekspor UMKM",
    "ekspor Indonesia",
    "kurs ekspor",
    "buyer internasional",
    "ekspor produk Indonesia",
    "pelatihan ekspor",
    "ekosistem ekspor digital",
  ],
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "INEXPORT | Bawa Produk Indonesia ke Pasar Global",
    description:
      "Mulai perjalanan ekspor dari sini: belajar ekspor, pahami pasar dan terhubung dengan ekosistem pendukung.",
    url: "https://inexport.id",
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
    title: "INEXPORT | Bawa Produk Indonesia ke Pasar Global",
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

type ExchangeApiResponse = {
  result?: string
  base_code?: string
  time_last_update_utc?: string
  rates?: Record<string, number>
}

type FxRate = {
  code: string
  label: string
  value: number | null
  note: string
}

type ExchangeData = {
  updatedAt: string
  isFallback: boolean
  rates: FxRate[]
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
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "INEXPORT",
    url: "https://inexport.id",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://inexport.id/resources?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "INEXPORT",
    url: "https://inexport.id",
    headline: "Bawa Produk Indonesia ke Pasar Global",
    description:
      "Homepage INEXPORT, platform ekspor digital untuk edukasi ekspor, kesiapan bisnis, gambaran kurs, dan ekosistem partner.",
    isPartOf: {
      "@type": "WebSite",
      name: "INEXPORT",
      url: "https://inexport.id",
    },
  },
]

const fallbackRates: FxRate[] = [
  {
    code: "USD",
    label: "US Dollar",
    value: 16000,
    note: "Acuan utama transaksi ekspor global",
  },
  {
    code: "CNY",
    label: "Chinese Yuan",
    value: 2200,
    note: "Referensi sourcing dan manufaktur",
  },
  {
    code: "SGD",
    label: "Singapore Dollar",
    value: 12000,
    note: "Hub perdagangan Asia Tenggara",
  },
  {
    code: "EUR",
    label: "Euro",
    value: 17500,
    note: "Referensi pasar Eropa",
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

const steps = [
  {
    step: "01",
    title: "Kenali kesiapan produk",
    description:
      "Cek kualitas produk, kapasitas produksi, legalitas, kemasan, dan harga agar siap ditawarkan ke buyer internasional.",
  },
  {
    step: "02",
    title: "Pelajari pasar tujuan",
    description:
      "Pahami negara tujuan, kebutuhan pasar, mata uang, estimasi biaya, dan cara membaca peluang ekspor.",
  },
  {
    step: "03",
    title: "Mulai dengan pendampingan",
    description:
      "Susun dokumen, strategi komunikasi buyer, logistik, dan langkah ekspor pertama bersama ekosistem pendukung.",
  },
]

const reasons = [
  {
    icon: BookOpen,
    title: "Belajar ekspor lebih terarah",
    description:
      "Materi disusun bertahap untuk membantu pemula memahami ekspor tanpa merasa kewalahan.",
  },
  {
    icon: BarChart3,
    title: "Pahami peluang pasar",
    description:
      "Lihat gambaran pasar, nilai tukar, dan kebutuhan buyer sebelum menentukan strategi harga.",
  },
  {
    icon: Handshake,
    title: "Terhubung dengan ekosistem",
    description:
      "Akses komunitas, mentor, kampus, dan mitra pendukung agar perjalanan ekspor lebih kuat.",
  },
  {
    icon: Truck,
    title: "Siap operasional ekspor",
    description:
      "Pelajari kebutuhan dokumen, packaging, logistik, dan proses pengiriman ke pasar global.",
  },
]

const stats = [
  { value: "360°", label: "Ekosistem ekspor" },
  { value: "4", label: "Mitra utama" },
  { value: "B2B", label: "Fokus bisnis" },
  { value: "Global", label: "Arah pasar" },
]

function formatRupiah(value: number | null) {
  if (!value) return "Update"

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value)
}

function formatUpdatedAt(value?: string) {
  if (!value) return "Realtime fallback"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "Realtime fallback"
  }

  return date.toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  })
}

async function getExchangeRates(): Promise<ExchangeData> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      cache: "no-store",
    })

    if (!res.ok) {
      throw new Error("Failed to fetch exchange rates")
    }

    const data = (await res.json()) as ExchangeApiResponse
    const usdToIdr = data.rates?.IDR ?? null

    const convertToIdr = (code: string) => {
      if (!usdToIdr || !data.rates?.[code]) return null
      return usdToIdr / data.rates[code]
    }

    return {
      updatedAt: formatUpdatedAt(data.time_last_update_utc),
      isFallback: false,
      rates: [
        {
          code: "USD",
          label: "US Dollar",
          value: usdToIdr,
          note: "Acuan transaksi ekspor global",
        },
        {
          code: "CNY",
          label: "Chinese Yuan",
          value: convertToIdr("CNY"),
          note: "Referensi sourcing & manufaktur",
        },
        {
          code: "SGD",
          label: "Singapore Dollar",
          value: convertToIdr("SGD"),
          note: "Hub perdagangan Asia Tenggara",
        },
        {
          code: "EUR",
          label: "Euro",
          value: convertToIdr("EUR"),
          note: "Referensi pasar Eropa",
        },
      ],
    }
  } catch {
    return {
      updatedAt: "Data estimasi ditampilkan",
      isFallback: true,
      rates: fallbackRates,
    }
  }
}

export default async function HomePage() {
  const exchange = await getExchangeRates()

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
            <div className="absolute left-1/2 top-[-220px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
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
                  Dari Nusantara untuk Dunia
                </Badge>

                <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Bawa produkmu ke{" "}
                  <span className="gradient-primary-text">pasar global</span>{" "}
                  dari sini
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
                  INEXPORT membantu pelaku usaha Indonesia belajar ekspor,
                  memahami pasar tujuan, melihat gambaran kurs, dan menyiapkan
                  produk agar lebih siap bertemu buyer internasional.
                </p>

                <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/contact">
                      Mulai dari Sini <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="/export-academy">Pelajari Ekspor</Link>
                  </Button>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    "Belajar ekspor",
                    "Cek peluang pasar",
                    "Terhubung mitra",
                  ].map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center justify-center gap-2 rounded-full border bg-background/70 px-3 py-2 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl lg:justify-start"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

                <div className="relative overflow-hidden rounded-[2rem] border bg-background/80 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
                  <div className="relative overflow-hidden rounded-[1.5rem]">
                    <div className="relative h-[430px] w-full">
                      <Image
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&h=900&fit=crop"
                        alt="Pelaku usaha menyiapkan produk untuk ekspor"
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    </div>

                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3">
                      <div className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur-md">
                        Export Readiness
                      </div>

                      <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur-md">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                        Verified
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur-md">
                        <Globe2 className="h-3.5 w-3.5 text-[#FFA628]" />
                        Local Product, Global Market
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3">
                        {stats.slice(0, 3).map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-md"
                          >
                            <p className="font-heading text-2xl font-bold text-white">
                              {item.value}
                            </p>
                            <p className="mt-1 text-xs text-white/65">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 left-6 hidden rounded-2xl border bg-background/95 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <PackageCheck className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold">Siap ekspor bertahap</p>
                      <p className="text-xs text-muted-foreground">
                        Mulai dari produk, pasar, hingga buyer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* EXCHANGE PREVIEW */}
            <div className="mt-16 overflow-hidden rounded-[2rem] border bg-background/85 p-4 shadow-sm backdrop-blur-xl sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                    <WalletCards className="h-6 w-6" />
                  </div>

                  <div>
                    <p className="font-heading text-lg font-semibold text-foreground">
                      Gambaran kurs untuk keputusan ekspor
                    </p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {exchange.isFallback
                        ? "Data realtime belum tersedia, menampilkan estimasi untuk gambaran awal."
                        : `Update realtime: ${exchange.updatedAt}. Kurs bersifat indikatif.`}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {exchange.rates.map((rate) => (
                    <div
                      key={rate.code}
                      className="rounded-2xl border bg-muted/30 px-4 py-3"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        1 {rate.code}
                      </p>
                      <p className="mt-1 font-heading text-lg font-bold text-foreground">
                        {formatRupiah(rate.value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="secondary"
                className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
              >
                <ArrowRight className="mr-2 h-3.5 w-3.5" />
                Cara Mulai
              </Badge>

              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Mulai ekspor dengan 3 langkah sederhana
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                Tidak perlu langsung sempurna. Mulai dari memahami produk,
                membaca pasar, lalu menyiapkan langkah ekspor secara bertahap.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="group relative overflow-hidden rounded-[2rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                >
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] font-heading text-sm font-bold text-white">
                      {item.step}
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-foreground">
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
        </section>

        {/* PARTNERSHIP PROOF */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-25" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="secondary"
                className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
              >
                <Handshake className="mr-2 h-3.5 w-3.5" />
                Bukti Partnership
              </Badge>

              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Didukung jaringan partner untuk ekosistem ekspor
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                INEXPORT membangun kolaborasi dengan komunitas bisnis, komunitas
                dagang, mitra logistik, dan institusi akademik.
              </p>
            </div>

            <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] border bg-background/80 p-4 shadow-sm backdrop-blur-xl sm:p-5">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.name}
                    className="group rounded-2xl border bg-muted/30 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:bg-background hover:shadow-lg"
                  >
                    <div className="mx-auto flex h-24 w-full items-center justify-center rounded-xl border bg-white px-5">
                      <div className="relative h-14 w-full">
                        <Image
                          src={partner.logo}
                          alt={`Logo ${partner.name}`}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                          sizes="180px"
                        />
                      </div>
                    </div>

                    <p className="mt-4 text-sm font-semibold text-foreground">
                      {partner.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {partner.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[2rem] border bg-foreground p-1 text-background shadow-xl">
              <div className="relative overflow-hidden rounded-[1.75rem] p-6">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFA628]/20 blur-3xl" />
                <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#BC1824]/30 blur-3xl" />

                <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                      <Users className="h-6 w-6 text-[#FFA628]" />
                    </div>

                    <div>
                      <h3 className="font-heading text-xl font-semibold tracking-tight">
                        Ekosistem partner membantu bisnis melangkah lebih jauh.
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-background/65">
                        Dari edukasi, komunitas, logistik, hingga dukungan
                        akademik — kolaborasi menjadi fondasi perjalanan ekspor.
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/partners"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90"
                  >
                    Lihat Mitra <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY INEXPORT */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#FFA628]/10 blur-3xl" />
            <div className="absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <Badge
                  variant="secondary"
                  className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <Globe2 className="mr-2 h-3.5 w-3.5" />
                  Kenapa INEXPORT
                </Badge>

                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Dirancang untuk bisnis yang ingin ekspor tanpa bingung mulai
                  dari mana
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  INEXPORT menyederhanakan proses awal ekspor: memahami produk,
                  membaca pasar, melihat gambaran kurs, menyiapkan dokumen, dan
                  terhubung dengan partner pendukung.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  {[
                    "Cocok untuk UMKM dan eksportir pemula",
                    "Fokus pada langkah praktis, bukan teori saja",
                    "Terhubung dengan ekosistem partner dan komunitas",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  {reasons.map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.title}
                        className="group rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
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

        <CTASection
          title="Siap membawa produkmu ke pasar global?"
          subtitle="Mulai dari edukasi, kesiapan produk, gambaran pasar, hingga koneksi partner bersama INEXPORT."
          primaryAction={{ label: "Mulai Sekarang", href: "/contact" }}
          secondaryAction={{ label: "Lihat Academy", href: "/export-academy" }}
          showAppButton
        />
      </main>

      <Footer />
    </div>
  )
}
