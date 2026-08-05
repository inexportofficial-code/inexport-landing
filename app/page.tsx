import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Handshake,
  SearchCheck,
  ShieldCheck,
  Users,
} from "lucide-react"

import { ArticleCard } from "@/components/articles/article-card"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { InstagramFeed } from "@/components/instagram-feed"
import { HowItWorks } from "@/components/platform/how-it-works"
import { PlatformPreview } from "@/components/platform/platform-preview"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { getPublishedArticles } from "@/lib/articles"
import { getInstagramMedia } from "@/lib/instagram"
import { createPageMetadata, SITE_URL } from "@/lib/seo"
import { SOCIAL_SAME_AS } from "@/lib/social-links"

export const metadata = createPageMetadata({
  title: "INEXPORT – Platform Ekspor Indonesia | From Local to Global",
  description:
    "INEXPORT membantu supplier siap ekspor, menemukan buyer, mengelola RFQ, negosiasi, dan progres deal dalam satu platform.",
  path: "/",
  absoluteTitle: true,
})

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "INEXPORT",
    url: SITE_URL,
    logo: `${SITE_URL}/inexportlogo.png`,
    description: "Platform ekspor Indonesia untuk kesiapan bisnis, pencarian buyer, B2B sourcing, RFQ, negosiasi, dokumen, dan pemantauan progres ekspor.",
    slogan: "Dari Nusantara untuk Dunia",
    sameAs: SOCIAL_SAME_AS,
    knowsAbout: [
      "kesiapan ekspor",
      "platform ekspor untuk UMKM",
      "pencarian buyer luar negeri",
      "B2B sourcing Indonesia",
      "RFQ ekspor",
      "negosiasi ekspor",
      "progres ekspor",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "INEXPORT",
    alternateName: "INEXPORT Indonesia",
    url: SITE_URL,
  },
]

const solutions = [
  {
    icon: ShieldCheck,
    image: "/images/export/02-umkm-persiapan-ekspor.webp",
    eyebrow: "For Indonesian suppliers",
    title: "Build credible export readiness",
    description: "Persiapan ekspor untuk supplier dan UMKM Indonesia dimulai dari profil bisnis, dokumen ekspor, informasi produk, kapasitas, dan pengetahuan dasar sebelum membuka percakapan dengan buyer.",
    href: "/platform#export-readiness",
    imageAlt: "Tim UMKM Indonesia menyiapkan produk dan dokumen untuk kesiapan ekspor",
    cta: "Cek kesiapan ekspor",
  },
  {
    icon: SearchCheck,
    image: "/images/export/08-meeting-buyer-global.webp",
    eyebrow: "For global buyers",
    title: "Source with clearer context",
    description: "Buyer, importir, dan distributor dapat menjalankan B2B sourcing produk Indonesia, mencari supplier yang relevan, menyusun kebutuhan, membuat RFQ, dan membandingkan kandidat secara lebih terstruktur.",
    href: "/platform#sourcing-matchmaking",
    imageAlt: "Buyer global meninjau produk supplier Indonesia melalui pertemuan daring",
    cta: "Jelajahi sourcing buyer",
  },
  {
    icon: Handshake,
    image: "/images/export/18-kesepakatan-buyer-supplier.webp",
    eyebrow: "For both sides",
    title: "Move every deal forward",
    description: "Kelola inquiry, RFQ, quotation, negosiasi ekspor, dokumen, produksi, dan progres ekspor dalam konteks transaksi yang sama.",
    href: "/platform#deal-export-workspace",
    imageAlt: "Supplier Indonesia dan buyer global menyepakati kerja sama ekspor",
    cta: "Kelola progres ekspor",
  },
]

const exportSectors = [
  { name: "Coffee", image: "/images/export/10-kopi-indonesia-ekspor.webp", position: "center 42%" },
  { name: "Spices", image: "/images/export/11-rempah-indonesia-ekspor.webp", position: "center 48%" },
  { name: "Crafts", image: "/images/export/12-kerajinan-indonesia-ekspor.webp", position: "center 48%" },
  { name: "Textile & Fashion", image: "/images/export/13-tekstil-fashion-ekspor.webp", position: "center 50%" },
  { name: "Tropical Produce", image: "/images/export/14-buah-tropis-ekspor.webp", position: "center 52%" },
  { name: "Seafood", image: "/images/export/15-seafood-cold-chain.webp", position: "center 48%" },
]

const partnerLogos = [
  { name: "OK OCE", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", logo: "/logo_tartaruga.png" },
  { name: "Universitas Trisakti", logo: "/logo_usakti.png" },
]

export default async function HomePage() {
  const [latestArticles, instagramPosts] = await Promise.all([
    getPublishedArticles(3),
    getInstagramMedia(6),
  ])

  return (
    <div className="home-page min-h-screen overflow-x-clip bg-[#f7f8fb] dark:bg-background">
      <StructuredData data={jsonLd} />
      <Header />
      <main>
        <section className="home-hero" aria-labelledby="home-hero-title">
          <div className="home-hero__blur home-hero__blur--red" aria-hidden="true" />
          <div className="home-hero__blur home-hero__blur--orange" aria-hidden="true" />
          <div className="home-hero__pattern" aria-hidden="true" />

          <div className="home-hero__inner">
            <div className="home-hero__copy">
              <div className="home-hero__eyebrow">
                <span aria-hidden="true" />
                <Globe2 className="h-4 w-4" />
                Indonesia&apos;s Export Enablement Platform
              </div>

              <h1 id="home-hero-title">
                Ubah potensi lokal menjadi <strong>peluang ekspor global</strong>—dalam satu perjalanan.
              </h1>

              <p className="home-hero__description">
                Sebagai platform ekspor Indonesia, INEXPORT membantu mengubah potensi lokal menjadi peluang ekspor global melalui kesiapan supplier, pencarian buyer yang relevan, RFQ, negosiasi, dan progres deal dalam satu perjalanan yang terhubung.
              </p>

              <div className="home-hero__actions">
                <Button size="lg" className="home-hero__primary-action" asChild>
                  <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                    Mulai di INEXPORT <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Link href="/platform" className="home-hero__secondary-action">
                  Jelajahi Platform <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="home-hero__journey" aria-label="Fokus utama platform">
                {[
                  ["01", "Supplier Readiness"],
                  ["02", "Buyer Sourcing"],
                  ["03", "Deal Progress"],
                ].map(([number, label]) => (
                  <div key={number} className="home-hero__journey-item">
                    <span>{number}</span>
                    <p>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="home-hero__media">
              <div className="home-hero__image">
                <Image
                  src="/images/export/01-hero-pelabuhan-global.webp"
                  alt="Pelabuhan dan kapal ekspor yang menghubungkan produk Indonesia ke pasar global"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="home-hero__image-shade" aria-hidden="true" />

                <div className="home-hero__image-label home-hero__image-label--top">
                  <span aria-hidden="true" />
                  From Local to Global
                </div>

                <div className="home-hero__network" aria-hidden="true">
                  <span className="home-hero__route home-hero__route--one" />
                  <span className="home-hero__route home-hero__route--two" />
                  <span className="home-hero__route home-hero__route--three" />
                  <span className="home-hero__node home-hero__node--one" />
                  <span className="home-hero__node home-hero__node--two" />
                  <span className="home-hero__node home-hero__node--three" />
                  <span className="home-hero__node home-hero__node--four" />
                </div>

                <div className="home-hero__image-caption">
                  <p>One connected export journey</p>
                  <strong>Prepare. Connect. Deal. Export.</strong>
                </div>
              </div>

              <div className="home-hero__side-note" aria-hidden="true">
                <span>INEXPORT</span>
                <span>From Local to Global</span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200/80 bg-white dark:border-border dark:bg-card">
          <div className="mx-auto grid max-w-[1280px] sm:grid-cols-2 lg:grid-cols-4">
            <span className="flex min-h-20 items-center px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-[#BC1824] dark:text-[#ff646d] sm:px-6 sm:text-[11px] lg:border-r lg:border-slate-200/80 dark:lg:border-border">
              Built for serious B2B export collaboration
            </span>
            <span className="flex min-h-16 items-center border-t border-slate-200/80 px-5 py-4 text-sm font-bold text-slate-700 dark:border-border dark:text-foreground/75 sm:min-h-20 sm:border-l sm:border-t-0 sm:px-6 lg:border-l-0 lg:border-r">
              Indonesian Suppliers
            </span>
            <span className="flex min-h-16 items-center border-t border-slate-200/80 px-5 py-4 text-sm font-bold text-slate-700 dark:border-border dark:text-foreground/75 sm:min-h-20 sm:border-l sm:px-6 lg:border-l-0 lg:border-r lg:border-t-0">
              Global Buyers
            </span>
            <span className="flex min-h-16 items-center border-t border-slate-200/80 px-5 py-4 text-sm font-bold text-slate-700 dark:border-border dark:text-foreground/75 sm:min-h-20 sm:border-l sm:px-6 lg:border-l-0 lg:border-t-0">
              Mentors & Export Enablers
            </span>
          </div>
        </section>

        <section className="border-b border-[#dedbd7] bg-white py-20 dark:border-white/10 dark:bg-[#101010] sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#BC1823]">
                  <span className="h-px w-10 bg-[#BC1823]" />
                  One Platform. Three Critical Moves.
                </div>
                <h2 className="mt-6 max-w-[18ch] text-balance text-[2.65rem] font-bold leading-[1.02] tracking-[-0.055em] text-[#313131] dark:text-white sm:text-5xl lg:text-[3.7rem]">
                  Fokus pada hal yang benar-benar menggerakkan ekspor
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pb-1">
                <p className="max-w-xl text-base font-medium leading-8 text-[#756f6a] dark:text-white/60 sm:text-[1.05rem] sm:leading-9">
                  Setiap solusi memiliki peran yang jelas—tanpa membuat pengguna berpindah-pindah antara informasi, komunikasi, dan progres transaksi.
                </p>
              </div>
            </div>

            <div className="mt-14 border-y border-[#d9d6d2] dark:border-white/12 lg:grid lg:grid-cols-3">
              {solutions.map((solution, index) => {
                const Icon = solution.icon

                return (
                  <Link
                    key={solution.title}
                    href={solution.href}
                    className="group relative flex min-h-full flex-col border-b border-[#d9d6d2] bg-white transition-colors last:border-b-0 hover:bg-[#faf9f7] dark:border-white/12 dark:bg-[#101010] dark:hover:bg-white/[0.03] lg:border-b-0 lg:border-r lg:last:border-r-0"
                  >
                    <span className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-[#BC1823] transition-transform duration-300 group-hover:scale-x-100" />

                    <div className="relative aspect-[1.58/1] overflow-hidden border-b border-[#d9d6d2] dark:border-white/12">
                      <Image
                        src={solution.image}
                        alt={solution.imageAlt}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                      <div className="flex items-start justify-between gap-5 border-b border-[#e3e0dc] pb-5 dark:border-white/10">
                        <div>
                          <p className="text-[0.68rem] font-bold uppercase tracking-[0.19em] text-[#BC1823]">
                            0{index + 1}
                          </p>
                          <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#8e8781] dark:text-white/40">
                            {solution.eyebrow}
                          </p>
                        </div>
                        <span className="flex h-11 w-11 items-center justify-center border border-[#d9d6d2] text-[#BC1823] transition-colors group-hover:border-[#BC1823] dark:border-white/12">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                      </div>

                      <p className="solution-card__title mt-7 text-[1.55rem] font-bold leading-tight tracking-[-0.035em] text-[#313131] dark:text-white sm:text-[1.68rem]">
                        {solution.title}
                      </p>
                      <p className="mt-4 text-[0.98rem] font-medium leading-8 text-[#77716c] dark:text-white/55">
                        {solution.description}
                      </p>

                      <span className="mt-auto flex items-center justify-between border-t border-[#e3e0dc] pt-5 text-[0.98rem] font-semibold text-[#BC1823] dark:border-white/10">
                        {solution.cta}
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-b border-[#dedbd7] bg-[#f5f5f3] py-20 dark:border-white/10 dark:bg-[#151515] sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#BC1823]">
                  <span className="h-px w-10 bg-[#BC1823]" />
                  How INEXPORT Works
                </div>
                <h2 className="mt-6 max-w-[21ch] text-balance text-[2.65rem] font-bold leading-[1.02] tracking-[-0.055em] text-[#313131] dark:text-white sm:text-5xl lg:text-[3.7rem]">
                  Dari persiapan hingga progres ekspor—setiap langkah saling terhubung
                </h2>
              </div>
              <div className="lg:col-span-4 lg:pb-1">
                <p className="max-w-lg text-base font-medium leading-8 text-[#756f6a] dark:text-white/60 sm:text-[1.05rem] sm:leading-9">
                  Satu alur yang membantu supplier dan buyer memahami apa yang perlu dilakukan selanjutnya.
                </p>
              </div>
            </div>

            <div className="mt-14">
              <HowItWorks />
            </div>
          </div>
        </section>

        <section className="home-platform-v3" aria-labelledby="platform-title">
          <div className="home-platform-v3__mesh home-platform-v3__mesh--red" aria-hidden="true" />
          <div className="home-platform-v3__mesh home-platform-v3__mesh--orange" aria-hidden="true" />
          <div className="home-platform-v3__grid" aria-hidden="true" />

          <div className="home-platform-v3__inner">
            <div className="home-platform-v3__heading">
              <div>
                <p className="home-platform-v3__eyebrow">Inside the Platform</p>
                <h2 id="platform-title">Workspace yang memberi konteks, bukan sekadar daftar fitur</h2>
              </div>
              <p>
                Preview menggunakan sample data untuk menunjukkan bagaimana readiness, sourcing, komunikasi, dan deal progress bekerja sebagai satu sistem.
              </p>
            </div>

            <PlatformPreview />
          </div>
        </section>

        <section className="home-showcase home-sectors-v3" aria-labelledby="sectors-title">
          <div className="home-showcase__mesh home-showcase__mesh--orange" aria-hidden="true" />
          <div className="home-sectors-v3__mesh" aria-hidden="true" />
          <div className="home-sectors-v3__grid-pattern" aria-hidden="true" />

          <div className="home-showcase__inner">
            <div className="home-showcase__heading home-sectors-v3__heading">
              <div>
                <p className="home-showcase__eyebrow">Indonesia to the World</p>
                <h2 id="sectors-title">Potensi Nusantara, siap ditemukan pasar global</h2>
              </div>
              <p>
                Dari produk agro hingga manufaktur bernilai tambah, INEXPORT dibangun untuk menampilkan kapabilitas supplier melalui informasi yang lebih kredibel dan siap dievaluasi.
              </p>
            </div>

            <div className="home-sector-mosaic">
              {exportSectors.map((sector, index) => (
                <article
                  key={sector.name}
                  className={`home-sector-mosaic__card home-sector-mosaic__card--${index + 1} group`}
                >
                  <div className="home-sector-mosaic__media">
                    <Image
                      src={sector.image}
                      alt={`Potensi ekspor Indonesia sektor ${sector.name}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      style={{ objectPosition: sector.position }}
                      sizes={index === 0 ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 34vw"}
                    />
                    <div className="home-sector-mosaic__shade" aria-hidden="true" />
                    <span className="home-sector-mosaic__index">0{index + 1}</span>
                  </div>

                  <div className="home-sector-mosaic__content">
                    <div>
                      <p>{index === 0 ? "Featured potential" : "Export potential"}</p>
                      <p className="home-sector-mosaic__title">{sector.name}</p>
                    </div>
                    <span className="home-sector-mosaic__arrow" aria-hidden="true">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-showcase home-trust-v2" aria-labelledby="trust-title">
          <div className="home-showcase__mesh home-showcase__mesh--red" aria-hidden="true" />
          <div className="home-trust-v2__lines" aria-hidden="true" />
          <div className="home-showcase__inner">
            <div className="home-showcase__heading home-showcase__heading--light">
              <div>
                <p className="home-showcase__eyebrow">Trust by Design</p>
                <h2 id="trust-title">Kolaborasi B2B yang lebih terarah dan terkendali</h2>
              </div>
              <p>
                INEXPORT menempatkan verifikasi, review, dan kontrol akses pada titik penting agar pengguna memahami siapa yang terlibat dan informasi apa yang dibagikan.
              </p>
            </div>

            <div className="home-trust-v2__panel">
              <div className="home-trust-v2__media">
                <Image
                  src="/images/export/07-dokumen-perdagangan.webp"
                  alt="Pemeriksaan dokumen perdagangan ekspor"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-[1.025]"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="home-trust-v2__media-shade" />
                <div className="home-trust-v2__media-note">
                  <span>Verified context</span>
                  <strong>Clearer documents. Better decisions.</strong>
                </div>
              </div>

              <div className="home-trust-v2__content">
                <div className="home-trust-v2__icon">
                  <BadgeCheck className="h-6 w-6" />
                </div>
                <p className="home-trust-v2__kicker">Built for accountable export collaboration</p>
                <h3>Kontrol yang jelas pada setiap titik kolaborasi.</h3>
                <p className="home-trust-v2__description">
                  Kontrol diterapkan sesuai peran, status verifikasi, dan konteks aktivitas—bukan klaim keamanan yang abstrak.
                </p>

                <div className="home-trust-v2__features">
                  {["Role-based access", "User verification", "Product review", "Controlled inquiry", "Private documents", "Admin moderation"].map((item, index) => (
                    <div key={item} className="home-trust-v2__feature">
                      <span>0{index + 1}</span>
                      <p>{item}</p>
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="home-showcase home-partners-v2" aria-labelledby="partners-title">
          <div className="home-showcase__mesh home-showcase__mesh--orange" aria-hidden="true" />
          <div className="home-showcase__inner">
            <div className="home-showcase__heading">
              <div>
                <p className="home-showcase__eyebrow">Ecosystem Collaboration</p>
                <h2 id="partners-title">Bertumbuh bersama mitra yang memperkuat ekosistem ekspor</h2>
              </div>
              <p>
                Kami membuka kolaborasi dengan komunitas bisnis, institusi akademik, mentor, konsultan, dan enabler yang memiliki komitmen pada pertumbuhan ekspor Indonesia.
              </p>
            </div>

            <div className="home-partners-v2__marquee" aria-label="Mitra INEXPORT">
              <div className="home-partners-v2__track">
                {[...partnerLogos, ...partnerLogos].map((partner, index) => (
                  <div key={`${partner.name}-${index}`} className="home-partners-v2__logo">
                    <div className="relative h-16 w-full">
                      <Image
                        src={partner.logo}
                        alt={`Logo ${partner.name}`}
                        fill
                        className="object-contain"
                        sizes="220px"
                      />
                    </div>
                    <span>{partner.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="home-partners-v2__cta">
              <div>
                <span className="home-partners-v2__cta-icon"><Users className="h-5 w-5" /></span>
                <div>
                  <p>Build the ecosystem together</p>
                  <strong>Ingin membangun program atau kolaborasi bersama INEXPORT?</strong>
                </div>
              </div>
              <Button variant="outline" className="h-12 px-6 font-bold" asChild>
                <Link href="/partners">Explore partnership <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="home-showcase home-insights-v2" aria-labelledby="insights-title">
          <div className="home-showcase__mesh home-showcase__mesh--red" aria-hidden="true" />
          <div className="home-showcase__grid" aria-hidden="true" />
          <div className="home-showcase__inner">
            <div className="home-showcase__heading">
              <div>
                <p className="home-showcase__eyebrow">Insights for Global Readiness</p>
                <h2 id="insights-title">Pengetahuan yang membantu bisnis mengambil langkah berikutnya</h2>
              </div>
              <p>
                Panduan praktis, insight B2B, dan update ekosistem—ditulis untuk membantu pengguna bergerak, bukan sekadar membaca.
              </p>
            </div>

            <div className="home-insights-v2__grid">
              {latestArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="standard"
                />
              ))}
            </div>

            <div className="home-insights-v2__footer">
              <span>Insight terbaru untuk kesiapan ekspor dan sourcing B2B.</span>
              <Button variant="outline" className="h-12 px-6 font-bold" asChild>
                <Link href="/insight">Lihat semua insight <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <InstagramFeed posts={instagramPosts} />

        <div className="home-cta"><CTASection title="Ready to move from local potential to global opportunity?" description="Daftar sebagai supplier atau buyer, lengkapi profil, dan mulai gunakan workspace yang sesuai dengan kebutuhan bisnis Anda." /></div>
      </main>
      <Footer />
    </div>
  )
}
