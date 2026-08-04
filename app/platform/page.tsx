import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ExternalLink,
  FileKey2,
  GraduationCap,
  Headphones,
  MessageCircleMore,
  MessagesSquare,
  SearchCheck,
  ShieldCheck,
} from "lucide-react"

import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { CorePillarCard } from "@/components/platform/core-pillar-card"
import { HowItWorks } from "@/components/platform/how-it-works"
import { PlatformPreview } from "@/components/platform/platform-preview"
import { PlatformEntranceMotion } from "@/components/platform-entrance-motion"
import { RoleJourneyTabs } from "@/components/platform/role-journey-tabs"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./platform-page.css"
import "./platform-entrance-motion.css"

export const metadata = createPageMetadata({
  title: "Platform INEXPORT | Export Readiness, Sourcing & Deal Ekspor",
  description:
    "Pelajari cara INEXPORT membantu supplier dan buyer melalui kesiapan ekspor, B2B sourcing, RFQ, rekomendasi supplier, negosiasi, dokumen, dan progres ekspor.",
  path: "/platform",
})

const faqs = [
  {
    question: "Apakah INEXPORT merupakan marketplace retail?",
    answer:
      "Bukan. Marketplace INEXPORT digunakan untuk B2B product discovery dan sourcing. Buyer menyusun kebutuhan, RFQ Basket, dan inquiry; bukan checkout retail langsung.",
  },
  {
    question: "Kapan buyer dan supplier dapat mulai berkomunikasi?",
    answer:
      "Komunikasi dimulai setelah inquiry dan akses terkait terverifikasi. Hal ini membantu menjaga konteks, kualitas, dan kontrol akses percakapan.",
  },
  {
    question: "Apa fungsi Export Readiness Score?",
    answer:
      "Score membantu supplier melihat area yang sudah lengkap dan bagian yang masih perlu diperbaiki pada profil, dokumen, produk, dan pembelajaran.",
  },
  {
    question: "Apakah INEXPORT menangani seluruh proses logistik dan customs clearance?",
    answer:
      "Tidak. INEXPORT membantu koordinasi deal dan progres ekspor. Layanan freight forwarding, customs brokerage, atau penerbitan dokumen resmi tidak diklaim sebagai fungsi platform.",
  },
  {
    question: "Bagaimana peran Academy di dalam platform?",
    answer:
      "Academy mendukung Export Readiness melalui course, webinar, assessment, resource, progress, dan konsultasi mentor yang menghasilkan tindakan praktis.",
  },
]

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Platform", path: "/platform" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Platform INEXPORT",
    url: `${SITE_URL}/platform`,
    headline: "Satu Platform untuk Kesiapan, Sourcing, dan Deal Ekspor",
    description:
      "Product introduction INEXPORT untuk supplier, buyer, mentor, dan admin operations.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
]

const supportFeatures = [
  {
    icon: GraduationCap,
    title: "Export Academy",
    text: "Course, webinar, assessment, resource, progress, dan achievement.",
  },
  {
    icon: Headphones,
    title: "Mentor 1-on-1",
    text: "Konsultasi spesifik untuk kesiapan produk, pricing, dan buyer communication.",
  },
  {
    icon: FileKey2,
    title: "Dokumen & File",
    text: "Penyimpanan file berdasarkan kategori, visibilitas, dan peran pengguna.",
  },
  {
    icon: BellRing,
    title: "Notification Center",
    text: "Pengingat approval, billing, pesan, course, dan progres transaksi.",
  },
  {
    icon: MessagesSquare,
    title: "Community Forum",
    text: "Diskusi dan networking; bukan ruang transaksi resmi atau dokumen sensitif.",
  },
  {
    icon: Headphones,
    title: "Help & Support",
    text: "Panduan, FAQ, troubleshooting, dan tiket bantuan berbasis peran.",
  },
]

const readinessItems = [
  "Profil bisnis dan PIC",
  "Verifikasi dokumen",
  "Review produk ekspor",
  "Rekomendasi Academy",
]

const securityItems = [
  "Role-based account access",
  "Supplier & buyer verification",
  "Product review and approval",
  "Controlled inquiry and chat access",
  "Private business documents",
  "Admin-assisted moderation",
]

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description: string
  light?: boolean
}) {
  return (
    <div className={`platform-section-heading${light ? " platform-section-heading--light" : ""}`}>
      <div>
        <p className="platform-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <p>{description}</p>
    </div>
  )
}

export default function PlatformPage() {
  return (
    <div className="platform-page min-h-screen">
      <PlatformEntranceMotion />
      <StructuredData data={jsonLd} />
      <Header />

      <main>
        <section className="platform-hero" aria-labelledby="platform-hero-title">
          <div className="platform-hero__ambient platform-hero__ambient--red" aria-hidden="true" />
          <div className="platform-hero__ambient platform-hero__ambient--orange" aria-hidden="true" />
          <div className="platform-hero__grid" aria-hidden="true" />

          <div className="platform-hero__inner">
            <div className="platform-hero__copy">
              <p className="platform-eyebrow">INEXPORT Digital Platform</p>
              <h1 id="platform-hero-title">
                Satu Platform untuk Kesiapan, Sourcing, dan Deal Ekspor
              </h1>
              <p className="platform-hero__description">
                Kelola perjalanan supplier dan buyer mulai dari kesiapan bisnis, product discovery,
                kebutuhan sourcing, RFQ, komunikasi, dokumen, hingga progres ekspor.
              </p>

              <div className="platform-hero__actions">
                <Button size="lg" className="platform-primary-button" asChild>
                  <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                    Buka Platform <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Link href="#role-journey" className="platform-text-link">
                  Lihat Supplier & Buyer Journey <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="platform-hero__flow" aria-label="Alur utama platform">
                {[
                  ["01", "Readiness"],
                  ["02", "Sourcing"],
                  ["03", "Deal Progress"],
                ].map(([number, label]) => (
                  <div key={number}>
                    <span>{number}</span>
                    <p>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="platform-hero__visual">
              <div className="platform-hero__image">
                <Image
                  src="/images/export/17-tracking-logistik-global.webp"
                  alt="Tim memantau progres logistik dan perdagangan global"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="platform-hero__image-overlay" aria-hidden="true" />
                <div className="platform-hero__network" aria-hidden="true">
                  <span className="platform-hero__route platform-hero__route--one" />
                  <span className="platform-hero__route platform-hero__route--two" />
                  <span className="platform-hero__route platform-hero__route--three" />
                  <span className="platform-hero__node platform-hero__node--one" />
                  <span className="platform-hero__node platform-hero__node--two" />
                  <span className="platform-hero__node platform-hero__node--three" />
                </div>

                <div className="platform-hero__visual-topline">
                  <span>Connected deal & export visibility</span>
                  <strong>INEXPORT</strong>
                </div>

                <div className="platform-hero__visual-caption">
                  <p>One connected operating system</p>
                  <strong>Prepare. Source. Deal. Export.</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="platform-section platform-section--soft">
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="Core Product"
              title="Tiga workspace yang membentuk satu perjalanan"
              description="Setiap workspace memiliki fungsi yang jelas dan terhubung ke tahap sebelum maupun sesudahnya."
            />

            <div className="platform-pillars">
              <CorePillarCard
                index="01"
                icon={ShieldCheck}
                title="Export Readiness Workspace"
                description="Membantu supplier mempersiapkan profil, dokumen, produk, dan pengetahuan sebelum mengejar peluang buyer."
                points={["Business verification", "Product review", "Readiness progress", "Academy support"]}
                href="#export-readiness"
                cta="Lihat detail readiness"
              />
              <CorePillarCard
                index="02"
                icon={SearchCheck}
                title="Sourcing & Matchmaking Workspace"
                description="Membantu buyer menemukan kandidat supplier dan menyusun kebutuhan sourcing serta RFQ secara terstruktur."
                points={["B2B product discovery", "Buyer requirement", "RFQ Basket", "Supplier recommendation"]}
                href="#sourcing-matchmaking"
                cta="Lihat sourcing flow"
              />
              <CorePillarCard
                index="03"
                icon={MessageCircleMore}
                title="Deal & Export Workspace"
                description="Menghubungkan komunikasi, quotation, dokumen, dan milestone transaksi setelah inquiry terverifikasi."
                points={["Controlled inquiry", "Pesan & Negosiasi", "Deal documents", "Export milestones"]}
                href="#deal-export-workspace"
                cta="Lihat deal lifecycle"
              />
            </div>
          </div>
        </section>

        <section id="export-readiness" className="platform-section platform-workspace platform-workspace--readiness">
          <div className="platform-section__inner">
            <div className="platform-workspace__layout">
              <div className="platform-workspace__copy">
                <p className="platform-eyebrow">Workspace 01</p>
                <h2>Export Readiness untuk tindakan berikutnya yang lebih jelas</h2>
                <p>
                  Readiness bukan sekadar skor. Profil, dokumen, produk, dan pembelajaran digunakan
                  untuk menunjukkan area yang sudah siap dan bagian yang masih perlu diperbaiki.
                </p>
              </div>

              <div className="platform-readiness-board">
                <div className="platform-readiness-board__topline">
                  <span>Supplier Readiness View</span>
                  <strong>04 focus areas</strong>
                </div>
                <div className="platform-readiness-board__list">
                  {readinessItems.map((item, index) => (
                    <div key={item} className="platform-readiness-board__row">
                      <span>0{index + 1}</span>
                      <p>{item}</p>
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sourcing-matchmaking" className="platform-section platform-section--soft platform-workspace platform-workspace--sourcing">
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="Workspace 02"
              title="B2B sourcing dengan kebutuhan dan pembandingan yang terstruktur"
              description="Buyer dapat mencari produk, membuat kebutuhan sourcing, menyusun RFQ Basket, dan mengevaluasi kandidat supplier berdasarkan informasi yang direview."
            />
            <HowItWorks />
          </div>
        </section>

        <section id="deal-export-workspace" className="platform-section platform-workspace platform-workspace--deal">
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="Workspace 03"
              title="Deal lifecycle yang terhubung dari inquiry hingga progres ekspor"
              description="Setelah akses inquiry terverifikasi, buyer dan supplier membahas quotation, volume, terms, dokumen, produksi, dan pengiriman dalam konteks deal yang sama."
            />
            <PlatformPreview />
          </div>
        </section>

        <section id="role-journey" className="platform-section platform-section--soft platform-role-section">
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="Role Journey"
              title="Perjalanan supplier, buyer, mentor, dan admin operations"
              description="Setiap peran melihat tindakan dan quality gate yang sesuai dengan tanggung jawabnya."
            />
            <RoleJourneyTabs />
          </div>
        </section>

        <section id="supporting-features" className="platform-section platform-support-section">
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="Supporting Features"
              title="Dukungan di sekitar perjalanan utama"
              description="Fitur berikut memperkuat kesiapan dan koordinasi tanpa diposisikan sebagai produk yang berdiri sendiri."
            />

            <div className="platform-support-grid">
              {supportFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <article key={feature.title} className="platform-support-card">
                    <div className="platform-support-card__head">
                      <span className="platform-support-card__icon">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>0{index + 1}</span>
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="platform-security-section">
          <div className="platform-security-section__grid" aria-hidden="true" />
          <div className="platform-security-section__ambient" aria-hidden="true" />
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="Security & Verification"
              title="Kontrol konkret untuk kolaborasi B2B yang lebih aman"
              description="Verifikasi, review, dan pembatasan akses digunakan pada titik-titik penting platform."
              light
            />

            <div className="platform-security-grid">
              {securityItems.map((item, index) => (
                <div key={item} className="platform-security-item">
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                  <ShieldCheck className="h-5 w-5" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="platform-section platform-faq-section">
          <div className="platform-section__inner">
            <SectionHeading
              eyebrow="FAQ Platform"
              title="Pertanyaan umum tentang cara kerja INEXPORT"
              description="Jawaban ringkas untuk membedakan fungsi platform, layanan tambahan, dan batasannya."
            />

            <div className="platform-faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="platform-faq-item">
                  <summary>
                    <span>0{index + 1}</span>
                    <strong>{faq.question}</strong>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  )
}