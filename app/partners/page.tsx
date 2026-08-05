import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Handshake,
  Network,
  UsersRound,
} from "lucide-react"

import { Footer } from "@/components/footer"
import { PartnersEntranceMotion } from "@/components/partners-entrance-motion"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./partners-page.css"
import "./partners-entrance-motion.css"

export const metadata: Metadata = createPageMetadata({
  title: "Mitra & Kolaborasi Ekosistem Ekspor",
  description:
    "Kenali jaringan mitra INEXPORT dan peluang kolaborasi bersama komunitas bisnis, institusi pendidikan, mentor, praktisi, dan pendukung ekspor.",
  path: "/partners",
})

const partnerTypes = [
  {
    icon: UsersRound,
    title: "Komunitas bisnis",
    description:
      "Menghubungkan pelaku usaha dengan pembelajaran, aktivitas kesiapan, dan peluang kolaborasi.",
  },
  {
    icon: GraduationCap,
    title: "Institusi pendidikan",
    description:
      "Mengembangkan program belajar, pendampingan, dan talenta yang relevan dengan perdagangan B2B.",
  },
  {
    icon: Network,
    title: "Mentor & praktisi",
    description:
      "Membantu pengguna menerjemahkan kebutuhan belajar menjadi perbaikan yang dapat dikerjakan.",
  },
  {
    icon: Building2,
    title: "Pendukung operasional",
    description:
      "Mendukung pelaksanaan program dan kebutuhan bisnis sesuai ruang lingkup kerja sama yang disepakati.",
  },
]

const partners = [
  { name: "OK OCE", role: "Komunitas bisnis", logo: "/logo_okoce.jpeg" },
  { name: "Rajutarle", role: "Komunitas bisnis", logo: "/logo_rajut.jpg" },
  { name: "Tartaruga", role: "Pendukung operasional", logo: "/logo_tartaruga.png" },
  { name: "Universitas Trisakti", role: "Institusi pendidikan", logo: "/logo_usakti.png" },
]

const collaborationSteps = [
  {
    number: "01",
    title: "Pahami tujuan",
    description: "Selaraskan audiens, hasil yang dibutuhkan, dan peran setiap pihak.",
  },
  {
    number: "02",
    title: "Susun ruang lingkup",
    description: "Tentukan program, PIC, timeline, dan batas tanggung jawab secara tertulis.",
  },
  {
    number: "03",
    title: "Jalankan & evaluasi",
    description: "Aktifkan program, dokumentasikan progres, dan evaluasi berdasarkan hasil.",
  },
]

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Partners", path: "/partners" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Partners INEXPORT",
    url: `${SITE_URL}/partners`,
    description:
      "Kolaborasi bersama komunitas, institusi pendidikan, mentor, dan pendukung operasional untuk memperkuat kesiapan ekspor.",
  },
]

export default function PartnersPage() {
  return (
    <div className="partners-page min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <PartnersEntranceMotion />
      <Header />

      <main>
        <section className="partners-hero" aria-labelledby="partners-hero-title">
          <div className="partners-hero__mesh partners-hero__mesh--red" aria-hidden="true" />
          <div className="partners-hero__mesh partners-hero__mesh--orange" aria-hidden="true" />
          <div className="partners-hero__pattern" aria-hidden="true" />

          <div className="partners-hero__inner">
            <div className="partners-hero__copy">
              <p className="partners-eyebrow">Partnership</p>
              <h1 id="partners-hero-title">
                Kolaborasi yang memperkuat kesiapan dan akses bisnis.
              </h1>
              <p className="partners-hero__description">
                INEXPORT membuka kerja sama berbasis peran yang jelas—untuk pembelajaran,
                pendampingan, komunitas, program, dan dukungan operasional.
              </p>

              <div className="partners-hero__actions">
                <Button className="partners-primary-button" asChild>
                  <Link href="/contact">
                    Diskusikan kolaborasi <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <a href="#collaboration-model" className="partners-text-link">
                  Lihat model kerja sama <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="partners-hero__signals" aria-label="Fokus kolaborasi INEXPORT">
                {[
                  "Pembelajaran",
                  "Pendampingan",
                  "Program & operasi",
                ].map((item, index) => (
                  <div key={item}>
                    <span>0{index + 1}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="partners-hero__visual">
              <div className="partners-hero__image">
                <Image
                  src="/images/export/20-showroom-produk-indonesia.webp"
                  alt="Kolaborasi buyer dan pelaku usaha di showroom produk Indonesia"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="partners-hero__image-shade" aria-hidden="true" />
                <div className="partners-hero__image-grid" aria-hidden="true" />

                <div className="partners-hero__image-label">
                  <span />
                  Build impact through collaboration
                </div>

                <div className="partners-hero__image-caption">
                  <span>Shared purpose · Clear role · Measurable impact</span>
                  <strong>Kolaborasi yang terarah sejak awal.</strong>
                </div>
              </div>
              <p className="partners-hero__vertical-label">INEXPORT PARTNERSHIP</p>
            </div>
          </div>
        </section>

        <section
          id="collaboration-model"
          className="partners-model"
          aria-labelledby="partners-model-title"
        >
          <div className="partners-model__mesh" aria-hidden="true" />
          <div className="partners-section__inner partners-model__layout">
            <div className="partners-model__intro">
              <p className="partners-eyebrow">Model kolaborasi</p>
              <h2 id="partners-model-title">Pilih peran yang paling relevan</h2>
              <p>
                Ruang lingkup ditetapkan bersama berdasarkan kebutuhan program dan kapasitas
                masing-masing pihak.
              </p>

              <div className="partners-model__summary" aria-hidden="true">
                <span>04</span>
                <p>peran yang saling melengkapi</p>
              </div>
            </div>

            <div className="partners-model__list">
              {partnerTypes.map((item, index) => {
                const Icon = item.icon

                return (
                  <article key={item.title} className="partners-model__row">
                    <span className="partners-model__number">0{index + 1}</span>
                    <span className="partners-model__icon">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <ArrowUpRight className="partners-model__arrow h-5 w-5" />
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="partners-ecosystem" aria-labelledby="partners-ecosystem-title">
          <div className="partners-ecosystem__grid" aria-hidden="true" />
          <div className="partners-ecosystem__glow" aria-hidden="true" />

          <div className="partners-section__inner">
            <div className="partners-section-heading partners-section-heading--light">
              <div>
                <p className="partners-eyebrow">Jaringan mitra</p>
                <h2 id="partners-ecosystem-title">
                  Mitra yang bergerak bersama memperluas peluang ekspor
                </h2>
              </div>
              <p>
                INEXPORT berkolaborasi dengan komunitas bisnis, institusi pendidikan, dan
                pendukung operasional untuk memperkuat kesiapan, koneksi, dan dampak yang dapat
                berkembang bersama.
              </p>
            </div>

            <div className="partners-ecosystem__directory">
              {partners.map((partner, index) => (
                <article
                  key={partner.name}
                  className={`partners-ecosystem__partner partners-ecosystem__partner--${index + 1}`}
                >
                  <span className="partners-ecosystem__index">0{index + 1}</span>

                  <div className="partners-ecosystem__logo-stage">
                    <div className="partners-ecosystem__logo">
                      <Image
                        src={partner.logo}
                        alt={`Logo ${partner.name}`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 80vw, 420px"
                      />
                    </div>
                  </div>

                  <div className="partners-ecosystem__meta">
                    <p>{partner.role}</p>
                    <h3>{partner.name}</h3>
                    <span>Kolaborasi dalam ekosistem INEXPORT</span>
                  </div>

                  <span className="partners-ecosystem__marker" aria-hidden="true">
                    <span />
                  </span>
                  <span className="partners-ecosystem__accent" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="partners-process" aria-labelledby="partners-process-title">
          <div className="partners-process__mesh" aria-hidden="true" />
          <div className="partners-section__inner">
            <div className="partners-section-heading">
              <div>
                <p className="partners-eyebrow">Mulai kerja sama</p>
                <h2 id="partners-process-title">
                  Dari tujuan bersama menuju ruang lingkup yang terukur
                </h2>
              </div>
              <p>
                Kolaborasi dimulai dari tujuan yang sama, dilanjutkan dengan ruang lingkup yang
                jelas, lalu dievaluasi berdasarkan hasil yang disepakati.
              </p>
            </div>

            <ol className="partners-process__timeline">
              {collaborationSteps.map((step, index) => (
                <li key={step.number}>
                  <div className="partners-process__node">
                    <span>{step.number}</span>
                    {index === collaborationSteps.length - 1 ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span className="partners-process__dot" />
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>

            <div className="partners-process__cta">
              <div>
                <span className="partners-process__cta-icon">
                  <Handshake className="h-5 w-5" />
                </span>
                <div>
                  <p>Partnership inquiry</p>
                  <strong>Mulai diskusi dengan ruang lingkup yang jelas.</strong>
                </div>
              </div>
              <Button className="partners-secondary-button" asChild>
                <Link href="/contact">
                  Hubungi tim partnership <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
