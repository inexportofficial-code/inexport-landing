"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Loader2, Send } from "lucide-react"

const inquiryTypes = [
  { value: "General Inquiry", label: "Pertanyaan umum" },
  { value: "Export Consultation", label: "Konsultasi ekspor" },
  { value: "Partnership", label: "Partnership dan kolaborasi" },
  { value: "Media & Press", label: "Media dan publikasi" },
  { value: "Platform Support", label: "Bantuan platform dan akun" },
] as const

type FormState = {
  name: string
  email: string
  company: string
  inquiryType: string
  message: string
  website: string
}

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  inquiryType: "",
  message: "",
  website: "",
}

export function ContactForm() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>(initialForm)
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle")
  const [message, setMessage] = useState("")

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }))
    if (status === "error") {
      setStatus("idle")
      setMessage("")
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "submitting") return

    setStatus("submitting")
    setMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sourcePath: window.location.pathname,
        }),
      })
      const result = (await response.json().catch(() => null)) as
        | { message?: string; reference?: string }
        | null

      if (!response.ok || !result?.reference) {
        throw new Error(result?.message || "Pesan belum berhasil dikirim. Silakan coba kembali.")
      }

      setForm(initialForm)
      router.push(`/contact/success?ref=${encodeURIComponent(result.reference)}`)
    } catch (error) {
      setStatus("error")
      setMessage(error instanceof Error ? error.message : "Terjadi kendala saat mengirim pesan.")
    }
  }

  return (
    <form onSubmit={submit} className="contact-form" noValidate={false}>
      <div className="contact-form__header">
        <div>
          <span>Formulir kebutuhan</span>
          <h3>Sampaikan detail yang perlu kami pahami.</h3>
        </div>
        <div className="contact-form__secure">
          <CheckCircle2 className="h-4 w-4" />
          Pengiriman aman melalui sistem INEXPORT
        </div>
      </div>

      <div className="contact-form__body">
        <div className="contact-form__grid">
          <Field label="Nama" htmlFor="contact-name" required>
            <input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              placeholder="Nama lengkap"
            />
          </Field>

          <Field label="Email" htmlFor="contact-email" required>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              autoComplete="email"
              maxLength={160}
              required
              placeholder="nama@perusahaan.com"
            />
          </Field>

          <Field label="Perusahaan" htmlFor="contact-company">
            <input
              id="contact-company"
              name="company"
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              autoComplete="organization"
              maxLength={140}
              placeholder="Nama bisnis atau organisasi"
            />
          </Field>

          <Field label="Jenis kebutuhan" htmlFor="contact-inquiry" required>
            <select
              id="contact-inquiry"
              name="inquiryType"
              value={form.inquiryType}
              onChange={(event) => updateField("inquiryType", event.target.value)}
              required
            >
              <option value="">Pilih jenis kebutuhan</option>
              {inquiryTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          label="Pesan"
          htmlFor="contact-message"
          required
          hint={`${form.message.length}/4000 karakter`}
        >
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            rows={8}
            minLength={20}
            maxLength={4000}
            required
            placeholder="Ceritakan kebutuhan, konteks bisnis, kendala, dan bentuk tindak lanjut yang Anda harapkan."
          />
        </Field>

        <div className="contact-form__honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            value={form.website}
            onChange={(event) => updateField("website", event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <div className="contact-form__footer">
        <p>
          Dengan mengirim formulir ini, Anda menyetujui tim INEXPORT menghubungi Anda untuk menindaklanjuti kebutuhan yang disampaikan.
        </p>
        <button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Mengirim...
            </>
          ) : (
            <>
              Kirim formulir
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      <p className="contact-form__status" role="status" aria-live="polite">
        {status === "error" ? message : ""}
      </p>
    </form>
  )
}

function Field({
  label,
  htmlFor,
  required = false,
  hint,
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="contact-form__field">
      <div className="contact-form__label-row">
        <label htmlFor={htmlFor}>
          {label}
          {required ? <span aria-hidden="true">*</span> : null}
        </label>
        {hint ? <small>{hint}</small> : null}
      </div>
      {children}
    </div>
  )
}
