"use client"

import { useState } from "react"
import { CheckCircle2, FileCheck2, GraduationCap, MessageSquareText, PackageCheck, SearchCheck } from "lucide-react"

const previews = [
  { id: "readiness", label: "Export Readiness", icon: FileCheck2, title: "Supplier Export Readiness", description: "Checklist profil, dokumen, produk, dan langkah perbaikan ditampilkan dalam satu progress view.", metrics: ["75% readiness", "3 action items", "Product review"] },
  { id: "rfq", label: "RFQ Basket", icon: SearchCheck, title: "Buyer Marketplace & RFQ Basket", description: "Buyer membandingkan kandidat produk, menyusun kebutuhan, dan meminta quotation secara terstruktur.", metrics: ["4 products", "2 suppliers", "RFQ draft"] },
  { id: "match", label: "Supplier Match", icon: CheckCircle2, title: "Buyer Requirement & Supplier Recommendation", description: "Kandidat supplier ditampilkan berdasarkan kategori dan kebutuhan sourcing yang telah direview.", metrics: ["Requirement reviewed", "3 candidates", "Match monitored"] },
  { id: "message", label: "Negosiasi", icon: MessageSquareText, title: "Pesan & Negosiasi", description: "Komunikasi setelah inquiry mencakup quotation, MOQ, volume, terms, dan dokumen pendukung.", metrics: ["Inquiry verified", "Quotation shared", "Access controlled"] },
  { id: "deal", label: "Deal Progress", icon: PackageCheck, title: "Deal & Export Workspace", description: "Milestone produksi, dokumen, pengiriman, dan penyelesaian transaksi dapat dipantau bersama.", metrics: ["Step 3 of 5", "Documents review", "Next: Production"] },
  { id: "academy", label: "Academy", icon: GraduationCap, title: "Export Academy & Mentor Consultation", description: "Course, assessment, progress, dan mentor 1-on-1 membantu pengguna menindaklanjuti gap kesiapan.", metrics: ["Course progress", "Quiz & essay", "Mentor support"] },
]

export function PlatformPreview() {
  const [activeId, setActiveId] = useState(previews[0].id)
  const active = previews.find((preview) => preview.id === activeId) ?? previews[0]
  const ActiveIcon = active.icon

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Preview platform INEXPORT">
        {previews.map((preview) => {
          const Icon = preview.icon
          const selected = preview.id === activeId
          return (
            <button key={preview.id} type="button" role="tab" aria-selected={selected} onClick={() => setActiveId(preview.id)} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${selected ? "bg-[#BC1824] text-white" : "border bg-card text-muted-foreground hover:text-foreground"}`}>
              <Icon className="h-3.5 w-3.5" />{preview.label}
            </button>
          )
        })}
      </div>
      <div className="mt-4 grid gap-6 overflow-hidden rounded-[2rem] border bg-card p-5 shadow-sm sm:p-7 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BC1824] dark:text-[#ff646d]">Sample Data</p>
          <h3 className="mt-4 text-3xl font-bold">{active.title}</h3>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{active.description}</p>
          <ul className="mt-6 space-y-3">
            {active.metrics.map((metric) => <li key={metric} className="flex items-center gap-2 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 text-[#FFA628]" />{metric}</li>)}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[1.7rem] bg-gradient-to-br from-[#BC1824] to-[#FFA628] p-3 shadow-xl">
            <div className="rounded-[1.35rem] bg-background p-5">
              <div className="flex items-center justify-between border-b pb-4">
                <div><p className="text-xs font-bold text-muted-foreground">INEXPORT Demo Workspace</p><p className="mt-1 text-sm font-bold">{active.label}</p></div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824] dark:text-[#ff646d]"><ActiveIcon className="h-5 w-5" /></span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {active.metrics.map((metric, index) => <div key={metric} className="rounded-2xl border bg-muted/40 p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">0{index + 1}</p><p className="mt-3 text-sm font-bold">{metric}</p><div className="mt-4 h-1.5 rounded-full bg-muted"><div className="h-1.5 rounded-full bg-gradient-to-r from-[#BC1824] to-[#FFA628]" style={{ width: `${72 + index * 9}%` }} /></div></div>)}
              </div>
              <div className="mt-3 rounded-2xl border border-dashed p-4 text-xs leading-5 text-muted-foreground">Demo interface menggunakan data ilustrasi. Tidak ada email, nomor telepon, invoice, atau dokumen legal asli.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
