import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Building2,
  Clock3,
  ExternalLink,
  Handshake,
  Headphones,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react"

import { ContactForm } from "@/components/contact-form"
import { TikTokIcon } from "@/components/icons/tiktok-icon"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { StructuredData } from "@/components/structured-data"
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo"
import { SOCIAL_LINKS } from "@/lib/social-links"

import "./contact-page.css"

export const metadata = createPageMetadata({
  title: "Hubungi INEXPORT – Konsultasi & Bantuan Ekspor",
  description:
    "Hubungi INEXPORT untuk konsultasi ekspor, partnership, media, bantuan akun, dan pertanyaan penggunaan platform.",
  path: "/contact",
  absoluteTitle: true,
})

const inquiryFocus = [
  {
    icon: MessageSquareText,
    title: "Export consultation",
    description: "Bahas readiness, produk, dokumen, pricing, atau kebutuhan pendampingan.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    description: "Rancang kolaborasi program, komunitas, institusi, atau kebutuhan ekosistem.",
  },
  {
    icon: Headphones,
    title: "Platform support",
    description: "Sampaikan kendala penggunaan, akses, atau pertanyaan terkait aktivitas akun.",
  },
]

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@inexport.id",
    href: "mailto:contact@inexport.id",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+62 851 1055 0616",
    href: "https://wa.me/6285110550616",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Jakarta, Indonesia",
  },
]

const responseSteps = [
  {
    number: "01",
    title: "Formulir berhasil tercatat",
    description: "Anda menerima nomor referensi sebagai bukti bahwa kebutuhan telah berhasil dikirim.",
  },
  {
    number: "02",
    title: "Diarahkan ke tim terkait",
    description: "Jenis kebutuhan dan konteks yang Anda berikan membantu kami menentukan tim yang paling sesuai.",
  },
  {
    number: "03",
    title: "Tim menghubungi Anda",
    description: "Tim akan menindaklanjuti melalui email atau WhatsApp berdasarkan informasi yang Anda berikan.",
  },
]

export default function ContactPage() {
  return (
    <div className="contact-page min-h-screen">
      <Header />
      <main>
        <StructuredData
          data={[
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              name: "Contact INEXPORT",
              description:
                "Hubungi INEXPORT untuk konsultasi ekspor, partnership, media, dan bantuan penggunaan platform.",
            },
          ]}
        />

        <section className="contact-hero" aria-labelledby="contact-hero-title">
          <div className="contact-hero__mesh contact-hero__mesh--red" aria-hidden="true" />
          <div className="contact-hero__mesh contact-hero__mesh--orange" aria-hidden="true" />
          <div className="contact-hero__pattern" aria-hidden="true" />

          <div className="contact-hero__inner">
            <div className="contact-hero__copy">
              <p className="contact-eyebrow">Contact INEXPORT</p>
              <h1 id="contact-hero-title">Hubungi INEXPORT sesuai kebutuhan Anda.</h1>
              <p className="contact-hero__description">
                Sampaikan kebutuhan bisnis, kolaborasi, media, atau bantuan platform melalui formulir berikut. Tim kami akan meninjau informasi yang Anda kirimkan dan mengarahkannya kepada pihak yang paling relevan.
              </p>

              <div className="contact-hero__actions">
                <a href="#contact-form" className="contact-primary-link">
                  Hubungi tim INEXPORT <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="https://app.inexport.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-secondary-link"
                >
                  Buka platform <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="contact-hero__signals" aria-label="Jenis kebutuhan yang dapat disampaikan">
                {inquiryFocus.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title}>
                      <span>0{index + 1}</span>
                      <Icon className="h-4 w-4" />
                      <p>{item.title}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="contact-hero__visual">
              <div className="contact-hero__image">
                <Image
                  src="/images/export/18-kesepakatan-buyer-supplier.webp"
                  alt="Pertemuan dan kesepakatan buyer dengan supplier Indonesia"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="contact-hero__image-shade" aria-hidden="true" />
                <div className="contact-hero__image-copy">
                  <span>Move the right opportunity forward</span>
                  <strong>Context first. Response with direction.</strong>
                </div>
              </div>
              <div className="contact-hero__visual-index" aria-hidden="true">
                <span>INEXPORT</span>
                <span>CONTACT / 01</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact-form" className="contact-workspace" aria-labelledby="contact-workspace-title">
          <div className="contact-workspace__inner">
            <div className="contact-workspace__heading">
              <div>
                <p className="contact-eyebrow">Start the conversation</p>
                <h2 id="contact-workspace-title">Ceritakan kebutuhan Anda dengan jelas dan terarah.</h2>
              </div>
              <p>
                Isi informasi utama yang membantu tim memahami kebutuhan Anda. Setelah formulir berhasil dikirim, Anda akan menerima nomor referensi sebagai bukti pengiriman.
              </p>
            </div>

            <div className="contact-workspace__layout">
              <aside className="contact-workspace__guide" aria-label="Panduan pengisian inquiry">
                <div className="contact-workspace__guide-label">
                  <ShieldCheck className="h-5 w-5" />
                  <span>Informasi yang membantu proses review</span>
                </div>
                <h3>Ceritakan kebutuhan Anda secara ringkas dan spesifik.</h3>
                <ol>
                  {[
                    "Jelaskan tujuan, kendala, atau peluang yang ingin dibahas.",
                    "Tambahkan konteks bisnis, produk, program, atau pihak yang terlibat.",
                    "Sampaikan hasil atau bentuk tindak lanjut yang Anda harapkan.",
                  ].map((item, index) => (
                    <li key={item}>
                      <span>0{index + 1}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
                <div className="contact-workspace__response-note">
                  <Clock3 className="h-5 w-5" />
                  <div>
                    <strong>Proses penanganan</strong>
                    <p>Formulir akan ditinjau dan diarahkan kepada tim yang sesuai dengan jenis kebutuhan Anda.</p>
                  </div>
                </div>
              </aside>

              <ContactForm />
            </div>

            <div className="contact-directory" aria-label="Kontak langsung INEXPORT">
              <div className="contact-directory__intro">
                <span>Direct channels</span>
                <p>Gunakan email atau WhatsApp untuk kebutuhan yang memerlukan komunikasi langsung.</p>
              </div>

              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <>
                    <span className="contact-directory__icon">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>
                    {item.href ? <ArrowRight className="ml-auto h-4 w-4" /> : null}
                  </>
                )

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="contact-directory__item"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label} className="contact-directory__item">
                    {content}
                  </div>
                )
              })}
            </div>

            <div className="contact-socials" aria-label="Media sosial resmi INEXPORT">
              <div>
                <span>Follow INEXPORT</span>
                <p>Ikuti update program, edukasi ekspor, kolaborasi, dan aktivitas terbaru kami.</p>
              </div>
              <nav>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-5 w-5" />
                  <span>Instagram</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer">
                  <TikTokIcon className="h-5 w-5" />
                  <span>TikTok</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </nav>
            </div>
          </div>
        </section>

        <section className="contact-response" aria-labelledby="contact-response-title">
          <div className="contact-response__grid" aria-hidden="true" />
          <div className="contact-response__glow" aria-hidden="true" />
          <div className="contact-response__inner">
            <div className="contact-response__heading">
              <div>
                <p className="contact-eyebrow contact-eyebrow--light">What happens next</p>
                <h2 id="contact-response-title">Dari kebutuhan yang tercatat hingga tindak lanjut yang jelas.</h2>
              </div>
              <p>
                Setiap formulir yang berhasil dikirim akan memperoleh nomor referensi. Informasi tersebut membantu tim meninjau kebutuhan dan menyiapkan tindak lanjut yang sesuai.
              </p>
            </div>

            <div className="contact-response__steps">
              {responseSteps.map((step) => (
                <div key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>

            <div className="contact-response__account">
              <div>
                <Building2 className="h-5 w-5" />
                <span>Butuh bantuan terkait akun INEXPORT?</span>
              </div>
              <p>
                Untuk kendala login, verifikasi, transaksi, atau aktivitas di dalam platform, masuk ke aplikasi agar tim dapat melihat konteks akun Anda dengan lebih akurat.
              </p>
              <Link href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Buka platform <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
