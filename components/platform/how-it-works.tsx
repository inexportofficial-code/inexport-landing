import { CheckCircle2 } from "lucide-react"

const steps = [
  { number: "01", title: "Prepare", description: "Lengkapi profil, dokumen, produk, dan pengetahuan dasar ekspor." },
  { number: "02", title: "Discover", description: "Buyer mencari produk atau membuat kebutuhan sourcing. Supplier menampilkan produk yang sudah direview." },
  { number: "03", title: "Match & RFQ", description: "Buyer menerima rekomendasi supplier, menyusun RFQ Basket, dan meminta quotation." },
  { number: "04", title: "Negotiate & Deal", description: "Buyer dan supplier membahas produk, harga, volume, terms, dan persiapan transaksi." },
  { number: "05", title: "Track Export Progress", description: "Pantau deal, produksi, dokumen, pengiriman, dan penyelesaian transaksi." },
]

export function HowItWorks() {
  return (
    <ol className="grid gap-4 lg:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.number} className="relative rounded-[1.75rem] border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xl font-black text-[#BC1824] dark:text-[#ff646d]">{step.number}</span>
            {index === steps.length - 1 ? <CheckCircle2 className="h-5 w-5 text-[#FFA628]" /> : <span className="h-2 w-2 rounded-full bg-[#FFA628]" />}
          </div>
          <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
        </li>
      ))}
    </ol>
  )
}
