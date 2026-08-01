import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"

const footerLinks = [
  {
    title: "Solutions",
    links: [
      { name: "Platform", href: "/platform" },
      { name: "Export Academy", href: "/export-academy" },
      { name: "Export Services", href: "/export-services" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Insight & Berita", href: "/insight" },
      { name: "Partners", href: "/partners" },
      { name: "About INEXPORT", href: "/about-us" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Resources", href: "/resources" },
      { name: "Help & Consultation", href: "/contact" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101012] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-40 h-[460px] w-[460px] rounded-full bg-[#BC1824]/18 blur-3xl" />
        <div className="absolute -bottom-44 left-1/3 h-[420px] w-[420px] rounded-full bg-[#FFA628]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex rounded-2xl bg-white px-4 py-3 shadow-xl">
              <span className="relative h-9 w-[150px] sm:w-[170px]">
                <Image src="/inexportlogo.png" alt="INEXPORT" fill className="object-contain object-left" sizes="170px" />
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
              INEXPORT connects export readiness, B2B sourcing, and deal progress in one focused journey for Indonesian suppliers and global buyers.
            </p>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[#FFA628]">Dari Nusantara untuk Dunia</p>
            <Button className="mt-7 h-11 rounded-full bg-white px-5 font-bold text-[#BC1824] hover:bg-white/90" asChild>
              <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Start on INEXPORT <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-4">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-bold text-white">{column.title}</p>
                <ul className="mt-4 space-y-3">
                  {column.links.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-white/55 transition-colors hover:text-[#FFA628]">{item.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-bold">Connect with INEXPORT</p>
            <p className="mt-3 text-sm leading-6 text-white/50">For partnerships, sourcing needs, media, or platform support.</p>
            <div className="mt-6 space-y-4">
              <a href="mailto:inexport.official@gmail.com" className="flex items-start gap-3 text-sm text-white/65 transition-colors hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFA628]" />inexport.official@gmail.com
              </a>
              <a href="https://wa.me/6281387636261" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-white/65 transition-colors hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFA628]" />+62 813-8763-6261
              </a>
              <span className="flex items-start gap-3 text-sm text-white/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFA628]" />Jakarta, Indonesia
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} INEXPORT. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>Prepare. Connect. Deal. Export.</span>
            <Link href="/studio" className="transition-colors hover:text-white/70">Content Studio</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
