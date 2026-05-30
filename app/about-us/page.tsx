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
  CheckCircle2,
  Code2,
  Crown,
  Eye,
  FileText,
  Globe2,
  Handshake,
  Heart,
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
  Camera,
  Building2,
} from "lucide-react"

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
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
  alternates: { canonical: "https://inexport.id/about-us" },
  openGraph: {
    title: "Tentang Kami | INEXPORT – Platform Ekspor Digital Indonesia",
    description:
      "Kami membantu UMKM dan pelaku usaha Indonesia menjual produk lokal ke pasar global melalui edukasi, teknologi, dan jaringan buyer internasional.",
    url: "https://inexport.id/about-us",
    siteName: "INEXPORT",
    locale: "id_ID",
    type: "website",
    images: [{ url: "https://inexport.id/logo-inexport.jpeg", width: 1200, height: 630, alt: "INEXPORT" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Kami | INEXPORT",
    description: "Platform ekspor digital untuk UMKM Indonesia.",
    images: ["https://inexport.id/logo-inexport.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
}

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "INEXPORT",
  url: "https://inexport.id",
  logo: "https://inexport.id/logo-inexport.jpeg",
  description: "Platform ekspor digital Indonesia untuk UMKM.",
  foundingLocation: { "@type": "Place", addressCountry: "ID" },
  sameAs: ["https://app.inexport.id"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: "https://inexport.id/contact" },
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const stats = [
  { value: "5.000+", label: "Bisnis yang Dilayani", icon: Building2 },
  { value: "50+", label: "Kursus Ekspor", icon: BookOpen },
  { value: "30+", label: "Negara Tujuan", icon: Globe2 },
  { value: "1.000+", label: "Koneksi Buyer", icon: Handshake },
]

const values = [
  { icon: Lightbulb, title: "Inovasi", description: "Kami terus mengembangkan platform agar sesuai dengan kebutuhan eksportir Indonesia yang terus berubah dan berkembang pesat." },
  { icon: Heart, title: "Pemberdayaan", description: "Kami percaya setiap bisnis Indonesia memiliki potensi untuk sukses di pasar global, berapapun ukurannya." },
  { icon: Users, title: "Komunitas", description: "Kami membangun ekosistem yang suportif bagi eksportir, mentor, dan mitra untuk tumbuh dan berkembang bersama." },
  { icon: Globe2, title: "Dampak Global", description: "Kami berkomitmen menempatkan produk-produk unggulan Indonesia di peta pasar internasional." },
]

const team = [
  { name: "Hasna Chorunnisa", role: "Chief Executive Officer", shortRole: "CEO", icon: Crown, bio: "Memimpin visi perusahaan, strategi ekosistem ekspor, dan kemitraan jangka panjang INEXPORT.", focus: "Visi & Strategi Bisnis", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face" },
  { name: "Shafira Maudyna", role: "Chief Technology Officer", shortRole: "CTO", icon: Code2, bio: "Membangun fondasi teknologi di balik platform ekspor digital, tools AI, dan infrastruktur produk.", focus: "Teknologi & Platform AI", photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=face" },
  { name: "Clara", role: "Chief Marketing Officer", shortRole: "CMO", icon: Megaphone, bio: "Mendorong pertumbuhan brand, strategi kampanye ekspor, edukasi pasar, dan keterlibatan komunitas.", focus: "Brand & Growth Marketing", photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face" },
  { name: "Munaa Raudhatul Jannah", role: "Chief Product Officer", shortRole: "CPO", icon: Boxes, bio: "Merancang pengalaman produk, perjalanan belajar ekspor, dan fitur platform yang berpusat pada pengguna.", focus: "Produk & Pengalaman Pengguna", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face" },
  { name: "Chaerudin Saputra", role: "Chief Operating Officer", shortRole: "COO", icon: Settings2, bio: "Mengelola operasional, jaringan mentor, pengiriman layanan, dan alur kolaborasi mitra.", focus: "Operasional & Kemitraan", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face" },
]

const partnerLogos = [
  { name: "INEXPORT", category: "Mitra Ekspor", initials: "IN", logo: "/logo-inexport.jpeg" },
  { name: "Okoce", category: "Komunitas Bisnis", initials: "OK", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", category: "Komunitas Dagang", initials: "RJ", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", category: "Jaringan Bisnis", initials: "TT", logo: "/logo_tartaruga.png" },
  { name: "Usakti", category: "Mitra Universitas", initials: "US", logo: "/logo_usakti.png" },
  { name: "Mitra Pemerintah", category: "Mitra Pemerintah", initials: "GP", logo: "" },
]

const ecosystemItems = [
  { icon: BookOpen, title: "Edukasi Ekspor", description: "Jalur pembelajaran terstruktur untuk pemula, UMKM, dan bisnis siap ekspor.", href: "/export-academy" },
  { icon: Network, title: "Koneksi Global", description: "Pencocokan buyer, mentor, komunitas, dan mitra dalam satu ekosistem ekspor.", href: "/export-services" },
  { icon: FileText, title: "Eksekusi Digital", description: "Kesiapan ekspor, template dokumen, wawasan pasar, dan tools pendukung.", href: "/resources" },
]

// Gallery foto nyata dari Unsplash (relevan ekspor/bisnis Indonesia)
const galleryPhotos = [
  { src: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&fit=crop", alt: "Pelatihan ekspor INEXPORT", caption: "Workshop Ekspor" },
  { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=500&fit=crop", alt: "Komunitas eksportir Indonesia", caption: "Komunitas Eksportir" },
  { src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=500&fit=crop", alt: "Kolaborasi mitra INEXPORT", caption: "Kolaborasi Mitra" },
]

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>

        {/* ── Hero ── */}
        <section aria-label="Tentang INEXPORT" className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-160px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="text-center lg:col-span-6 lg:text-left">
                <Badge variant="secondary" className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824] hover:bg-[#BC1824]/15">
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  Tentang INEXPORT
                </Badge>
                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Memberdayakan Bisnis Indonesia untuk{" "}
                  <span className="gradient-primary-text">Go Global</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  INEXPORT adalah ekosistem ekspor digital yang dirancang untuk membantu bisnis Indonesia sukses
                  di pasar internasional melalui edukasi, teknologi, akses buyer, dan koneksi strategis.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Akademi Ekspor", "Tools AI Ekspor", "Akses Buyer Global"].map((item) => (
                    <div key={item} className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-xl">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button size="lg" className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5" asChild>
                    <Link href="/export-academy">Jelajahi Akademi <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="h-12 rounded-full bg-background/70 px-6 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5" asChild>
                    <Link href="/partners">Jadi Mitra</Link>
                  </Button>
                </div>
              </div>

              {/* Hero Visual dengan foto nyata */}
              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />
                <div className="relative overflow-hidden rounded-[2.25rem] border bg-background/80 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-4">
                  <div className="mb-3 flex items-center justify-between rounded-2xl border bg-muted/40 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#E86C6C]" />
                      <span className="h-3 w-3 rounded-full bg-[#FFA628]" />
                      <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    </div>
                    <div className="hidden rounded-full bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm sm:block">inexport.id/about-us</div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />Terverifikasi
                    </div>
                  </div>

                  {/* Foto hero nyata */}
                  <div className="relative overflow-hidden rounded-[1.75rem]">
                    <div className="relative h-[360px] w-full">
                      <Image
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&h=600&fit=crop"
                        alt="Tim INEXPORT bekerja untuk membantu ekspor Indonesia"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    </div>

                    {/* Overlay info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white/10 ring-2 ring-white/20">
                          <Image src="/logo-inexport.jpeg" alt="Logo INEXPORT" fill className="object-cover" sizes="40px" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-white font-heading">IN<span className="text-[#FFA628]">EXPORT</span></p>
                          <p className="text-xs text-white/70">Dari Nusantara untuk Dunia</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm">
                          <p className="text-xl font-bold text-white">5.000+</p>
                          <p className="mt-0.5 text-xs text-white/65">Bisnis dilayani</p>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm">
                          <p className="text-xl font-bold text-white">30+</p>
                          <p className="mt-0.5 text-xs text-white/65">Negara tujuan</p>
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

        {/* ── Stats Bar ── */}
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
                      <p className="text-2xl font-bold gradient-primary-text font-heading">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                )
              })}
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
                description="Membuka akses ekspor yang lebih mudah, terarah, dan berbasis teknologi untuk pelaku usaha Indonesia — tanpa memandang skala atau pengalaman sebelumnya."
                accent="from-[#BC1824] to-[#FFA628]"
                cta={{ label: "Mulai Ekspor", href: "/export-academy" }}
              />
              <MissionVisionCard
                icon={Eye}
                label="Visi Kami"
                title="Membantu produk Nusantara dipercaya secara global."
                description="Menjadi ekosistem digital ekspor terdepan yang membantu produk Nusantara dikenal dan dipercaya di pasar dunia, dari Sabang sampai Merauke menuju seluruh penjuru bumi."
                accent="from-[#FFA628] to-[#BC1824]"
                cta={{ label: "Lihat Layanan", href: "/export-services" }}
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
                  description="INEXPORT lahir dari keyakinan bahwa produk Indonesia memiliki potensi global, namun banyak bisnis membutuhkan akses yang lebih jelas."
                  centered={false}
                />
                <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  <p>Banyak bisnis Indonesia memiliki produk yang kuat, namun proses ekspor bisa terasa menakutkan: regulasi, dokumentasi, riset pasar, logistik, validasi buyer, dan standar internasional.</p>
                  <p>INEXPORT diciptakan untuk menyederhanakan perjalanan tersebut melalui ekosistem digital yang menggabungkan edukasi, teknologi, mentorship, dan koneksi buyer global.</p>
                  <p>Tujuan kami adalah membantu bisnis lokal bergerak dari ketidakpastian menuju kesiapan, dari pengiriman pertama hingga penjualan internasional yang berkelanjutan.</p>
                </div>
                <div className="mt-8">
                  <Button className="gradient-primary rounded-full border-0 font-semibold text-white shadow-lg shadow-[#BC1824]/20 hover:-translate-y-0.5 transition-all duration-300" asChild>
                    <Link href="/export-academy">Mulai Perjalanan Ekspor <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2 mb-4">
                  {stats.map((stat) => {
                    const Icon = stat.icon
                    return (
                      <div key={stat.label} className="group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 text-center shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#BC1824]/10 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                        <div className="relative">
                          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <p className="text-3xl font-bold gradient-primary-text font-heading">{stat.value}</p>
                          <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl">
                  <div className="grid gap-4 md:grid-cols-3">
                    {ecosystemItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link key={item.title} href={item.href} className="group rounded-2xl bg-muted/40 p-4 block transition-all duration-300 hover:bg-[#BC1824]/5 hover:-translate-y-0.5">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-[#BC1824] shadow-sm">
                            <Icon className="h-5 w-5" />
                          </div>
                          <p className="text-sm font-semibold text-foreground group-hover:text-[#BC1824] transition-colors">{item.title}</p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.description}</p>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Galeri Foto ── */}
        <section aria-label="Galeri INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Di Dalam INEXPORT"
              title="Komunitas Ekspor yang Nyata & Berkembang"
              description="Dari workshop pelatihan hingga kolaborasi mitra — inilah wajah nyata gerakan ekspor Indonesia bersama INEXPORT."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              {/* Foto utama besar */}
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
                      <Video className="h-3.5 w-3.5" />
                      Workshop Pelatihan Ekspor
                    </div>
                    <h3 className="text-2xl font-bold text-white font-heading">Belajar Ekspor Langsung dari Para Ahli</h3>
                    <p className="mt-2 text-sm text-white/75">Program pelatihan ekspor intensif bersama mentor berpengalaman di bidang perdagangan internasional.</p>
                    <Button size="sm" className="mt-4 rounded-full bg-white text-[#BC1824] font-semibold hover:bg-white/90 border-0" asChild>
                      <Link href="/export-academy">Ikut Program Ini <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* 2 foto kecil */}
              <div className="grid gap-6 lg:col-span-5">
                {/* Foto komunitas */}
                <div className="group relative overflow-hidden rounded-[2rem] border shadow-sm">
                  <div className="relative h-[192px] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop"
                      alt="Komunitas eksportir INEXPORT"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 35vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-sm mb-2">
                      <Camera className="h-3 w-3" />
                      Komunitas Eksportir
                    </div>
                    <h4 className="text-base font-semibold text-white font-heading">Jaringan Ribuan Eksportir Indonesia</h4>
                    <Link href="/export-services" className="mt-2 inline-flex items-center gap-1 text-xs text-white/75 hover:text-white transition-colors">
                      Gabung komunitas <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                {/* Foto kolaborasi */}
                <div className="group relative overflow-hidden rounded-[2rem] border shadow-sm">
                  <div className="relative h-[192px] w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop"
                      alt="Kolaborasi mitra ekspor INEXPORT"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 35vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15 backdrop-blur-sm mb-2">
                      <Handshake className="h-3 w-3" />
                      Kolaborasi Mitra
                    </div>
                    <h4 className="text-base font-semibold text-white font-heading">Kemitraan Strategis untuk Ekspor</h4>
                    <Link href="/partners" className="mt-2 inline-flex items-center gap-1 text-xs text-white/75 hover:text-white transition-colors">
                      Jadi mitra <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA bawah galeri */}
            <div className="mt-8 overflow-hidden rounded-[2rem] border bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-6 text-white shadow-xl shadow-[#BC1824]/20">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Siap membawa produk Anda ke pasar global?</h3>
                    <p className="mt-1 text-sm text-white/75">Bergabung dengan 5.000+ bisnis Indonesia yang sudah bersama INEXPORT.</p>
                  </div>
                </div>
                <div className="flex gap-3 shrink-0">
                  <Button size="sm" className="rounded-full bg-white text-[#BC1824] font-semibold hover:bg-white/90 border-0 shadow-lg" asChild>
                    <Link href="/export-academy">Mulai Sekarang</Link>
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full border-white/30 text-white hover:bg-white/10 font-semibold" asChild>
                    <Link href="/contact">Konsultasi Gratis</Link>
                  </Button>
                </div>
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
              description="Universitas, komunitas dagang, program pemerintah, dan jaringan bisnis yang bersama-sama mendukung ekosistem ekspor Indonesia."
            />
            <div className="mt-12 overflow-hidden rounded-[2rem] border bg-background/75 p-4 shadow-sm backdrop-blur-xl sm:p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {partnerLogos.map((partner, index) => (
                  <div key={`${partner.category}-${index}`} className="group relative overflow-hidden rounded-2xl border bg-muted/35 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:bg-background hover:shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mx-auto flex h-16 w-full items-center justify-center rounded-xl border bg-background/80 px-4 shadow-sm">
                        {partner.logo ? (
                          <div className="relative h-9 w-full">
                            <Image src={partner.logo} alt={partner.name} fill className="object-contain grayscale transition-all duration-300 group-hover:grayscale-0" sizes="80px" />
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-xs font-bold text-white">{partner.initials}</div>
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
                      <h3 className="text-lg font-semibold tracking-tight">Ekosistem siap-mitra untuk pertumbuhan ekspor.</h3>
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-background/65">INEXPORT terbuka untuk kolaborasi dengan institusi pendidikan, komunitas dagang, mentor, program pemerintah, dan jaringan bisnis.</p>
                    </div>
                  </div>
                  <Link href="/partners" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/90">
                    Jelajahi Kemitraan <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Nilai ── */}
        <section aria-label="Nilai-nilai INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading badge="Nilai Kami" title="Apa yang Mendorong Kami Maju" description="Nilai-nilai inti yang memandu semua yang kami lakukan di INEXPORT setiap harinya." />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <div key={value.title} className="group relative overflow-hidden rounded-[1.75rem] border bg-background/80 p-6 text-center shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl">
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
            <SectionHeading badge="Tim Kami" title="Kenali Orang-orang di Balik INEXPORT" description="Tim kepemimpinan yang berdedikasi membangun ekosistem ekspor digital terpercaya untuk bisnis Indonesia." />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {team.map((member, index) => {
                const Icon = member.icon
                return (
                  <div key={member.name} className={["group relative overflow-hidden rounded-[2rem] border bg-background/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#BC1824]/30 hover:shadow-xl", index === 1 ? "lg:translate-y-8" : "", index === 3 ? "lg:translate-y-8" : ""].join(" ")}>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#BC1824]/8 via-transparent to-[#FFA628]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative text-center">
                      {/* Foto tim nyata dari Unsplash */}
                      <div className="relative mx-auto mb-5 h-36 w-full overflow-hidden rounded-[1.5rem] border">
                        <Image
                          src={member.photo}
                          alt={`${member.name} - ${member.role}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, 20vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      </div>
                      <div className="mb-3 inline-flex rounded-full bg-[#BC1824]/10 px-3 py-1 text-xs font-semibold text-[#BC1824]">{member.shortRole}</div>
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
                Melalui edukasi, teknologi, dan kolaborasi, INEXPORT membantu bisnis bergerak dari potensi lokal menuju peluang internasional.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Button className="gradient-primary rounded-full border-0 font-semibold text-white shadow-lg shadow-[#BC1824]/20 hover:-translate-y-0.5 transition-all duration-300" asChild>
                  <Link href="/export-academy">Bergabung Sekarang <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button variant="outline" className="rounded-full font-semibold hover:-translate-y-0.5 transition-all duration-300" asChild>
                  <Link href="/contact">Hubungi Kami</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Kehadiran / Lokasi ── */}
        <section aria-label="Kehadiran INEXPORT" className="relative overflow-hidden py-16 sm:py-24 bg-background">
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
                    { text: "Mendukung UMKM dan bisnis siap ekspor", href: "/export-services" },
                    { text: "Menghubungkan dengan mentor, buyer, dan jaringan mitra global", href: "/partners" },
                    { text: "Membantu produk bergerak dari pasar lokal ke peluang internasional", href: "/export-academy" },
                  ].map((item) => (
                    <Link key={item.text} href={item.href} className="group flex items-start gap-3 rounded-2xl border bg-muted/35 p-4 transition-all duration-300 hover:border-[#BC1824]/30 hover:bg-[#BC1824]/5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <p className="text-sm leading-6 text-muted-foreground group-hover:text-foreground transition-colors">{item.text}</p>
                      <ArrowRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40 group-hover:text-[#BC1824] transition-colors" />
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
                        { label: "Tahun berdiri", value: "2022" },
                      ].map((item) => (
                        <div key={item.label} className="rounded-2xl bg-white/10 p-3 text-center ring-1 ring-white/15 backdrop-blur-sm">
                          <p className="text-xl font-bold text-white">{item.value}</p>
                          <p className="mt-0.5 text-xs text-white/65">{item.label}</p>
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
  icon: Icon, label, title, description, accent, cta,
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
          <div className="mb-3 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{label}</div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">{title}</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>
          <Link href={cta.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#BC1824] hover:gap-3 transition-all duration-300">
            {cta.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
