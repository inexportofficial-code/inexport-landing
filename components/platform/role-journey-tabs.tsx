"use client"

import { useState } from "react"
import { Building2, CheckCircle2, ShieldCheck, Store, UserRoundCog } from "lucide-react"

const roles = [
  {
    id: "supplier",
    label: "Supplier / Exporter",
    icon: Store,
    title: "Dari produk lokal menuju peluang buyer yang relevan",
    description: "Supplier memperoleh panduan langkah berikutnya berdasarkan kondisi profil, dokumen, produk, pembelajaran, dan peluang buyer yang tersedia.",
    steps: ["Lengkapi Profil", "Verifikasi Bisnis", "Tambahkan Produk", "Tingkatkan Readiness", "Temukan Peluang Buyer", "Negosiasi", "Pantau Ekspor"],
  },
  {
    id: "buyer",
    label: "Buyer",
    icon: Building2,
    title: "Sourcing supplier Indonesia dengan proses yang lebih terarah",
    description: "Buyer dapat membandingkan informasi produk, menyusun kebutuhan, dan memulai komunikasi setelah inquiry terverifikasi.",
    steps: ["Verifikasi Perusahaan", "Cari Supplier", "Buat Kebutuhan Sourcing", "Susun RFQ Basket", "Terima Rekomendasi", "Minta Quotation", "Pantau Deal"],
  },
  {
    id: "mentor",
    label: "Mentor",
    icon: UserRoundCog,
    title: "Bagikan pengalaman ekspor melalui edukasi dan konsultasi",
    description: "Mentor membantu pengguna mengubah pembelajaran menjadi tindakan praktis untuk meningkatkan kesiapan bisnis dan produk.",
    steps: ["Buat Course", "Kelola Materi", "Nilai Peserta", "Buka Konsultasi", "Dampingi Kesiapan Ekspor"],
  },
  {
    id: "admin",
    label: "Admin Operations",
    icon: ShieldCheck,
    title: "Quality control untuk menjaga kepercayaan platform",
    description: "Admin bukan audience marketing utama, tetapi berperan sebagai quality gate untuk user, produk, kebutuhan sourcing, billing, dan interaksi.",
    steps: ["Verifikasi User", "Review Produk", "Review Kebutuhan Buyer", "Monitor Match", "Verifikasi Billing", "Moderasi & Support"],
  },
]

export function RoleJourneyTabs() {
  const [activeId, setActiveId] = useState(roles[0].id)
  const active = roles.find((role) => role.id === activeId) ?? roles[0]
  const ActiveIcon = active.icon

  return (
    <div className="rounded-[2rem] border bg-card p-3 shadow-sm sm:p-5">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Peran pengguna INEXPORT">
        {roles.map((role) => {
          const Icon = role.icon
          const selected = role.id === activeId
          return (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`role-panel-${role.id}`}
              onClick={() => setActiveId(role.id)}
              className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                selected ? "bg-[#BC1824] text-white shadow-lg shadow-[#BC1824]/20" : "bg-muted/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />{role.label}
            </button>
          )
        })}
      </div>

      <div id={`role-panel-${active.id}`} role="tabpanel" className="mt-4 rounded-[1.6rem] bg-muted/35 p-5 sm:p-7 lg:p-9">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824] dark:text-[#ff646d]"><ActiveIcon className="h-5 w-5" /></span>
            <h3 className="mt-5 text-2xl font-bold sm:text-3xl">{active.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{active.description}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {active.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 rounded-2xl border bg-background/80 px-4 py-3 text-sm font-semibold shadow-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#BC1824] text-[11px] font-bold text-white">{String(index + 1).padStart(2, "0")}</span>
                {step}
                {index === active.steps.length - 1 ? <CheckCircle2 className="ml-auto h-4 w-4 text-[#FFA628]" /> : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
