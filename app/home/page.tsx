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

function formatRupiah(value: number | null) {
  if (!value) return "Sedang diperbarui"

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value)
}

function formatUpdatedAt(value?: string) {
  if (!value) return "Update otomatis"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "Update otomatis"
  }

  return date.toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  })
}

async function getExchangeRates(): Promise<{
  updatedAt: string
  rates: FxRate[]
}> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 60 * 60 * 6 },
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
      rates: [
        {
          code: "USD",
          label: "US Dollar",
          value: usdToIdr,
          note: "Acuan utama transaksi global",
        },
        {
          code: "CNY",
          label: "Chinese Yuan",
          value: convertToIdr("CNY"),
          note: "Penting untuk sourcing & manufaktur",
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
          note: "Pasar Eropa & buyer internasional",
        },
        {
          code: "JPY",
          label: "Japanese Yen",
          value: convertToIdr("JPY"),
          note: "Referensi pasar Asia Timur",
        },
        {
          code: "AUD",
          label: "Australian Dollar",
          value: convertToIdr("AUD"),
          note: "Peluang pasar Australia",
        },
      ],
    }
  } catch {
    return {
      updatedAt: "Data kurs sedang diperbarui",
      rates: [
        {
          code: "USD",
          label: "US Dollar",
          value: null,
          note: "Acuan utama transaksi global",
        },
        {
          code: "CNY",
          label: "Chinese Yuan",
          value: null,
          note: "Penting untuk sourcing & manufaktur",
        },
        {
          code: "SGD",
          label: "Singapore Dollar",
          value: null,
          note: "Hub perdagangan Asia Tenggara",
        },
        {
          code: "EUR",
          label: "Euro",
          value: null,
          note: "Pasar Eropa & buyer internasional",
        },
        {
          code: "JPY",
          label: "Japanese Yen",
          value: null,
          note: "Referensi pasar Asia Timur",
        },
        {
          code: "AUD",
          label: "Australian Dollar",
          value: null,
          note: "Peluang pasar Australia",
        },
      ],
    }
  }
}

const highlights = [
  {
    icon: BookOpen,
    title: "Belajar Ekspor",
    description:
      "Materi praktis untuk memahami dasar ekspor, dokumen, regulasi, harga, dan kesiapan bisnis.",
  },
  {
    icon: BarChart3,
    title: "Baca Peluang Pasar",
    description:
      "Pahami gambaran negara tujuan, nilai tukar, kebutuhan buyer, dan potensi kategori produk.",
  },
  {
    icon: Handshake,
    title: "Terhubung ke Ekosistem",
    description:
      "Bangun koneksi dengan mentor, komunitas, mitra logistik, dan partner pendukung ekspor.",
  },
]

const steps = [
  {
    step: "01",
    title: "Cek kesiapan bisnis",
    description:
      "Mulai dari produk, kapasitas produksi, legalitas, harga, dan kemampuan memenuhi permintaan buyer.",
  },
  {
    step: "02",
    title: "Pelajari pasar tujuan",
    description:
      "Lihat peluang negara tujuan, kebutuhan produk, mata uang, dan kondisi pasar internasional.",
  },
  {
    step: "03",
    title: "Siapkan ekspor bertahap",
    description:
      "Susun dokumen, packaging, logistik, komunikasi buyer, dan strategi pengiriman.",
  },
]

const stats = [
  { value: "360°", label: "Ekosistem ekspor" },
  { value: "B2B", label: "Fokus bisnis" },
  { value: "Digital", label: "Platform berbasis data" },
  { value: "Global", label: "Arah pasar" },
]

export default async function HomePage() {
  const exchange = await getExchangeRates()

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/40 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-220px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <Badge
                variant="secondary"
                className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
              >
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                Dari Nusantara untuk Dunia
              </Badge>

              <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl">
                Ekspor terasa lebih mudah dengan{" "}
                <span className="gradient-primary-text">INEXPORT</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                Platform digital untuk membantu pelaku usaha Indonesia belajar ekspor,
                membaca peluang pasar, memahami nilai tukar, dan terhubung dengan
                ekosistem global.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                  asChild
                >
                  <Link href="/contact">
                    Mulai Konsultasi <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                  asChild
                >
                  <Link href="/export-academy">Lihat Academy</Link>
                </Button>
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border bg-background/80 p-5 text-center shadow-sm backdrop-blur-xl"
                >
                  <p className="gradient-primary-text font-heading text-3xl font-bold">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXCHANGE RATE */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <Badge
                  variant="secondary"
                  className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <WalletCards className="mr-2 h-3.5 w-3.5" />
                  Kurs Hari Ini
                </Badge>

                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Gambaran nilai tukar untuk keputusan ekspor
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Cek gambaran nilai Rupiah terhadap mata uang penting seperti USD,
                  CNY, SGD, EUR, JPY, dan AUD sebelum menghitung harga, margin,
                  serta estimasi biaya ekspor.
                </p>

                <p className="mt-4 text-xs text-muted-foreground">
                  Update: {exchange.updatedAt}. Kurs bersifat indikatif dan bukan
                  kurs transaksi bank.
                </p>
              </div>

              <div className="rounded-[2rem] border bg-muted/30 p-4 shadow-sm sm:p-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  {exchange.rates.map((rate) => (
                    <div
                      key={rate.code}
                      className="rounded-2xl border bg-background p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BC1824]/30 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                            1 {rate.code}
                          </p>
                          <h3 className="mt-2 font-heading text-2xl font-bold text-foreground">
                            {formatRupiah(rate.value)}
                          </h3>
                        </div>

                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                          <TrendingUp className="h-5 w-5" />
                        </div>
                      </div>

                      <p className="mt-4 text-sm font-medium text-foreground">
                        {rate.label}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {rate.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-background px-4 py-3 text-xs text-muted-foreground">
                  <span>Sumber data: ExchangeRate-API open endpoint</span>
                  <span>Revalidasi: 6 jam</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="secondary"
                className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
              >
                <Globe2 className="mr-2 h-3.5 w-3.5" />
                Kenapa INEXPORT
              </Badge>

              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Dibuat untuk eksportir pemula dan bisnis yang ingin naik kelas
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                INEXPORT menyederhanakan proses awal ekspor: belajar, cek peluang,
                siapkan dokumen, hitung biaya, dan temukan support yang tepat.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="group rounded-[2rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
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
        </section>

        {/* ECOSYSTEM */}
        <section className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#FFA628]/10 blur-3xl" />
            <div className="absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <Badge
                  variant="secondary"
                  className="mb-5 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <ShieldCheck className="mr-2 h-3.5 w-3.5" />
                  Ekosistem Ekspor
                </Badge>

                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Satu tempat untuk memahami perjalanan ekspor
                </h2>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Mulai dari edukasi, kesiapan produk, dokumen, logistik, sampai
                  jaringan partner — semuanya disusun agar lebih mudah dipahami
                  oleh pelaku usaha Indonesia.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  {[
                    "Materi ekspor yang lebih praktis dan bertahap",
                    "Gambaran biaya, kurs, dan persiapan operasional",
                    "Koneksi ke mentor, komunitas, dan mitra pendukung",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <p className="text-sm leading-6 text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[2rem] border bg-foreground p-6 text-background shadow-2xl shadow-black/10 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      {
                        icon: PackageCheck,
                        title: "Produk",
                        text: "Cek kesiapan produk, kemasan, kapasitas, dan positioning.",
                      },
                      {
                        icon: Truck,
                        title: "Logistik",
                        text: "Pahami pengiriman, estimasi biaya, dan kebutuhan dokumen.",
                      },
                      {
                        icon: Users,
                        title: "Buyer",
                        text: "Pelajari cara komunikasi, follow up, dan membaca kebutuhan buyer.",
                      },
                      {
                        icon: Globe2,
                        title: "Market",
                        text: "Baca peluang negara tujuan dan kondisi mata uang.",
                      },
                    ].map((item) => {
                      const Icon = item.icon

                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl bg-background/10 p-5 ring-1 ring-background/15"
                        >
                          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-background/10">
                            <Icon className="h-5 w-5 text-[#FFA628]" />
                          </div>
                          <h3 className="font-heading text-lg font-semibold">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-background/65">
                            {item.text}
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

        {/* STEPS */}
        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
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
                Mulai ekspor dengan langkah yang lebih jelas
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((item) => (
                <div key={item.step} className="rounded-[2rem] border bg-background p-6 shadow-sm">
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
              ))}
            </div>
          </div>
        </section>

        <CTASection
          title="Siap mulai perjalanan ekspor?"
          subtitle="Bangun kesiapan bisnis, pahami peluang pasar, dan terhubung dengan ekosistem INEXPORT."
          primaryAction={{ label: "Mulai Sekarang", href: "/contact" }}
          secondaryAction={{ label: "Book Consultation", href: "/contact" }}
          showAppButton
        />
      </main>

      <Footer />
    </div>
  )
}
