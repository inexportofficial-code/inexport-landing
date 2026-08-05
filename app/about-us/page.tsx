import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe2,
  Link2,
  Route,
  ShieldCheck,
  Workflow,
} from "lucide-react"

import { AboutEntranceMotion } from "@/components/about-entrance-motion"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./about-page.css"
import "./about-entrance-motion.css"

export const metadata = createPageMetadata({
  title: "Tentang INEXPORT – From Local to Global",
  description:
    "Kenali misi INEXPORT dalam membantu potensi bisnis Indonesia membangun kesiapan, kepercayaan, koneksi buyer, dan progres ekspor yang lebih terarah.",
  path: "/about-us",
  absoluteTitle: true,
})

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Tentang INEXPORT", path: "/about-us" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Tentang INEXPORT",
    url: `${SITE_URL}/about-us`,
    headline: "Membangun Jalur Ekspor yang Lebih Jelas untuk Bisnis Indonesia",
  },
]

const gaps = [
  {
    number: "01",
    icon: Compass,
    title: "Readiness gap",
    text: "Profil, dokumen, kapasitas, pricing, dan informasi produk belum selalu siap dievaluasi buyer.",
  },
  {
    number: "02",
    icon: Link2,
    title: "Connection gap",
    text: "Supplier dan buyer membutuhkan kebutuhan, kriteria, dan konteks yang jelas sebelum memulai percakapan.",
  },
  {
    number: "03",
    icon: Workflow,
    title: "Execution gap",
    text: "Progress deal memerlukan koordinasi quotation, dokumen, produksi, dan milestone—bukan sekadar perkenalan.",
  },
]

const missionPoints = [
  "Readiness yang menghasilkan tindakan",
  "Sourcing yang dimulai dari kebutuhan",
  "Kolaborasi dengan kontrol yang jelas",
  "Progress deal yang tetap terdokumentasi",
]

const principles = [
  {
    icon: Compass,
    title: "Clarity before complexity",
    text: "Kami mengubah proses yang tersebar menjadi langkah berikutnya yang lebih jelas bagi supplier dan buyer.",
  },
  {
    icon: ShieldCheck,
    title: "Trust through evidence",
    text: "Informasi bisnis, produk, akses, dan komunikasi diperlakukan sebagai bagian dari kredibilitas B2B.",
  },
  {
    icon: Globe2,
    title: "Local strength, global standard",
    text: "Kami membantu potensi Indonesia tampil dengan konteks yang dapat dipahami oleh pasar global.",
  },
]

export default function AboutUsPage() {
  return (
    <div className="about-page min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <AboutEntranceMotion />
      <Header />

      <main>
        <section className="about-hero" aria-labelledby="about-hero-title">
          <div className="about-hero__mesh about-hero__mesh--red" aria-hidden="true" />
          <div className="about-hero__mesh about-hero__mesh--orange" aria-hidden="true" />
          <div className="about-hero__pattern" aria-hidden="true" />

          <div className="about-hero__inner">
            <div className="about-hero__copy">
              <p className="about-eyebrow">Dari Nusantara untuk Dunia</p>
              <h1 id="about-hero-title">
                Membangun jalur ekspor yang lebih jelas untuk bisnis Indonesia
              </h1>
              <p className="about-hero__description">
                INEXPORT lahir untuk membantu bisnis bergerak dari potensi menuju kesiapan, dari
                koneksi menuju percakapan yang relevan, dan dari inquiry menuju progres deal yang
                dapat dikelola.
              </p>

              <div className="about-hero__actions">
                <Button className="about-primary-button" asChild>
                  <Link href="/platform">
                    Lihat Platform INEXPORT <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <a href="#why-inexport" className="about-text-link">
                  Mengapa INEXPORT <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="about-hero__signals" aria-label="Fokus INEXPORT">
                {["Readiness", "Connection", "Execution"].map((item, index) => (
                  <div key={item}>
                    <span>0{index + 1}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-hero__visual">
              <div className="about-hero__image">
                <Image
                  src="/images/export/19-logistik-ekspor-berkelanjutan.webp"
                  alt="Ekosistem logistik ekspor Indonesia yang terhubung dan berkelanjutan"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="about-hero__image-shade" aria-hidden="true" />
                <div className="about-hero__image-grid" aria-hidden="true" />

                <div className="about-hero__image-label">
                  <span />
                  From Indonesian potential to global opportunity
                </div>

                <div className="about-hero__image-caption">
                  <p>Prepare. Connect. Deal. Export.</p>
                  <strong>Potensi lokal dengan arah global yang lebih jelas.</strong>
                </div>
              </div>
              <p className="about-hero__vertical-label">INEXPORT · ABOUT</p>
            </div>
          </div>
        </section>

        <section id="why-inexport" className="about-gaps" aria-labelledby="about-gaps-title">
          <div className="about-gaps__mesh" aria-hidden="true" />
          <div className="about-section__inner about-gaps__layout">
            <div className="about-gaps__intro">
              <p className="about-eyebrow">Why INEXPORT</p>
              <h2 id="about-gaps-title">
                Produk yang baik membutuhkan jalur menuju pasar yang sama baiknya
              </h2>
              <p>
                Banyak bisnis memiliki produk yang kuat, tetapi tetap terhambat oleh informasi
                yang tersebar, kesiapan yang sulit diukur, dan komunikasi lintas pihak yang
                kehilangan konteks.
              </p>

              <div className="about-gaps__summary" aria-hidden="true">
                <Route className="h-5 w-5" />
                <span>03 titik hambatan utama</span>
              </div>
            </div>

            <div className="about-gaps__list">
              {gaps.map((gap) => {
                const Icon = gap.icon

                return (
                  <article key={gap.number} className="about-gap-row">
                    <span className="about-gap-row__number">{gap.number}</span>
                    <span className="about-gap-row__icon">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3>{gap.title}</h3>
                      <p>{gap.text}</p>
                    </div>
                    <ArrowRight className="about-gap-row__arrow h-5 w-5" />
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="about-mission" aria-labelledby="about-mission-title">
          <div className="about-mission__grid" aria-hidden="true" />
          <div className="about-mission__glow" aria-hidden="true" />

          <div className="about-section__inner">
            <div className="about-mission__heading">
              <div>
                <p className="about-eyebrow about-eyebrow--light">Our Mission</p>
                <h2 id="about-mission-title">
                  Membuat perjalanan ekspor lebih navigable, credible, dan connected
                </h2>
              </div>
              <p>
                Kami membangun satu pengalaman yang membantu pengguna memahami posisi mereka
                hari ini dan tindakan yang paling relevan berikutnya.
              </p>
            </div>

            <div className="about-mission__stage">
              <div className="about-mission__statement">
                <p>Prepare. Connect. Deal. Export.</p>
                <strong>
                  Kami ingin lebih banyak bisnis Indonesia hadir di percakapan global dengan
                  kesiapan, konteks, dan kepercayaan yang lebih kuat.
                </strong>
              </div>

              <ol className="about-mission__journey">
                {missionPoints.map((item, index) => (
                  <li key={item}>
                    <span>0{index + 1}</span>
                    <p>{item}</p>
                    <CheckCircle2 className="h-5 w-5" />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="about-principles" aria-labelledby="about-principles-title">
          <div className="about-principles__mesh" aria-hidden="true" />
          <div className="about-section__inner">
            <div className="about-section-heading">
              <div>
                <p className="about-eyebrow">How We Build</p>
                <h2 id="about-principles-title">
                  Prinsip yang menjaga INEXPORT tetap relevan
                </h2>
              </div>
              <p>
                Kami mengutamakan kejelasan fungsi, bukti yang dapat diverifikasi, dan pengalaman
                yang membantu bisnis bergerak.
              </p>
            </div>

            <div className="about-principles__list">
              {principles.map((principle, index) => {
                const Icon = principle.icon

                return (
                  <article key={principle.title} className="about-principle">
                    <div className="about-principle__topline">
                      <span>0{index + 1}</span>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <CTASection
          title="Mari bawa lebih banyak potensi Nusantara ke panggung global"
          description="Gunakan platform sebagai supplier atau buyer, atau hubungi kami untuk membangun kolaborasi yang relevan."
        />
      </main>

      <Footer />
    </div>
  )
}
