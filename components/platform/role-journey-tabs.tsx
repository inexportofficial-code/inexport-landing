"use client"

import { useState } from "react"
import { Building2, CheckCircle2, Store, UserRoundCog } from "lucide-react"

const roles = [
  {
    id: "supplier",
    label: "Supplier / Exporter",
    icon: Store,
    title: "Dari produk lokal menuju peluang buyer yang relevan",
    description:
      "Supplier memperoleh panduan langkah berikutnya berdasarkan kondisi profil, dokumen, produk, pembelajaran, dan peluang buyer yang tersedia.",
    steps: [
      "Lengkapi Profil",
      "Verifikasi Bisnis",
      "Tambahkan Produk",
      "Tingkatkan Readiness",
      "Temukan Peluang Buyer",
      "Negosiasi",
      "Pantau Ekspor",
    ],
  },
  {
    id: "buyer",
    label: "Buyer",
    icon: Building2,
    title: "Sourcing supplier Indonesia dengan proses yang lebih terarah",
    description:
      "Buyer dapat membandingkan informasi produk, menyusun kebutuhan, dan memulai komunikasi setelah inquiry terverifikasi.",
    steps: [
      "Verifikasi Perusahaan",
      "Cari Supplier",
      "Buat Kebutuhan Sourcing",
      "Susun RFQ Basket",
      "Terima Rekomendasi",
      "Minta Quotation",
      "Pantau Deal",
    ],
  },
  {
    id: "mentor",
    label: "Mentor",
    icon: UserRoundCog,
    title: "Bagikan pengalaman ekspor melalui edukasi dan konsultasi",
    description:
      "Mentor membantu pengguna mengubah pembelajaran menjadi tindakan praktis untuk meningkatkan kesiapan bisnis dan produk.",
    steps: [
      "Buat Course",
      "Kelola Materi",
      "Nilai Peserta",
      "Buka Konsultasi",
      "Dampingi Kesiapan Ekspor",
    ],
  },
]

export function RoleJourneyTabs() {
  const [activeId, setActiveId] = useState(roles[0].id)
  const active = roles.find((role) => role.id === activeId) ?? roles[0]
  const ActiveIcon = active.icon

  return (
    <div className="platform-role-tabs">
      <div className="platform-role-tabs__nav" role="tablist" aria-label="Peran pengguna INEXPORT">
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
            >
              <span>
                <Icon className="h-4 w-4" />
              </span>
              <strong>{role.label}</strong>
            </button>
          )
        })}
      </div>

      <div
        key={active.id}
        id={`role-panel-${active.id}`}
        role="tabpanel"
        className="platform-role-tabs__panel"
      >
        <div className="platform-role-tabs__summary">
          <span className="platform-role-tabs__summary-icon">
            <ActiveIcon className="h-5 w-5" />
          </span>
          <p>Role Journey</p>
          <h3>{active.title}</h3>
          <div>{active.description}</div>
        </div>

        <ol className="platform-role-tabs__steps">
          {active.steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
              {index === active.steps.length - 1 ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <i aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
