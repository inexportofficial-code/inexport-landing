import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Code2,
  Globe2,
  GraduationCap,
  Handshake,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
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
  title: "Mitra INEXPORT | Kolaborasi Ekspor, Logistik, Kampus & Komunitas",
  description:
    "Bergabung sebagai mitra INEXPORT untuk membangun ekosistem ekspor Indonesia bersama komunitas bisnis, kampus, mentor, mitra logistik, dan partner teknologi.",
  keywords: [
    "mitra INEXPORT",
    "mitra ekspor Indonesia",
    "kolaborasi ekspor",
    "partner logistik ekspor",
    "komunitas ekspor UMKM",
    "kampus ekspor",
    "mentor ekspor",
    "ekosistem ekspor digital",
    "pelatihan ekspor Indonesia",
    "business matching ekspor",
  ],
  authors: [{ name: "INEXPORT" }],
  creator: "INEXPORT",
  publisher: "INEXPORT",
  alternates: {
    canonical: "/partners",
  },
  openGraph: {
    title: "Mitra INEXPORT | Kolaborasi Ekspor untuk Bisnis Indonesia",
    description:
      "Bangun ekosistem ekspor Indonesia bersama INEXPORT melalui kolaborasi komunitas bisnis, kampus, mentor, logistik, dan teknologi.",
    url: "https://inexport.id/partners",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://inexport.id/logo-inexport.jpeg",
        width: 1200,
        height: 630,
        alt: "Mitra INEXPORT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitra INEXPORT | Kolaborasi Ekspor Indonesia",
    description:
      "Bergabung sebagai mitra INEXPORT dan bantu bisnis Indonesia lebih siap masuk pasar global.",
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
    name: "Mitra INEXPORT",
    url: "https://inexport.id/partners",
    headline: "Mitra INEXPORT | Kolaborasi Ekspor untuk Bisnis Indonesia",
    description:
      "Halaman kemitraan INEXPORT untuk logistik, universitas, komunitas bisnis, teknologi, mentor, dan ekosistem pendukung ekspor Indonesia.",
    isPartOf: {
      "@type": "WebSite",
      name: "INEXPORT",
      url: "https://inexport.id",
    },
    about: {
      "@type": "Thing",
      name: "Kemitraan ekspor digital Indonesia",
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
        name: "Mitra",
        item: "https://inexport.id/partners",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mitra INEXPORT",
    itemListElement: [
      {
        "@type": "Organization",
        position: 1,
        name: "Okoce",
        description: "Komunitas bisnis mitra INEXPORT.",
      },
      {
        "@type": "Organization",
        position: 2,
        name: "Rajutarle",
        description: "Komunitas dagang mitra INEXPORT.",
      },
      {
        "@type": "Organization",
        position: 3,
        name: "Tartaruga",
        description: "Mitra logistik INEXPORT.",
      },
      {
        "@type": "CollegeOrUniversity",
        position: 4,
        name: "Universitas Trisakti",
        description: "Mitra akademik INEXPORT.",
      },
    ],
  },
]

type PartnerLogo = {
  name: string
  category: string
  logo: string
}

type PartnerCategory = {
  title: string
  description: string
  partners: string[]
  iconName: "truck" | "building" | "users" | "graduation" | "code" | "handshake"
}

type BenefitItem = {
  title: string
  description: string
  iconName: "globe" | "handshake" | "users"
}

type ProcessStep = {
  step: string
  title: string
  description: string
}

const partnerLogos: PartnerLogo[] = [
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

const partnerCategories: PartnerCategory[] = [
  {
    iconName: "truck",
    title: "Mitra Logistik",
    description:
      "Kolaborasi dengan partner pengiriman, freight forwarding, warehousing, dan customs support untuk membantu proses ekspor.",
    partners: ["Freight Forwarder", "Shipping Support", "Customs", "Warehousing"],
  },
  {
    iconName: "graduation",
    title: "Mitra Akademik",
    description:
      "Kolaborasi dengan kampus dan lembaga pelatihan untuk membangun edukasi ekspor yang praktis dan aplikatif.",
    partners: ["Universitas", "Training Center", "Workshop", "Sertifikasi"],
  },
  {
    iconName: "users",
    title: "Komunitas Bisnis",
    description:
      "Kemitraan dengan komunitas UMKM, asosiasi bisnis, dan jaringan usaha untuk memperluas akses edukasi ekspor.",
    partners: ["Komunitas UMKM", "Asosiasi Bisnis", "Business Club", "Event Komunitas"],
  },
  {
    iconName: "code",
    title: "Mitra Teknologi",
    description:
      "Integrasi dengan solusi digital, data, tools bisnis, dan teknologi pendukung operasional ekspor.",
    partners: ["SaaS Tools", "Data Provider", "Digital Platform", "AI Tools"],
  },
  {
    iconName: "building",
    title: "Program Institusi",
    description:
      "Kolaborasi dengan institusi, program pembinaan, dan stakeholder yang mendukung pertumbuhan ekspor nasional.",
    partners: ["Program UMKM", "Lembaga Pembinaan", "Ekosistem Bisnis", "Stakeholder"],
  },
  {
    iconName: "handshake",
    title: "Mentor & Konsultan",
    description:
      "Jaringan mentor, praktisi, dan konsultan yang membantu bisnis memahami strategi, dokumen, dan proses ekspor.",
    partners: ["Mentor Ekspor", "Trade Advisor", "Business Coach", "Market Expert"],
  },
]

const benefits: BenefitItem[] = [
  {
    iconName: "globe",
    title: "Jangkauan Lebih Luas",
    description:
      "Partner dapat menjangkau komunitas pelaku usaha Indonesia yang sedang belajar dan bersiap masuk pasar global.",
  },
  {
    iconName: "handshake",
    title: "Kolaborasi Program",
    description:
      "Bangun program bersama seperti webinar, bootcamp, workshop, mentoring, campaign, dan business matching.",
  },
  {
    iconName: "users",
    title: "Akses Ekosistem",
    description:
      "Terhubung dengan UMKM, eksportir pemula, mentor, kampus, komunitas, dan jaringan bisnis pendukung ekspor.",
  },
]

const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Ajukan Kemitraan",
    description:
      "Partner mengirimkan profil organisasi, bidang kolaborasi, dan bentuk kontribusi yang ingin dibangun bersama INEXPORT.",
  },
  {
    step: "02",
    title: "Pemetaan Kebutuhan",
    description:
      "Tim INEXPORT meninjau kecocokan partner dengan kebutuhan pengguna, program edukasi, layanan, dan ekosistem.",
  },
  {
    step: "03",
    title: "Susun Program",
    description:
      "Bentuk kerja sama disusun secara jelas, mulai dari event, edukasi, integrasi layanan, hingga program komunitas.",
  },
  {
    step: "04",
    title: "Jalankan Kolaborasi",
    description:
      "Program dijalankan bersama dengan alur komunikasi, positioning, dan target dampak yang terukur.",
  },
]

function CategoryIcon({
  name,
  className,
}: {
  name: PartnerCategory["iconName"]
  className?: string
}) {
  const cls = className ?? "h-6 w-6"

  const icons = {
    truck: Truck,
    building: Building2,
    users: Users,
    graduation: GraduationCap,
    code: Code2,
    handshake: Handshake,
  }

  const Icon = icons[name]
  return <Icon className={cls} />
}

function BenefitIcon({
  name,
  className,
}: {
  name: BenefitItem["iconName"]
  className?: string
}) {
  const cls = className ?? "h-6 w-6"

  const icons = {
    globe: Globe2,
    handshake: Handshake,
    users: Users,
  }

  const Icon = icons[name]
  return <Icon className={cls} />
}

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-180px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-40 top-32 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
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
                  Mitra INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl">
                  Bangun{" "}
                  <span className="gradient-primary-text">
                    Ekosistem Ekspor
                  </span>{" "}
                  Bersama
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
                  INEXPORT membuka kolaborasi dengan kampus, komunitas bisnis,
                  partner logistik, teknologi, mentor, dan institusi pendukung
                  untuk membantu lebih banyak bisnis Indonesia siap masuk pasar
                  global.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Logistik", "Akademik", "Komunitas", "Mentor"].map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                      Mitra {item}
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#become-partner">
                      Jadi Mitra <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link href="#partner-network">Lihat Jaringan</Link>
                  </Button>
                </div>
              </div>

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
                      inexport.id/partners
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Terverifikasi
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] bg-foreground p-6 text-background sm:p-8">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-xs font-semibold text-background/80 ring-1 ring-background/15">
                      <Network className="h-3.5 w-3.5 text-[#FFA628]" />
                      Peta Ekosistem Partner
                    </div>

                    <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                      Satu jaringan untuk mendukung perjalanan ekspor Indonesia.
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-background/65">
                      Partner dapat berkontribusi melalui edukasi, mentoring,
                      logistik, teknologi, event, community activation, dan
                      akses pasar.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-3">
                      {["Academy", "Logistics", "Community", "Technology"].map(
                        (item) => (
                          <div
                            key={item}
                            className="rounded-2xl bg-background/10 p-4 ring-1 ring-background/15"
                          >
                            <p className="font-heading text-sm font-semibold">
                              {item}
                            </p>
                            <p className="mt-1 text-xs text-background/60">
                              Partner ecosystem
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { value: "4", label: "Mitra Utama" },
                { value: "6+", label: "Kategori Kolaborasi" },
                { value: "B2B", label: "Fokus Program" },
                { value: "Global", label: "Arah Pasar" },
              ].map((stat) => (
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

        <section className="relative overflow-hidden bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-xs font-semibold text-muted-foreground shadow-sm backdrop-blur-xl">
                <BadgeCheck className="h-3.5 w-3.5 text-[#BC1824]" />
                Jaringan Mitra Terpercaya
              </div>

              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Mitra yang Mendukung Ekosistem INEXPORT
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                Kolaborasi bersama komunitas, kampus, dan partner logistik yang
                mendukung perjalanan ekspor bisnis Indonesia.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2rem] border bg-muted/30 p-4 shadow-sm sm:p-5">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.name}
                    className="group relative overflow-hidden rounded-2xl border bg-background p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-lg"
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
                    <p className="mt-1 text-xs leading-4 text-muted-foreground">
                      {partner.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="partner-network"
          className="relative overflow-hidden bg-muted/30 py-16 sm:py-24"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Jaringan Mitra"
              title="Kolaborasi Lintas Sektor Pendukung Ekspor"
              description="INEXPORT membangun jaringan kolaborasi lintas sektor untuk memperkuat edukasi, akses pasar, teknologi, operasional, dan support ekspor."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {partnerCategories.map((category) => (
                <div
                  key={category.title}
                  className="group relative overflow-hidden rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/10 via-transparent to-[#FFA628]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 text-[#BC1824] ring-1 ring-[#BC1824]/10">
                      <CategoryIcon name={category.iconName} />
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {category.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {category.partners.map((partner) => (
                        <span
                          key={partner}
                          className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="become-partner"
          className="relative overflow-hidden bg-background py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="Jadi Mitra"
                  title="Bergabung dalam Ekosistem INEXPORT"
                  description="Kami membuka peluang kolaborasi untuk organisasi yang ingin membantu bisnis Indonesia lebih siap dan terhubung ke pasar global."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Rocket className="h-6 w-6" />
                  </div>

                  <h3 className="font-heading text-2xl font-semibold tracking-tight">
                    Bangun dampak ekspor nyata bersama.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Partner bisa berkontribusi melalui edukasi, layanan
                    profesional, integrasi platform, community program, event,
                    webinar, dan support operasional ekspor.
                  </p>
                </div>

                <Button
                  size="lg"
                  className="gradient-primary mt-8 h-12 rounded-full border-0 px-6 font-semibold text-white"
                  asChild
                >
                  <Link href="/contact">
                    Daftar Kemitraan <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-5 sm:grid-cols-3">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="rounded-[1.75rem] border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                        <BenefitIcon name={benefit.iconName} />
                      </div>

                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {benefit.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  badge="Proses Kolaborasi"
                  title="Dari Pengajuan hingga Peluncuran Program"
                  description="Proses kolaborasi dibuat sederhana, terarah, dan fokus pada nilai yang bisa diberikan untuk eksportir Indonesia."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-background p-6 shadow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                    <Target className="h-6 w-6" />
                  </div>

                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                    Ruang lingkup jelas. Program jelas. Dampak nyata.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Kami membantu memetakan bentuk kerja sama agar partner tidak
                    hanya terdaftar, tetapi benar-benar punya peran dalam
                    perjalanan ekspor pengguna.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-5">
                  {processSteps.map((item) => (
                    <div
                      key={item.step}
                      className="grid gap-4 rounded-[1.75rem] border bg-background p-6 shadow-sm sm:grid-cols-[64px_1fr]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] font-heading text-sm font-bold text-white">
                        {item.step}
                      </div>

                      <div>
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Siap Membangun Dampak Ekspor Bersama?"
          subtitle="Bergabunglah sebagai mitra INEXPORT dan bantu bisnis Indonesia belajar, terhubung, dan berkembang ke pasar global."
          primaryAction={{ label: "Daftar Kemitraan", href: "/contact" }}
          secondaryAction={{ label: "Jadwalkan Diskusi", href: "/contact" }}
          showAppButton
        />
      </main>

      <Footer />
    </div>
  )
}
