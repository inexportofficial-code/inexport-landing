import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Handshake,
  MessageCircle,
  SearchCheck,
} from "lucide-react"

import { CTASection } from "@/components/cta-section"
import { ServicesEntranceMotion } from "@/components/services-entrance-motion"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./services-page.css"
import "./services-entrance-motion.css"

export const metadata = createPageMetadata({
  title: "Layanan INEXPORT | Review Kesiapan, Dokumen & Sourcing",
  description:
    "Dapatkan dukungan tambahan melalui export readiness review, konsultasi mentor, review dokumen, curated sourcing, dan pendampingan koordinasi deal.",
  path: "/export-services",
})

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Export Services", path: "/export-services" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Layanan INEXPORT",
    url: `${SITE_URL}/export-services`,
    headline: "Pendampingan Tambahan untuk Kebutuhan Ekspor yang Lebih Spesifik",
  },
]

const selfServiceItems = [
  "Export Readiness",
  "B2B product discovery",
  "Kebutuhan sourcing & RFQ Basket",
  "Pesan, dokumen, dan progres deal",
]

const services = [
  {
    icon: ClipboardCheck,
    title: "Export Readiness Review",
    text: "Review profil bisnis, produk, kapasitas, pricing, dan kebutuhan perbaikan sebelum mencari buyer.",
  },
  {
    icon: MessageCircle,
    title: "Mentor Consultation",
    text: "Konsultasi 1-on-1 untuk membahas produk, market entry, buyer communication, dan kesiapan operasional.",
  },
  {
    icon: FileSearch,
    title: "Document Review",
    text: "Review commercial invoice, packing list, product specification, dan dokumen pendukung. Bukan penerbitan dokumen resmi.",
  },
  {
    icon: SearchCheck,
    title: "Curated Sourcing",
    text: "Bantuan menyusun kebutuhan buyer, mencari kandidat supplier, membuat shortlist, dan memfasilitasi introduction.",
  },
  {
    icon: Handshake,
    title: "Deal Facilitation",
    text: "Pendampingan koordinasi awal sampai kebutuhan quotation, dokumen, dan progres transaksi lebih jelas.",
  },
]

const scopeItems = [
  {
    number: "01",
    title: "Scope disepakati",
    text: "Tujuan, output, PIC, dan batas tanggung jawab ditetapkan sebelum pendampingan dimulai.",
  },
  {
    number: "02",
    title: "Keputusan tetap pada bisnis",
    text: "Rekomendasi membantu pengambilan keputusan tanpa menjanjikan buyer, closing, atau hasil tertentu.",
  },
  {
    number: "03",
    title: "Spesialis bila dibutuhkan",
    text: "Kebutuhan legal, customs, dan logistik diarahkan ke pihak yang memiliki kompetensi dan izin yang sesuai.",
  },
]

export default function ServicesPage() {
  return (
    <div className="services-page min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <ServicesEntranceMotion />
      <Header />

      <main>
        <section className="services-hero" aria-labelledby="services-hero-title">
          <div className="services-hero__mesh services-hero__mesh--red" aria-hidden="true" />
          <div className="services-hero__mesh services-hero__mesh--orange" aria-hidden="true" />
          <div className="services-hero__pattern" aria-hidden="true" />

          <div className="services-hero__inner">
            <div className="services-hero__copy">
              <p className="services-eyebrow">Additional Human Support</p>
              <h1 id="services-hero-title">
                Pendampingan Tambahan untuk Kebutuhan Ekspor yang Lebih Spesifik
              </h1>
              <p className="services-hero__description">
                Selain menggunakan platform, bisnis dapat memperoleh dukungan tambahan untuk menilai
                kesiapan, menyusun kebutuhan sourcing, mereview dokumen, atau mendampingi koordinasi
                deal.
              </p>

              <div className="services-hero__actions">
                <Button className="services-primary-button" asChild>
                  <Link href="/contact">
                    Hubungi tim INEXPORT <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Link href="/platform" className="services-text-link">
                  Pelajari platform <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="services-hero__signals" aria-label="Fokus layanan INEXPORT">
                {[
                  "Readiness review",
                  "Curated sourcing",
                  "Deal coordination",
                ].map((item, index) => (
                  <div key={item}>
                    <span>0{index + 1}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="services-hero__visual">
              <div className="services-hero__image">
                <Image
                  src="/images/export/07-dokumen-perdagangan.webp"
                  alt="Review dokumen perdagangan ekspor bersama tim profesional"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="services-hero__image-shade" aria-hidden="true" />
                <div className="services-hero__image-grid" aria-hidden="true" />
                <div className="services-hero__image-label">
                  <span />
                  Human expertise when context matters
                </div>
                <div className="services-hero__image-caption">
                  <span>Review · Discuss · Coordinate</span>
                  <strong>Additional support, with a clearly agreed scope.</strong>
                </div>
              </div>
              <p className="services-hero__vertical-label">INEXPORT HUMAN SUPPORT</p>
            </div>
          </div>
        </section>

        <section className="services-compare" aria-labelledby="compare-title">
          <div className="services-section__inner">
            <div className="services-section-heading">
              <div>
                <p className="services-eyebrow">Clear Separation</p>
                <h2 id="compare-title">
                  Self-service platform dan layanan manusia memiliki fungsi berbeda
                </h2>
              </div>
              <p>
                Fitur digital digunakan langsung di platform. Layanan berikut dikerjakan melalui
                konsultasi atau pendampingan dengan scope yang disepakati.
              </p>
            </div>

            <div className="services-compare__stage">
              <div className="services-compare__platform">
                <div className="services-compare__label">
                  <span>01</span>
                  Self-service di Platform
                </div>
                <ul>
                  {selfServiceItems.map((item) => (
                    <li key={item}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/platform" className="services-inline-link">
                  Pelajari platform <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="services-compare__connector" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="services-compare__human">
                <div className="services-compare__label">
                  <span>02</span>
                  Pendampingan Tim / Mentor
                </div>
                <p>
                  Digunakan ketika bisnis membutuhkan review, diskusi, shortlist supplier, atau
                  koordinasi yang lebih spesifik daripada alur self-service.
                </p>
                <Button className="services-human-button" asChild>
                  <Link href="/contact">
                    Form konsultasi <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="services-offerings" aria-labelledby="services-title">
          <div className="services-offerings__mesh" aria-hidden="true" />
          <div className="services-section__inner">
            <div className="services-section-heading services-section-heading--compact">
              <div>
                <p className="services-eyebrow">Services</p>
                <h2 id="services-title">Layanan yang dapat dibahas sesuai kebutuhan</h2>
              </div>
              <p>
                Ruang lingkup akhir mengikuti kebutuhan dan ketersediaan tim, bukan janji otomatis
                dari platform.
              </p>
            </div>

            <div className="services-offerings__list">
              {services.map((item, index) => {
                const Icon = item.icon

                return (
                  <article key={item.title} className="services-offerings__row">
                    <span className="services-offerings__number">0{index + 1}</span>
                    <div className="services-offerings__title">
                      <span className="services-offerings__icon">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3>{item.title}</h3>
                    </div>
                    <p>{item.text}</p>
                    <ArrowUpRight className="services-offerings__arrow h-5 w-5" />
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="services-scope" aria-labelledby="scope-title">
          <div className="services-scope__grid" aria-hidden="true" />
          <div className="services-scope__glow" aria-hidden="true" />

          <div className="services-section__inner">
            <div className="services-section-heading services-section-heading--light">
              <div>
                <p className="services-eyebrow">Clear Scope</p>
                <h2 id="scope-title">Ruang lingkup yang transparan sejak awal</h2>
              </div>
              <p>
                INEXPORT berfokus pada readiness, sourcing, dan koordinasi deal. Freight forwarding,
                customs clearance, serta penerbitan dokumen resmi ditangani oleh penyedia berizin
                sesuai kebutuhan.
              </p>
            </div>

            <div className="services-scope__principles">
              {scopeItems.map((item) => (
                <article key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTASection
          title="Butuh pendampingan di luar fitur self-service?"
          description="Jelaskan kebutuhan bisnis, produk, sourcing, atau dokumen melalui form konsultasi agar tim dapat menilai scope yang sesuai."
        />
      </main>

      <Footer />
    </div>
  )
}