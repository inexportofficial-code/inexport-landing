import Link from "next/link"
import { ArrowLeft, CheckCircle2, Copy, ExternalLink } from "lucide-react"

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { createPageMetadata } from "@/lib/seo"

import "../contact-page.css"

export const metadata = createPageMetadata({
  title: "Pesan Berhasil Dikirim",
  description: "Konfirmasi bahwa pesan Anda telah berhasil diterima oleh tim INEXPORT.",
  path: "/contact/success",
  noIndex: true,
})

export default async function ContactSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>
}) {
  const { ref } = await searchParams
  const reference = typeof ref === "string" ? ref : "INX-CONTACT"

  return (
    <div className="contact-page contact-success-page min-h-screen">
      <Header />
      <main className="contact-success">
        <div className="contact-success__mesh contact-success__mesh--red" aria-hidden="true" />
        <div className="contact-success__mesh contact-success__mesh--orange" aria-hidden="true" />
        <div className="contact-success__pattern" aria-hidden="true" />

        <section className="contact-success__panel" aria-labelledby="contact-success-title">
          <div className="contact-success__mark">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <p className="contact-eyebrow">Formulir berhasil dikirim</p>
          <h1 id="contact-success-title">Terima kasih, kebutuhan Anda sudah kami terima.</h1>
          <p className="contact-success__description">
            Tim INEXPORT akan meninjau informasi yang Anda kirimkan dan mengarahkannya kepada pihak yang paling sesuai.
          </p>

          <div className="contact-success__reference">
            <span>Nomor referensi</span>
            <strong>{reference}</strong>
            <Copy className="h-4 w-4" aria-hidden="true" />
          </div>

          <div className="contact-success__steps">
            <div>
              <span>01</span>
              <p>Formulir tercatat</p>
            </div>
            <div>
              <span>02</span>
              <p>Review kebutuhan</p>
            </div>
            <div>
              <span>03</span>
              <p>Tindak lanjut tim</p>
            </div>
          </div>

          <div className="contact-success__actions">
            <Link href="/" className="contact-success__primary">
              <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
            </Link>
            <a
              href="https://app.inexport.id"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-success__secondary"
            >
              Buka platform <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <p className="contact-success__note">
            Simpan nomor referensi ini untuk memudahkan pengecekan atau tindak lanjut melalui email dan WhatsApp.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
