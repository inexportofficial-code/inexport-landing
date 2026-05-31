import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Code2,
  Globe2,
  GraduationCap,
  Handshake,
  Layers3,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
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

// Simpan file ini di: app/partners/page.tsx
// Jangan tambahkan "use client" di file ini karena metadata hanya bisa dipakai di Server Component.

// ─── SEO ──────────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Mitra INEXPORT | Kolaborasi Ekspor untuk Bisnis Indonesia",
  description:
    "Bergabunglah sebagai mitra INEXPORT — logistik, universitas, komunitas bisnis, teknologi, dan mentor ekspor untuk membangun ekosistem ekspor digital Indonesia.",
  keywords: [
    "mitra ekspor indonesia",
    "kemitraan ekspor digital",
    "partner logistik ekspor",
    "komunitas ekspor umkm",
    "kolaborasi ekspor indonesia",
    "inexport partner",
    "ekosistem ekspor",
  ],
  alternates: { canonical: "https://inexport.id/partners" },
  openGraph: {
    title: "Mitra INEXPORT | Kolaborasi Ekspor untuk Bisnis Indonesia",
    description:
      "Bergabung sebagai mitra strategis INEXPORT dan bantu lebih banyak bisnis Indonesia masuk ke pasar global.",
    url: "https://inexport.id/partners",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "INEXPORT Partners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitra INEXPORT",
    description: "Bergabung sebagai mitra strategis INEXPORT dan bantu bisnis Indonesia go global.",
    images: [
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&h=630&q=80",
    ],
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

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Mitra INEXPORT",
  url: "https://inexport.id/partners",
  description:
    "Halaman kemitraan INEXPORT untuk logistik, universitas, komunitas, teknologi, dan mentor ekspor.",
  isPartOf: {
    "@type": "WebSite",
    name: "INEXPORT",
    url: "https://inexport.id",
  },
}

// ─── Types ────────────────────────────────────────────────────────────────────
type PartnerCategory = {
  title: string
  description: string
  partners: string[]
  iconName: "truck" | "building" | "users" | "graduation" | "code" | "handshake"
}

type FeaturedPartner = {
  name: string
  type: string
  logo?: string
  initials: string
  description: string
  benefits: string[]
}

type PartnerLogo = {
  name: string
  category: string
  initials: string
  logo?: string
}

type BenefitItem = {
  title: string
  description: string
  iconName: "globe" | "handshake" | "users" | "layers"
}

type PartnershipType = {
  title: string
  description: string
  iconName: "truck" | "graduation" | "users" | "code" | "award"
}

type CollabStep = {
  step: string
  title: string
  description: string
}

type ImpactStat = {
  value: string
  label: string
}

// ─── Images ───────────────────────────────────────────────────────────────────
const images = {
  hero:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&h=800&q=80",
  workshop:
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&h=800&q=80",
  meeting:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&h=600&q=80",
  community:
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&h=600&q=80",
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const impactStats: ImpactStat[] = [
  { value: "6+", label: "Kategori Mitra" },
  { value: "360°", label: "Ekosistem Ekspor" },
  { value: "B2B", label: "Fokus Kolaborasi" },
  { value: "Global", label: "Arah Pasar" },
]

// Logo dibuat fallback initials agar tidak error kalau file logo lokal belum ada di /public.
const partnerLogos: PartnerLogo[] = [
  { name: "INEXPORT", category: "Platform Ekspor", initials: "IN" },
  { name: "Okoce", category: "Komunitas Bisnis", initials: "OK" },
  { name: "Rajutarle", category: "Komunitas Dagang", initials: "RJ" },
  { name: "Tartaruga", category: "Mitra Logistik", initials: "TT" },
  { name: "Universitas Trisakti", category: "Mitra Akademik", initials: "UT" },
  { name: "Ekspora", category: "Mitra Ekspor", initials: "EK" },
]

const partnerCategories: PartnerCategory[] = [
  {
    iconName: "truck",
    title: "Mitra Logistik",
    description:
      "Kolaborasi dengan shipping, freight forwarding, warehousing, dan customs support untuk membantu proses pengiriman ekspor.",
    partners: ["Freight Forwarder", "Shipping Line", "Warehousing", "Customs Support"],
  },
  {
    iconName: "building",
    title: "Program Pemerintah",
    description:
      "Kolaborasi dengan program pemerintah, lembaga perdagangan, dan inisiatif penguatan ekspor nasional.",
    partners: ["Lembaga Perdagangan", "Dinas Terkait", "Program UMKM", "Kawasan Industri"],
  },
  {
    iconName: "users",
    title: "Komunitas Dagang",
    description:
      "Kemitraan dengan asosiasi, komunitas bisnis, dan jaringan eksportir untuk memperluas akses edukasi dan peluang pasar.",
    partners: ["Komunitas UMKM", "Asosiasi Bisnis", "Export Community", "Business Club"],
  },
  {
    iconName: "graduation",
    title: "Universitas & Pelatihan",
    description:
      "Kolaborasi akademik untuk pelatihan ekspor, kurikulum, riset, program mahasiswa, dan pengembangan talenta ekspor.",
    partners: ["Universitas", "Training Center", "Sekolah Bisnis", "Program Magang"],
  },
  {
    iconName: "code",
    title: "Mitra Teknologi",
    description:
      "Integrasi dengan solusi digital, data, AI, fintech, marketplace, dan tools pendukung operasional ekspor.",
    partners: ["SaaS Tools", "Data Provider", "Fintech", "AI Tools"],
  },
  {
    iconName: "handshake",
    title: "Jaringan Mentor & Konsultan",
    description:
      "Jaringan mentor, konsultan, dan praktisi ekspor yang membantu bisnis memahami strategi dan eksekusi pasar global.",
    partners: ["Mentor Ekspor", "Trade Advisor", "Business Coach", "Market Expert"],
  },
]

const featuredPartners: FeaturedPartner[] = [
  {
    name: "Universitas Trisakti",
    type: "Mitra Akademik",
    initials: "UT",
    description:
      "Kemitraan strategis untuk kurikulum edukasi ekspor, kolaborasi riset, program mahasiswa, dan pengembangan pelatihan ekspor.",
    benefits: ["Program sertifikasi bersama", "Peluang magang mahasiswa", "Kolaborasi riset", "Workshop pelatihan ekspor"],
  },
  {
    name: "PT Tartaruga",
    type: "Mitra Logistik",
    initials: "TL",
    description:
      "Mitra logistik yang mendukung konsultasi pengiriman, penanganan kargo, panduan bea cukai, dan alur pengiriman ekspor.",
    benefits: ["Dukungan tarif pengiriman", "Penanganan prioritas", "Alur pelacakan", "Panduan bea cukai"],
  },
  {
    name: "Jaringan Mentor Ekspor",
    type: "Mitra Mentor",
    initials: "EM",
    description:
      "Jaringan praktisi dan konsultan ekspor yang membantu UMKM memahami kesiapan ekspor, masuk pasar, dan komunikasi buyer.",
    benefits: ["Sesi belajar dipimpin mentor", "Tinjauan kesiapan bisnis", "Studi kasus ekspor", "Panduan pasar praktis"],
  },
]

const partnershipBenefits: BenefitItem[] = [
  {
    iconName: "globe",
    title: "Jangkauan Pasar Lebih Luas",
    description:
      "Perluas jangkauan layanan, program, atau produkmu ke komunitas bisnis Indonesia yang ingin masuk pasar global.",
  },
  {
    iconName: "handshake",
    title: "Peluang Co-Branding",
    description:
      "Bangun program bersama seperti webinar, export bootcamp, workshop, campaign, dan publikasi edukasi.",
  },
  {
    iconName: "users",
    title: "Akses Komunitas",
    description:
      "Terhubung dengan calon eksportir, UMKM, mentor, institusi pendidikan, dan business network di dalam ekosistem.",
  },
  {
    iconName: "layers",
    title: "Integrasi Platform",
    description:
      "Integrasikan layanan partner ke dalam alur platform INEXPORT, mulai dari edukasi, buyer, dokumen, sampai logistik.",
  },
]

const partnershipTypes: PartnershipType[] = [
  {
    iconName: "truck",
    title: "Mitra Logistik",
    description: "Untuk shipping, freight forwarding, customs clearance, warehousing, dan export delivery support.",
  },
  {
    iconName: "graduation",
    title: "Mitra Akademik",
    description: "Untuk kampus, training center, sekolah bisnis, dan institusi edukasi yang ingin membuat program ekspor.",
  },
  {
    iconName: "users",
    title: "Mitra Komunitas",
    description: "Untuk komunitas UMKM, asosiasi perdagangan, business club, dan export community.",
  },
  {
    iconName: "code",
    title: "Mitra Teknologi",
    description: "Untuk SaaS, data provider, fintech, marketplace, AI tools, dan solusi digital pendukung ekspor.",
  },
  {
    iconName: "award",
    title: "Mitra Mentor",
    description: "Untuk praktisi, konsultan, dan expert yang ingin membantu bisnis Indonesia memahami ekspor.",
  },
]

const collaborationProcess: CollabStep[] = [
  {
    step: "01",
    title: "Pengajuan Kemitraan",
    description: "Partner mengirimkan profil organisasi, bidang kolaborasi, dan tujuan kerja sama melalui form kontak.",
  },
  {
    step: "02",
    title: "Tinjauan Kecocokan Ekosistem",
    description: "Tim INEXPORT meninjau kecocokan partner dengan kebutuhan eksportir, academy, service, dan platform.",
  },
  {
    step: "03",
    title: "Pemetaan Program",
    description: "Kita susun bentuk kerja sama: webinar, training, integrasi layanan, campaign, atau community program.",
  },
  {
    step: "04",
    title: "Peluncuran Kolaborasi",
    description: "Program dijalankan bersama dengan positioning, komunikasi, dan alur support yang jelas.",
  },
]

// ─── Icon helpers ─────────────────────────────────────────────────────────────
function CategoryIcon({ name, className }: { name: PartnerCategory["iconName"]; className?: string }) {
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

function BenefitIcon({ name, className }: { name: BenefitItem["iconName"]; className?: string }) {
  const cls = className ?? "h-6 w-6"

  const icons = {
    globe: Globe2,
    handshake: Handshake,
    users: Users,
    layers: Layers3,
  }

  const Icon = icons[name]
  return <Icon className={cls} />
}

function TypeIcon({ name, className }: { name: PartnershipType["iconName"]; className?: string }) {
  const cls = className ?? "h-6 w-6"

  const icons = {
    truck: Truck,
    graduation: GraduationCap,
    users: Users,
    code: Code2,
    award: Award,
  }

  const Icon = icons[name]
  return <Icon className={cls} />
}

function InitialLogo({ initials, className = "h-9 w-9" }: { initials: string; className?: string }) {
  return (
    <div
      className={`${className} flex items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white`}
    >
      {initials}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main>
        {/* ── HERO ── */}
        <section
          aria-label="Mitra INEXPORT"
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
                  Mitra INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl text-balance font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl">
                  Membangun <span className="gradient-primary-text">Ekosistem Ekspor</span> yang Lebih Kuat
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
                  INEXPORT berkolaborasi dengan penyedia logistik, institusi pendidikan, komunitas bisnis, mentor, mitra
                  teknologi, dan program strategis untuk membantu lebih banyak bisnis Indonesia masuk ke pasar global.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Logistik", "Universitas", "Komunitas", "Teknologi"].map((item) => (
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
                    <Link href="#partner-network">Jelajahi Jaringan</Link>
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

                  <div className="relative overflow-hidden rounded-[1.5rem]">
                    <div className="relative h-[340px] w-full">
                      <Image
                        src={images.hero}
                        alt="Kolaborasi mitra ekspor INEXPORT"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-sm">
                        <Network className="h-3.5 w-3.5" />
                        Peta Ekosistem Mitra
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { title: "Akademi", text: "Pelatihan & sertifikasi" },
                          { title: "Logistik", text: "Pengiriman & bea cukai" },
                          { title: "Komunitas", text: "Akses jaringan eksportir" },
                          { title: "Teknologi", text: "Integrasi platform" },
                        ].map((item) => (
                          <div key={item.title} className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm">
                            <p className="text-xs font-semibold text-white">{item.title}</p>
                            <p className="mt-0.5 text-[11px] text-white/65">{item.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-5 hidden rounded-2xl border bg-background/90 p-4 shadow-xl backdrop-blur-xl sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Handshake className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Terbuka untuk Kolaborasi</p>
                      <p className="text-xs text-muted-foreground">Bangun ekosistem ekspor bersama</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {impactStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border bg-background/75 p-5 text-center shadow-sm backdrop-blur-xl">
                  <p className="gradient-primary-text font-heading text-3xl font-bold">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LOGO MITRA ── */}
        <section aria-label="Logo Mitra" className="relative overflow-hidden bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-xs font-semibold text-muted-foreground shadow-sm backdrop-blur-xl">
                <BadgeCheck className="h-3.5 w-3.5 text-[#BC1824]" />
                Jaringan Mitra Terpercaya
              </div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Didukung Organisasi di Seluruh Ekosistem Ekspor
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                Kampus, komunitas, logistik, dan jaringan bisnis yang bersama-sama mendukung perjalanan ekspor bersama
                INEXPORT.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-[2rem] border bg-muted/30 p-4 shadow-sm sm:p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.name}
                    className="group relative overflow-hidden rounded-2xl border bg-background p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-lg"
                  >
                    <div className="mx-auto flex h-16 w-full items-center justify-center rounded-xl border bg-muted/30 px-3">
                      {partner.logo ? (
                        <div className="relative h-10 w-full">
                          <Image
                            src={partner.logo}
                            alt={partner.name}
                            fill
                            className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                            sizes="100px"
                          />
                        </div>
                      ) : (
                        <InitialLogo initials={partner.initials} />
                      )}
                    </div>
                    <p className="mt-3 text-xs font-semibold text-foreground">{partner.name}</p>
                    <p className="mt-1 text-[11px] leading-4 text-muted-foreground">{partner.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── GALERI ── */}
        <section aria-label="Galeri Kolaborasi" className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Kolaborasi Nyata"
              title="Momen Kemitraan & Kegiatan Bersama"
              description="Dari workshop pelatihan hingga business matching — inilah wujud nyata kolaborasi ekosistem ekspor Indonesia bersama INEXPORT."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="group relative overflow-hidden rounded-[2rem] border shadow-2xl">
                  <div className="relative h-[380px] w-full">
                    <Image
                      src={images.workshop}
                      alt="Workshop kemitraan ekspor INEXPORT"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-sm">
                      <Video className="h-3.5 w-3.5" />
                      Workshop Kemitraan Ekspor
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white">
                      Sesi Pelatihan & Business Matching Bersama Mitra
                    </h3>
                    <p className="mt-2 text-sm text-white/75">
                      Program kolaborasi intensif bersama mitra logistik, akademik, dan komunitas bisnis ekspor Indonesia.
                    </p>
                    <Button size="sm" className="mt-4 rounded-full border-0 bg-white font-semibold text-[#BC1824] hover:bg-white/90" asChild>
                      <Link href="#become-partner">
                        Gabung sebagai Mitra <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:col-span-5">
                {[
                  {
                    src: images.meeting,
                    alt: "Pertemuan mitra bisnis INEXPORT",
                    title: "Pertemuan Mitra Strategis",
                    href: "/contact",
                    cta: "Daftar diskusi",
                  },
                  {
                    src: images.community,
                    alt: "Program komunitas ekspor INEXPORT",
                    title: "Program Komunitas Ekspor",
                    href: "#partner-network",
                    cta: "Lihat kategori mitra",
                  },
                ].map((item) => (
                  <div key={item.title} className="group relative overflow-hidden rounded-[2rem] border shadow-sm">
                    <div className="relative h-[172px] w-full">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 35vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="font-heading text-sm font-semibold text-white">{item.title}</h4>
                      <Link href={item.href} className="mt-1 inline-flex items-center gap-1 text-xs text-white/75 transition-colors hover:text-white">
                        {item.cta} <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── KATEGORI MITRA ── */}
        <section id="partner-network" aria-label="Jaringan Mitra" className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.12]" />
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
                    <h3 className="font-heading text-xl font-semibold text-foreground">{category.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{category.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {category.partners.map((partner) => (
                        <span key={partner} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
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

        {/* ── MITRA UNGGULAN ── */}
        <section aria-label="Mitra Unggulan" className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Mitra Unggulan"
              title="Kemitraan Strategis yang Mendorong Pertumbuhan Ekspor"
              description="Highlight mitra yang berperan dalam edukasi, operasional, mentorship, dan akses ekosistem ekspor."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {featuredPartners.map((partner, index) => (
                <div
                  key={partner.name}
                  className={`rounded-[2rem] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                    index === 0 ? "bg-foreground text-background" : "bg-background text-foreground"
                  }`}
                >
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <div
                        className={`mb-3 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                          index === 0 ? "bg-background/10 text-background/75 ring-1 ring-background/15" : "bg-[#BC1824]/10 text-[#BC1824]"
                        }`}
                      >
                        {partner.type}
                      </div>
                      <h3 className="font-heading text-2xl font-bold tracking-tight">{partner.name}</h3>
                    </div>

                    <div
                      className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl ${
                        index === 0 ? "bg-background/10 ring-1 ring-background/15" : "bg-muted"
                      }`}
                    >
                      {partner.logo ? (
                        <Image src={partner.logo} alt={partner.name} fill className="object-contain p-1" sizes="56px" />
                      ) : (
                        <InitialLogo initials={partner.initials} className="h-full w-full" />
                      )}
                    </div>
                  </div>

                  <p className={`text-sm leading-7 ${index === 0 ? "text-background/65" : "text-muted-foreground"}`}>
                    {partner.description}
                  </p>

                  <div className={`mt-6 space-y-3 border-t pt-6 ${index === 0 ? "border-background/10" : "border-border"}`}>
                    {partner.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-3">
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${index === 0 ? "text-[#FFA628]" : "text-[#BC1824]"}`} />
                        <p className={`text-sm leading-6 ${index === 0 ? "text-background/70" : "text-muted-foreground"}`}>{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── JADI MITRA ── */}
        <section id="become-partner" aria-label="Jadi Mitra INEXPORT" className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <SectionHeading
                  badge="Jadi Mitra"
                  title="Bergabunglah dalam Ekosistem INEXPORT"
                  description="Kami membuka peluang kolaborasi untuk organisasi yang ingin membantu bisnis Indonesia lebih siap dan terhubung ke pasar global."
                  centered={false}
                />

                <div className="mt-8 rounded-[2rem] border bg-foreground p-6 text-background shadow-xl">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background/10 ring-1 ring-background/15">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight">Bangun dampak ekspor nyata bersama.</h3>
                  <p className="mt-3 text-sm leading-7 text-background/65">
                    Partner bisa berkontribusi melalui edukasi, layanan profesional, integrasi platform, community program,
                    event, webinar, dan support operasional ekspor.
                  </p>
                </div>

                <Button size="lg" className="gradient-primary mt-8 h-12 rounded-full border-0 px-6 font-semibold text-white" asChild>
                  <Link href="/contact">
                    Daftar Kemitraan <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  {partnershipBenefits.map((benefit) => (
                    <div key={benefit.title} className="border-t border-[#BC1824]/25 bg-background px-1 pt-6">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                        <BenefitIcon name={benefit.iconName} />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">{benefit.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TIPE KEMITRAAN ── */}
        <section aria-label="Tipe Kemitraan" className="relative overflow-hidden bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Tipe Kemitraan"
              title="Pilih Model Kolaborasi yang Tepat"
              description="INEXPORT bisa berkolaborasi dengan berbagai jenis partner berdasarkan keahlian dan kontribusi terhadap ekosistem ekspor."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {partnershipTypes.map((type) => (
                <div
                  key={type.title}
                  className="rounded-[1.5rem] border bg-background p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BC1824]/30 hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                    <TypeIcon name={type.iconName} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{type.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{type.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROSES ── */}
        <section aria-label="Proses Kolaborasi" className="relative overflow-hidden bg-background py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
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
                    Kami membantu memetakan bentuk kerja sama agar partner tidak hanya terdaftar, tapi benar-benar punya peran
                    dalam perjalanan ekspor pengguna.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative">
                  <div className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-[#BC1824] via-[#FFA628] to-[#BC1824]/20" />
                  <div className="space-y-6">
                    {collaborationProcess.map((item) => (
                      <div key={item.step} className="relative pl-16">
                        <div className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border bg-background shadow-lg">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">
                            {item.step}
                          </div>
                        </div>
                        <div className="rounded-[1.75rem] border bg-background p-6 shadow-sm">
                          <h3 className="font-heading text-xl font-semibold text-foreground">{item.title}</h3>
                          <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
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
