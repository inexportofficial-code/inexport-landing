import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Video,
} from "lucide-react"

import { AcademyEntranceMotion } from "@/components/academy-entrance-motion"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./academy-page.css"
import "./academy-entrance-motion.css"

export const metadata = createPageMetadata({
  title: "INEXPORT Academy | Belajar Ekspor & Konsultasi Mentor",
  description:
    "Pelajari kesiapan ekspor melalui course, webinar, resource, assessment, dan konsultasi mentor untuk supplier, buyer, serta pelaku usaha Indonesia.",
  path: "/export-academy",
})

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Export Academy", path: "/export-academy" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "INEXPORT Academy",
    url: `${SITE_URL}/export-academy`,
    headline: "Belajar Ekspor untuk Memperkuat Kesiapan Bisnis dan Produk",
  },
]

const formats = [
  {
    icon: BookOpen,
    title: "Course",
    text: "Course gratis atau berbayar sesuai materi yang benar-benar dipublikasikan.",
  },
  {
    icon: Video,
    title: "Webinar",
    text: "Sesi belajar berbasis jadwal aktual yang tersedia di aplikasi.",
  },
  {
    icon: FileText,
    title: "Module & Resource",
    text: "Lesson, resource library, checklist, dan materi pendukung.",
  },
  {
    icon: PlayCircle,
    title: "Quiz & Essay",
    text: "Assessment pilihan ganda dan essay untuk mengukur pemahaman.",
  },
  {
    icon: Award,
    title: "Progress & Completion",
    text: "Progress, completion, badge, dan achievement berdasarkan aktivitas aktual.",
  },
  {
    icon: MessageCircle,
    title: "Mentor 1-on-1",
    text: "Konsultasi untuk kebutuhan kesiapan ekspor yang lebih spesifik.",
  },
]

const topics = [
  {
    number: "01",
    title: "Business & Product Readiness",
    text: "Memperbaiki profil bisnis, kapasitas, product information, dan kesiapan operasional.",
  },
  {
    number: "02",
    title: "MOQ, Pricing & Quotation",
    text: "Memahami MOQ, struktur pricing, penawaran, dan komunikasi komersial dasar.",
  },
  {
    number: "03",
    title: "Documents & Compliance",
    text: "Mengenali dokumen yang dibutuhkan dan batas antara review dengan penerbitan resmi.",
  },
  {
    number: "04",
    title: "Buyer Communication",
    text: "Mempersiapkan profil perusahaan, respon inquiry, dan negosiasi B2B.",
  },
]

const mentorPreparation = [
  "Tujuan konsultasi yang spesifik",
  "Informasi produk dan kapasitas",
  "Pertanyaan tentang market atau buyer",
  "Dokumen yang ingin direview",
]

export default function AcademyPage() {
  return (
    <div className="academy-page min-h-screen bg-background">
      <StructuredData data={jsonLd} />
      <AcademyEntranceMotion />
      <Header />

      <main>
        <section className="academy-hero" aria-labelledby="academy-hero-title">
          <div className="academy-hero__mesh academy-hero__mesh--red" aria-hidden="true" />
          <div className="academy-hero__mesh academy-hero__mesh--orange" aria-hidden="true" />
          <div className="academy-hero__grid" aria-hidden="true" />

          <div className="academy-hero__inner">
            <div className="academy-hero__copy">
              <div className="academy-kicker">
                <span aria-hidden="true" />
                Export Readiness Support
              </div>

              <h1 id="academy-hero-title">
                Belajar Ekspor untuk Memperkuat <strong>Kesiapan Bisnis dan Produk</strong>
              </h1>

              <p className="academy-hero__description">
                INEXPORT Academy menyediakan course, webinar, resource, assessment, dan konsultasi
                mentor untuk membantu supplier memahami tindakan praktis yang dibutuhkan dalam
                perjalanan ekspor.
              </p>

              <div className="academy-hero__actions">
                <Button size="lg" className="academy-primary-action" asChild>
                  <a
                    href="https://app.inexport.id/education-mentor"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buka INEXPORT Academy <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Link href="#learning-actions" className="academy-secondary-action">
                  Lihat Contoh Topik <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="academy-hero__signals" aria-label="Format pembelajaran utama">
                {["Course", "Webinar", "Mentor 1-on-1"].map((item, index) => (
                  <div key={item} className="academy-hero__signal">
                    <span>0{index + 1}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="academy-hero__visual">
              <div className="academy-hero__image">
                <Image
                  src="/images/export/09-quality-control-produk.webp"
                  alt="Quality control produk untuk kesiapan ekspor"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="academy-hero__image-shade" aria-hidden="true" />
                <div className="academy-hero__image-grid" aria-hidden="true" />

                <div className="academy-hero__image-badge">
                  <span aria-hidden="true" />
                  Learn. Improve. Become export-ready.
                </div>

                <div className="academy-hero__image-caption">
                  <span>Export readiness learning journey</span>
                  <strong>Knowledge that turns into action.</strong>
                </div>
              </div>

              <div className="academy-hero__side-label" aria-hidden="true">
                <span>INEXPORT ACADEMY</span>
                <span>READINESS THROUGH LEARNING</span>
              </div>
            </div>
          </div>
        </section>

        <section className="academy-system" aria-labelledby="academy-system-title">
          <div className="academy-system__mesh" aria-hidden="true" />
          <div className="academy-system__inner">
            <div className="academy-section-heading">
              <div>
                <div className="academy-kicker">
                  <span aria-hidden="true" />
                  Academy inside Readiness
                </div>
                <h2 id="academy-system-title">
                  Pembelajaran yang terhubung dengan tindakan praktis
                </h2>
              </div>
              <p>
                Academy diposisikan sebagai bagian dari Export Readiness, bukan produk terpisah.
                Materi membantu pengguna memperbaiki area kesiapan yang masih lemah.
              </p>
            </div>

            <div className="academy-format-matrix">
              <div className="academy-format-matrix__intro">
                <Sparkles className="h-6 w-6" />
                <span>Learning system</span>
                <strong>Enam format dalam satu alur kesiapan.</strong>
                <p>
                  Belajar, menguji pemahaman, memantau progres, lalu meminta bantuan mentor ketika
                  dibutuhkan.
                </p>
              </div>

              <div className="academy-format-matrix__list">
                {formats.map((item, index) => {
                  const Icon = item.icon

                  return (
                    <article key={item.title} className="academy-format-row">
                      <span className="academy-format-row__number">0{index + 1}</span>
                      <span className="academy-format-row__icon">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                      </div>
                      <ArrowRight className="academy-format-row__arrow h-4 w-4" />
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id="learning-actions"
          className="academy-topics"
          aria-labelledby="academy-topics-title"
        >
          <div className="academy-topics__grid-pattern" aria-hidden="true" />
          <div className="academy-topics__inner">
            <div className="academy-section-heading academy-section-heading--compact">
              <div>
                <div className="academy-kicker">
                  <span aria-hidden="true" />
                  Contoh Topik Pembelajaran
                </div>
                <h2 id="academy-topics-title">Dari pengetahuan menjadi perbaikan bisnis</h2>
              </div>
              <p>
                Topik berikut adalah contoh area pembelajaran, bukan klaim jumlah course atau jadwal
                yang belum tersedia.
              </p>
            </div>

            <div className="academy-topic-layout">
              <article className="academy-topic-feature">
                <div className="academy-topic-feature__gradient" aria-hidden="true" />
                <div className="academy-topic-feature__icon">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span>{topics[0].number} / Featured learning area</span>
                <h3>{topics[0].title}</h3>
                <p>{topics[0].text}</p>
                <div className="academy-topic-feature__rule" aria-hidden="true" />
              </article>

              <div className="academy-topic-list">
                {topics.slice(1).map((topic) => (
                  <article key={topic.number} className="academy-topic-row">
                    <span>{topic.number}</span>
                    <div>
                      <h3>{topic.title}</h3>
                      <p>{topic.text}</p>
                    </div>
                    <GraduationCap className="h-5 w-5" />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="mentor" className="academy-mentor" aria-labelledby="academy-mentor-title">
          <div className="academy-mentor__grid" aria-hidden="true" />
          <div className="academy-mentor__glow" aria-hidden="true" />

          <div className="academy-mentor__inner">
            <div className="academy-mentor__copy">
              <div className="academy-kicker academy-kicker--light">
                <span aria-hidden="true" />
                Mentor 1-on-1
              </div>
              <h2 id="academy-mentor-title">Konsultasi untuk kebutuhan yang lebih spesifik</h2>
              <p>
                Mentor dapat membantu pengguna membahas produk, market entry, buyer communication,
                pricing, dokumen, atau kesiapan operasional berdasarkan konteks bisnis.
              </p>

              <div className="academy-mentor__statement">
                <MessageCircle className="h-6 w-6" />
                <span>Siapkan konteks sebelum konsultasi</span>
              </div>
            </div>

            <ol className="academy-mentor__steps">
              {mentorPreparation.map((item, index) => (
                <li key={item}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                  {index === mentorPreparation.length - 1 ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span className="academy-mentor__dot" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CTASection
          title="Tingkatkan kesiapan ekspor melalui pembelajaran yang terarah"
          description="Buka Academy di aplikasi untuk melihat course, webinar, assessment, resource, dan mentor yang benar-benar tersedia."
        />
      </main>

      <Footer />
    </div>
  )
}