import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  LifeBuoy,
  MessagesSquare,
  Route,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react"

import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ResourcesEntranceMotion } from "@/components/resources-entrance-motion"
import { StructuredData } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { formatArticleDate, getPublishedArticles } from "@/lib/articles"
import { breadcrumbJsonLd, createPageMetadata, SITE_URL } from "@/lib/seo"

import "./resources-page.css"
import "./resources-entrance-motion.css"

export const metadata: Metadata = createPageMetadata({
  title: "Resources Ekspor | Panduan, Academy, Insight, dan Bantuan INEXPORT",
  description:
    "Temukan panduan ekspor, materi Academy, insight sourcing B2B, FAQ, dan bantuan penggunaan platform INEXPORT dalam satu halaman.",
  path: "/resources",
})

const resourcePaths = [
  {
    number: "01",
    icon: GraduationCap,
    label: "Baru mulai belajar ekspor",
    title: "Mulai dari Export Academy",
    description:
      "Pelajari kesiapan bisnis, produk, dokumen, harga, pencarian buyer, dan proses ekspor melalui course, webinar, serta mentor.",
    href: "/export-academy",
    action: "Jelajahi Export Academy",
  },
  {
    number: "02",
    icon: BookOpenCheck,
    label: "Butuh panduan yang bisa langsung dibaca",
    title: "Buka Insight & Berita",
    description:
      "Temukan artikel praktis seputar kesiapan ekspor, RFQ, quotation, sourcing B2B, komunikasi buyer, dan pembaruan ekosistem.",
    href: "/insight",
    action: "Baca insight terbaru",
  },
  {
    number: "03",
    icon: Workflow,
    label: "Siap menjalankan proses di platform",
    title: "Masuk ke workspace INEXPORT",
    description:
      "Lengkapi profil, kelola produk atau kebutuhan buyer, lanjutkan inquiry, komunikasi, dan progres deal dari satu workspace.",
    href: "https://app.inexport.id",
    action: "Buka platform",
    external: true,
  },
  {
    number: "04",
    icon: LifeBuoy,
    label: "Masih bingung atau mengalami kendala",
    title: "Gunakan pusat bantuan dan konsultasi",
    description:
      "Sampaikan pertanyaan akun, penggunaan fitur, kebutuhan partnership, atau kebutuhan konsultasi agar diarahkan ke tim yang tepat.",
    href: "/contact",
    action: "Pilih jalur bantuan",
  },
]

const actionMap = [
  {
    number: "01",
    title: "Pahami posisi Anda",
    description: "Mulai dari tujuan, kesiapan bisnis, produk, dan peran Anda sebagai supplier atau buyer.",
    icon: SearchCheck,
  },
  {
    number: "02",
    title: "Pelajari yang relevan",
    description: "Pilih materi yang menjawab hambatan saat ini, bukan mempelajari semuanya sekaligus.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Terapkan di workspace",
    description: "Gunakan hasil belajar untuk memperbaiki profil, produk, requirement, RFQ, atau dokumen.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "Minta bantuan bila perlu",
    description: "Gunakan mentor, konsultasi, atau pusat bantuan saat langkah berikutnya belum jelas.",
    icon: MessagesSquare,
  },
]

const faqs = [
  {
    question: "Apa itu halaman Resources INEXPORT?",
    answer:
      "Resources adalah pusat referensi untuk membantu Anda belajar, menyiapkan kebutuhan ekspor, memahami fitur platform, dan menemukan jalur bantuan yang sesuai. Anda tidak harus membaca semuanya; pilih topik berdasarkan kebutuhan saat ini.",
  },
  {
    question: "Saya benar-benar baru mengenal ekspor. Mulainya dari mana?",
    answer:
      "Mulai dari Export Academy dan pilih materi dasar tentang kesiapan bisnis serta produk. Setelah itu, lengkapi profil di platform agar Anda bisa melihat bagian mana yang masih perlu disiapkan.",
  },
  {
    question: "Apakah INEXPORT hanya untuk perusahaan yang sudah pernah ekspor?",
    answer:
      "Tidak. INEXPORT dapat digunakan oleh bisnis yang baru menyiapkan ekspor maupun yang sudah memiliki pengalaman. Materi dan alurnya dibuat bertahap agar pengguna bisa mulai dari posisi masing-masing.",
  },
  {
    question: "Apakah INEXPORT bisa membantu saya mencari buyer luar negeri?",
    answer:
      "INEXPORT membantu menyiapkan profil dan produk, menampilkan kebutuhan buyer yang relevan, serta mengelola proses inquiry dan matchmaking. Namun, hasil akhir tetap bergantung pada kecocokan produk, kesiapan bisnis, respons kedua pihak, dan proses negosiasi.",
  },
  {
    question: "Apa bedanya Export Academy, Insight, dan Platform?",
    answer:
      "Export Academy digunakan untuk belajar secara terstruktur. Insight berisi artikel dan panduan yang bisa dibaca kapan saja. Platform adalah tempat Anda menerapkan hasilnya, seperti mengelola profil, produk, kebutuhan buyer, inquiry, chat, dan progres ekspor.",
  },
  {
    question: "Apakah semua course dan layanan di INEXPORT gratis?",
    answer:
      "Sebagian materi dapat diakses gratis, sementara course, webinar, konsultasi mentor, atau layanan tertentu dapat berbayar. Harga dan status akses akan ditampilkan sebelum Anda mengajukan atau melakukan pembayaran.",
  },
  {
    question: "Bagaimana cara buyer mencari supplier Indonesia?",
    answer:
      "Buyer dapat melengkapi profil, membuat kebutuhan produk, melihat produk yang telah ditinjau, dan menerima rekomendasi supplier yang sesuai. Informasi penting seperti kategori, volume, target harga, dan standar produk membantu sistem serta tim memahami kebutuhan buyer.",
  },
  {
    question: "Kenapa profil, produk, atau kebutuhan buyer perlu ditinjau admin?",
    answer:
      "Peninjauan membantu memastikan informasi lebih lengkap, jelas, dan aman sebelum digunakan untuk pencarian atau komunikasi bisnis. Bila ada yang kurang, Anda akan menerima catatan perbaikan yang perlu dilengkapi.",
  },
  {
    question: "Apakah dokumen bisnis saya aman dan bisa dilihat semua orang?",
    answer:
      "Tidak semua dokumen ditampilkan secara publik. Dokumen verifikasi dan data sensitif digunakan untuk proses yang membutuhkan pemeriksaan serta dibatasi berdasarkan hak akses. Hindari mengirim dokumen sensitif melalui kanal publik.",
  },
  {
    question: "Kapan saya bisa chat dengan supplier atau buyer?",
    answer:
      "Chat tersedia setelah alur inquiry atau akses terkait terpenuhi. Mekanisme ini membantu menjaga konteks percakapan, mengurangi kontak yang tidak relevan, dan memastikan kedua pihak memahami kebutuhan yang sedang dibahas.",
  },
  {
    question: "Apakah INEXPORT menjamin transaksi ekspor berhasil?",
    answer:
      "INEXPORT membantu kesiapan, pencarian, komunikasi, dan pengelolaan progres. Namun, keputusan transaksi tetap berada pada supplier dan buyer, termasuk kesepakatan harga, kualitas, dokumen, pembayaran, logistik, dan kepatuhan yang berlaku.",
  },
  {
    question: "Saya mengalami masalah akun atau fitur. Harus menghubungi siapa?",
    answer:
      "Gunakan pusat bantuan di aplikasi untuk kendala akun dan fitur agar tim dapat melihat konteks yang tepat. Untuk konsultasi ekspor, partnership, atau pertanyaan umum, gunakan halaman Contact dan pilih kebutuhan yang paling sesuai.",
  },
]

export default async function ResourcesPage() {
  const articles = await getPublishedArticles(3)
  const [featuredArticle, ...secondaryArticles] = articles

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Resources INEXPORT",
      url: `${SITE_URL}/resources`,
      description: metadata.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ]

  return (
    <div className="resources-page min-h-screen bg-white dark:bg-[#101010]">
      <ResourcesEntranceMotion />
      <Header />

      <main>
        <StructuredData data={jsonLd} />

        <section className="resources-hero" aria-labelledby="resources-hero-title">
          <div className="resources-hero__mesh resources-hero__mesh--red" aria-hidden="true" />
          <div className="resources-hero__mesh resources-hero__mesh--orange" aria-hidden="true" />
          <div className="resources-hero__pattern" aria-hidden="true" />

          <div className="resources-hero__inner">
            <div className="resources-hero__copy">
              <p className="resources-eyebrow">Knowledge & Support Hub</p>
              <h1 id="resources-hero-title">
                Belajar ekspor tidak harus dimulai dari semuanya sekaligus.
              </h1>
              <p className="resources-hero__description">
                Pilih referensi berdasarkan langkah yang sedang Anda hadapi—mulai dari belajar,
                menyiapkan bisnis, memahami sourcing, sampai meminta bantuan penggunaan platform.
              </p>

              <div className="resources-hero__actions">
                <Button className="resources-primary-button" asChild>
                  <Link href="#resource-paths">
                    Pilih kebutuhan Anda <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Link href="/insight" className="resources-text-link">
                  Baca insight terbaru <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="resources-hero__signals" aria-label="Fokus Resources INEXPORT">
                {[
                  ["01", "Learn"],
                  ["02", "Prepare"],
                  ["03", "Apply"],
                ].map(([number, label]) => (
                  <div key={label}>
                    <span>{number}</span>
                    <p>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="resources-hero__visual">
              <div className="resources-hero__image">
                <Image
                  src="/images/export/16-packaging-compliance.webp"
                  alt="Pelaku usaha menyiapkan kemasan dan informasi produk untuk kebutuhan ekspor"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="resources-hero__image-shade" aria-hidden="true" />
                <div className="resources-hero__image-grid" aria-hidden="true" />

                <div className="resources-hero__image-label">
                  <span />
                  Practical knowledge for export readiness
                </div>

                <div className="resources-hero__image-caption">
                  <span>From Local to Global</span>
                  <strong>Pengetahuan yang membantu Anda mengambil langkah berikutnya.</strong>
                </div>
              </div>
              <p className="resources-hero__vertical-label">INEXPORT · RESOURCES</p>
            </div>
          </div>
        </section>

        <section
          id="resource-paths"
          className="resources-paths"
          aria-labelledby="resources-paths-title"
        >
          <div className="resources-paths__mesh" aria-hidden="true" />
          <div className="resources-section__inner resources-paths__layout">
            <div className="resources-paths__intro">
              <p className="resources-eyebrow">Pilih titik mulai</p>
              <h2 id="resources-paths-title">Satu halaman, empat jalur yang lebih jelas</h2>
              <p>
                Anda tidak perlu membuka banyak halaman tanpa arah. Pilih kondisi yang paling dekat
                dengan kebutuhan saat ini, lalu lanjutkan ke referensi atau fitur yang sesuai.
              </p>

              <div className="resources-paths__summary" aria-hidden="true">
                <Route className="h-5 w-5" />
                <span>04 jalur utama</span>
              </div>
            </div>

            <div className="resources-paths__list">
              {resourcePaths.map((resource) => {
                const Icon = resource.icon
                const content = (
                  <>
                    <span className="resources-path-row__number">{resource.number}</span>
                    <span className="resources-path-row__icon">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="resources-path-row__copy">
                      <p>{resource.label}</p>
                      <h3>{resource.title}</h3>
                      <span>{resource.description}</span>
                    </div>
                    <span className="resources-path-row__action">
                      {resource.action}
                      {resource.external ? (
                        <ExternalLink className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </span>
                  </>
                )

                return resource.external ? (
                  <a
                    key={resource.number}
                    href={resource.href}
                    target="_blank"
                    rel="noreferrer"
                    className="resources-path-row"
                  >
                    {content}
                  </a>
                ) : (
                  <Link key={resource.number} href={resource.href} className="resources-path-row">
                    {content}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        <section className="resources-action-map" aria-labelledby="resources-action-map-title">
          <div className="resources-action-map__grid" aria-hidden="true" />
          <div className="resources-action-map__glow" aria-hidden="true" />

          <div className="resources-section__inner">
            <div className="resources-section-heading resources-section-heading--light">
              <div>
                <p className="resources-eyebrow resources-eyebrow--light">Dari informasi ke tindakan</p>
                <h2 id="resources-action-map-title">
                  Gunakan Resources sebagai peta, bukan sekadar tempat membaca
                </h2>
              </div>
              <p>
                Materi yang baik seharusnya membantu Anda memahami posisi, memilih prioritas, dan
                menerapkan perbaikan yang dapat dilihat pada proses bisnis.
              </p>
            </div>

            <ol className="resources-action-map__journey">
              {actionMap.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.number}>
                    <div className="resources-action-map__topline">
                      <span>{item.number}</span>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <CheckCircle2 className="resources-action-map__check h-5 w-5" />
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        <section className="resources-reading" aria-labelledby="resources-reading-title">
          <div className="resources-reading__mesh" aria-hidden="true" />
          <div className="resources-section__inner">
            <div className="resources-section-heading">
              <div>
                <p className="resources-eyebrow">Bacaan terbaru</p>
                <h2 id="resources-reading-title">Mulai dari konteks yang sedang Anda butuhkan</h2>
              </div>
              <p>
                Artikel diperbarui melalui Content Studio INEXPORT agar panduan dan insight dapat
                berkembang mengikuti kebutuhan pengguna.
              </p>
            </div>

            {featuredArticle ? (
              <div className="resources-reading__layout">
                <Link
                  href={`/insight/${featuredArticle.slug}`}
                  className="resources-featured-article group"
                  aria-label={`Baca ${featuredArticle.title}`}
                >
                  <div className="resources-featured-article__media">
                    <Image
                      src={featuredArticle.cover_image || "/images/export/07-dokumen-perdagangan.webp"}
                      alt={featuredArticle.cover_image_alt || featuredArticle.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      sizes="(max-width: 1024px) 100vw, 61vw"
                    />
                    <div className="resources-featured-article__shade" />
                    <span className="resources-featured-article__badge">
                      <Sparkles className="h-3.5 w-3.5" /> Pilihan Resources
                    </span>
                  </div>

                  <div className="resources-featured-article__copy">
                    <div className="resources-featured-article__meta">
                      <span>{featuredArticle.category}</span>
                      <span>
                        <CalendarDays className="h-4 w-4" />
                        {formatArticleDate(featuredArticle.published_at)}
                      </span>
                    </div>
                    <h3>{featuredArticle.title}</h3>
                    <p>{featuredArticle.excerpt}</p>
                    <span className="resources-featured-article__link">
                      Baca artikel <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>

                <div className="resources-reading__secondary">
                  {secondaryArticles.map((article, index) => (
                    <Link
                      key={article.id}
                      href={`/insight/${article.slug}`}
                      className="resources-article-row"
                    >
                      <span className="resources-article-row__index">0{index + 2}</span>
                      <div>
                        <p>
                          {article.category} · {formatArticleDate(article.published_at)}
                        </p>
                        <h3>{article.title}</h3>
                        <span>{article.excerpt}</span>
                      </div>
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  ))}

                  <Link href="/insight" className="resources-reading__all-link">
                    Lihat seluruh Insight & Berita <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="resources-reading__empty">
                <BookOpenCheck className="h-7 w-7" />
                <div>
                  <h3>Artikel sedang disiapkan</h3>
                  <p>Konten terbaru akan tampil di sini setelah diterbitkan melalui Content Studio.</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="resources-faq" aria-labelledby="resources-faq-title">
          <div className="resources-section__inner resources-faq__layout">
            <div className="resources-faq__intro">
              <p className="resources-eyebrow">FAQ INEXPORT</p>
              <h2 id="resources-faq-title">Pertanyaan yang sering muncul sebelum mulai</h2>
              <p>
                Jawaban berikut dibuat dengan bahasa sederhana agar supplier, buyer, mentor, dan
                pengguna baru dapat memahami fungsi INEXPORT tanpa istilah yang terlalu teknis.
              </p>

              <div className="resources-faq__note">
                <ShieldCheck className="h-5 w-5" />
                <span>
                  Untuk aturan ekspor, pajak, kepabeanan, atau perizinan khusus, tetap cek sumber
                  resmi dan tenaga profesional yang sesuai.
                </span>
              </div>
            </div>

            <div className="resources-faq__list">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="resources-faq-item">
                  <summary>
                    <span>0{index + 1}</span>
                    <strong>{faq.question}</strong>
                    <CircleHelp className="h-5 w-5" />
                  </summary>
                  <div className="resources-faq-item__answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="resources-page__cta">
          <CTASection />
        </div>
      </main>

      <Footer />
    </div>
  )
}