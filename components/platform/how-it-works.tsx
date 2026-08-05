import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Prepare",
    description: "Lengkapi profil, dokumen, produk, dan pengetahuan dasar ekspor.",
  },
  {
    number: "02",
    title: "Discover",
    description:
      "Buyer mencari produk atau membuat kebutuhan sourcing. Supplier menampilkan produk yang sudah direview.",
  },
  {
    number: "03",
    title: "Match & RFQ",
    description:
      "Buyer menerima rekomendasi supplier, menyusun RFQ Basket, dan meminta quotation.",
  },
  {
    number: "04",
    title: "Negotiate & Deal",
    description:
      "Buyer dan supplier membahas produk, harga, volume, terms, dan persiapan transaksi.",
  },
  {
    number: "05",
    title: "Track Export Progress",
    description:
      "Pantau deal, produksi, dokumen, pengiriman, dan penyelesaian transaksi.",
  },
]

export function HowItWorks() {
  return (
    <div className="platform-process">
      <div className="platform-process__line" aria-hidden="true" />
      <ol>
        {steps.map((step, index) => (
          <li key={step.number} className="platform-process__step">
            <div className="platform-process__marker">
              <span>{step.number}</span>
              {index === steps.length - 1 ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <i aria-hidden="true" />
              )}
            </div>
            <div className="platform-process__copy">
              <p className="platform-process__title">{step.title}</p>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
