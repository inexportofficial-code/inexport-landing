"use client"

import { useState } from "react"
import {
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  MessageSquareText,
  PackageCheck,
  SearchCheck,
} from "lucide-react"

const previews = [
  {
    id: "readiness",
    label: "Export Readiness",
    icon: FileCheck2,
    title: "Supplier Export Readiness",
    description:
      "Checklist profil, dokumen, produk, dan langkah perbaikan ditampilkan dalam satu progress view.",
    metrics: ["75% readiness", "3 action items", "Product review"],
  },
  {
    id: "rfq",
    label: "RFQ Basket",
    icon: SearchCheck,
    title: "Buyer Marketplace & RFQ Basket",
    description:
      "Buyer membandingkan kandidat produk, menyusun kebutuhan, dan meminta quotation secara terstruktur.",
    metrics: ["4 products", "2 suppliers", "RFQ draft"],
  },
  {
    id: "match",
    label: "Supplier Match",
    icon: CheckCircle2,
    title: "Buyer Requirement & Supplier Recommendation",
    description:
      "Kandidat supplier ditampilkan berdasarkan kategori dan kebutuhan sourcing yang telah direview.",
    metrics: ["Requirement reviewed", "3 candidates", "Match monitored"],
  },
  {
    id: "message",
    label: "Negosiasi",
    icon: MessageSquareText,
    title: "Pesan & Negosiasi",
    description:
      "Komunikasi setelah inquiry mencakup quotation, MOQ, volume, terms, dan dokumen pendukung.",
    metrics: ["Inquiry verified", "Quotation shared", "Access controlled"],
  },
  {
    id: "deal",
    label: "Deal Progress",
    icon: PackageCheck,
    title: "Deal & Export Workspace",
    description:
      "Milestone produksi, dokumen, pengiriman, dan penyelesaian transaksi dapat dipantau bersama.",
    metrics: ["Step 3 of 5", "Documents review", "Next: Production"],
  },
  {
    id: "academy",
    label: "Academy",
    icon: GraduationCap,
    title: "Export Academy & Mentor Consultation",
    description:
      "Course, assessment, progress, dan mentor 1-on-1 membantu pengguna menindaklanjuti gap kesiapan.",
    metrics: ["Course progress", "Quiz & essay", "Mentor support"],
  },
]

export function PlatformPreview() {
  const [activeId, setActiveId] = useState(previews[0].id)
  const active = previews.find((preview) => preview.id === activeId) ?? previews[0]
  const ActiveIcon = active.icon

  return (
    <div className="platform-preview">
      <div className="platform-preview__tabs" role="tablist" aria-label="Preview platform INEXPORT">
        {previews.map((preview) => {
          const Icon = preview.icon
          const selected = preview.id === activeId

          return (
            <button
              key={preview.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`platform-panel-${preview.id}`}
              onClick={() => setActiveId(preview.id)}
            >
              <span className="platform-preview__tab-icon">
                <Icon className="h-4 w-4" />
              </span>
              <span>{preview.label}</span>
            </button>
          )
        })}
      </div>

      <div
        key={active.id}
        id={`platform-panel-${active.id}`}
        className="platform-preview__panel"
        role="tabpanel"
        aria-live="polite"
      >
        <aside className="platform-preview__summary">
          <div>
            <p className="platform-preview__kicker">Sample Data</p>
            <span className="platform-preview__summary-icon">
              <ActiveIcon className="h-5 w-5" />
            </span>
            <p className="platform-preview__title">{active.title}</p>
            <p>{active.description}</p>
          </div>

          <ul>
            {active.metrics.map((metric, index) => (
              <li key={metric}>
                <span>0{index + 1}</span>
                <span className="platform-preview__metric-label">{metric}</span>
                <CheckCircle2 className="h-4 w-4" />
              </li>
            ))}
          </ul>
        </aside>

        <div className="platform-preview__workspace-wrap">
          <div className="platform-preview__workspace">
            <div className="platform-preview__workspace-head">
              <div>
                <p>INEXPORT Demo Workspace</p>
                <span className="platform-preview__workspace-label">{active.label}</span>
              </div>
              <div aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="platform-preview__workspace-body">
              {active.metrics.map((metric, index) => {
                const progress = 76 + index * 8

                return (
                  <div key={metric} className="platform-preview__progress-row">
                    <span>0{index + 1}</span>
                    <span className="platform-preview__metric-label">{metric}</span>
                    <div>
                      <i style={{ width: `${progress}%` }} />
                    </div>
                    <em>{progress}%</em>
                  </div>
                )
              })}

              <div className="platform-preview__note">
                <span aria-hidden="true" />
                <p>
                  Demo interface menggunakan data ilustrasi. Tidak ada email, nomor telepon,
                  invoice, atau dokumen legal asli.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
