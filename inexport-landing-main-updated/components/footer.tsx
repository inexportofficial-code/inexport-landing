import Link from "next/link"
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Mail,
  MapPin,
  MessageSquareText,
  SearchCheck,
  ShieldCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const footerLinks = [
  {
    title: "Platform",
    links: [
      { name: "Platform Overview", href: "/platform" },
      { name: "Export Academy", href: "/export-academy" },
      { name: "Export Services", href: "/export-services" },
      { name: "Resources", href: "/resources" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Insight & Berita", href: "/insight" },
      { name: "Partners", href: "/partners" },
      { name: "About Us", href: "/about-us" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Access",
    links: [
      { name: "Buka Platform", href: "https://app.inexport.id", external: true },
      { name: "Content Studio", href: "/studio" },
    ],
  },
]

const highlights = [
  {
    icon: FileCheck2,
    title: "Export Readiness",
    description: "Siapkan bisnis, produk, dan pengetahuan ekspor.",
  },
  {
    icon: SearchCheck,
    title: "Sourcing & RFQ",
    description: "Temukan produk dan terhubung melalui kebutuhan terstruktur.",
  },
  {
    icon: MessageSquareText,
    title: "Deal Progress",
    description: "Kelola negosiasi, dokumen, dan milestone ekspor.",
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101012] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-260px] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#BC1824]/20 blur-3xl" />
        <div className="absolute -right-40 top-20 h-[460px] w-[460px] rounded-full bg-[#FFA628]/14 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:80px_80px] opacity-15" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFA628]">Dari Nusantara untuk Dunia</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Mulai perjalanan ekspor yang lebih terarah bersama INEXPORT</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                Pilih peran Anda, lengkapi profil, dan gunakan workspace yang sesuai untuk memulai kesiapan ekspor atau kebutuhan sourcing.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button size="lg" className="h-12 rounded-full bg-white px-6 font-semibold text-[#BC1824] hover:bg-white/90" asChild>
                <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                  Buka Platform <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 rounded-full border-white/20 bg-white/10 px-6 text-white hover:bg-white/15 hover:text-white" asChild>
                <Link href="/platform">Pelajari Platform <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-sm font-black">IN</span>
              <span>
                <span className="block text-2xl font-bold"><span className="text-[#ff555d]">IN</span><span className="text-[#FFA628]">EXPORT</span></span>
                <span className="mt-1 block text-[11px] font-semibold tracking-wide text-white/50">Dari Nusantara untuk Dunia</span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-7 text-white/60">
              INEXPORT adalah export enablement platform yang membantu supplier mempersiapkan bisnis dan produk, membantu buyer melakukan sourcing, serta menghubungkan keduanya melalui RFQ, negosiasi, dokumen, dan progres ekspor.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/65">
              {[
                "Role-based account access",
                "Supplier, buyer, dan product review",
                "Controlled inquiry dan document access",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#FFA628]" />{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 lg:col-span-5">
            <div className="grid gap-8 sm:grid-cols-3">
              {footerLinks.map((column) => (
                <div key={column.title}>
                  <p className="text-sm font-bold text-white">{column.title}</p>
                  <ul className="mt-4 space-y-3">
                    {column.links.map((item) => (
                      <li key={item.name}>
                        {item.external ? (
                          <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/55 transition-colors hover:text-[#FFA628]">
                            {item.name}
                          </a>
                        ) : (
                          <Link href={item.href} className="text-sm text-white/55 transition-colors hover:text-[#FFA628]">{item.name}</Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="rounded-2xl bg-white/[0.045] p-4 ring-1 ring-white/10">
                    <Icon className="h-5 w-5 text-[#FFA628]" />
                    <p className="mt-3 text-sm font-semibold">{item.title}</p>
                    <p className="mt-1 text-xs leading-5 text-white/45">{item.description}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 lg:col-span-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#FFA628]"><BookOpenText className="h-5 w-5" /></div>
            <p className="mt-5 text-lg font-semibold">Hubungi INEXPORT</p>
            <p className="mt-2 text-sm leading-6 text-white/50">Konsultasi, kemitraan, atau kebutuhan sourcing dapat dibahas melalui kanal resmi berikut.</p>
            <div className="mt-6 space-y-4">
              <a href="mailto:inexport.official@gmail.com" className="flex items-start gap-3 text-sm text-white/65 hover:text-white"><Mail className="mt-0.5 h-4 w-4 text-[#FFA628]" />inexport.official@gmail.com</a>
              <a href="https://wa.me/6281387636261" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-white/65 hover:text-white"><ShieldCheck className="mt-0.5 h-4 w-4 text-[#FFA628]" />+62 813-8763-6261</a>
              <span className="flex items-start gap-3 text-sm text-white/65"><MapPin className="mt-0.5 h-4 w-4 text-[#FFA628]" />Jakarta, Indonesia</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} INEXPORT. All rights reserved.</p>
          <p>Prepare. Connect. Deal. Export.</p>
        </div>
      </div>
    </footer>
  )
}
