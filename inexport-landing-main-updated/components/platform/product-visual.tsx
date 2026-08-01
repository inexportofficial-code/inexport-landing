import { CheckCircle2, FileCheck2, MessageSquareText, PackageCheck, SearchCheck, ShieldCheck } from "lucide-react"

export function ProductVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#BC1824] via-[#d9362e] to-[#FFA628] p-3 shadow-2xl shadow-[#BC1824]/20 sm:p-4">
      <div className="rounded-[1.6rem] bg-background/95 p-4 text-foreground shadow-2xl sm:p-5">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#BC1824] dark:text-[#ff646d]">INEXPORT Workspace</p>
            <p className="mt-1 text-sm font-semibold">Demo interface — sample data</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824] dark:text-[#ff646d]"><ShieldCheck className="h-5 w-5" /></span>
        </div>
        <div className={`mt-4 grid gap-3 ${compact ? "sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-3"}`}>
          {[
            { icon: FileCheck2, label: "Export Readiness", value: "75%", detail: "3 action items" },
            { icon: SearchCheck, label: "RFQ Basket", value: "04", detail: "Products compared" },
            { icon: PackageCheck, label: "Deal Progress", value: "Step 3", detail: "Documents review" },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="rounded-2xl border bg-muted/40 p-4">
                <Icon className="h-4 w-4 text-[#BC1824] dark:text-[#ff646d]" />
                <p className="mt-4 text-xs font-semibold text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-2xl font-black">{item.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{item.detail}</p>
              </div>
            )
          })}
        </div>
        {!compact ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border p-4">
              <div className="flex items-center justify-between"><p className="text-sm font-bold">Next recommended actions</p><CheckCircle2 className="h-4 w-4 text-[#FFA628]" /></div>
              <div className="mt-3 space-y-2">
                {["Lengkapi product specification", "Review target MOQ & pricing", "Siapkan dokumen untuk quotation"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2 text-xs font-medium"><span className="h-2 w-2 rounded-full bg-[#BC1824]" />{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border p-4">
              <MessageSquareText className="h-5 w-5 text-[#BC1824] dark:text-[#ff646d]" />
              <p className="mt-3 text-sm font-bold">Pesan & Negosiasi</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">Quotation, volume, terms, dan dokumen dibahas pada akses inquiry yang terverifikasi.</p>
            </div>
          </div>
        ) : null}
      </div>
      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border bg-background px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground shadow-lg">Sample Data</span>
    </div>
  )
}
