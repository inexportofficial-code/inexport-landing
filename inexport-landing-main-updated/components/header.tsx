"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  BookOpenText,
  BriefcaseBusiness,
  ExternalLink,
  GraduationCap,
  Handshake,
  Home,
  Info,
  Layers3,
  Library,
  Menu,
  X,
} from "lucide-react"

import { GoogleTranslate } from "@/components/google-translate"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", shortName: "Home", href: "/", icon: Home },
  { name: "Platform", shortName: "Platform", href: "/platform", icon: Layers3 },
  { name: "Export Academy", shortName: "Academy", href: "/export-academy", icon: GraduationCap },
  { name: "Export Services", shortName: "Services", href: "/export-services", icon: BriefcaseBusiness },
  { name: "Resources", shortName: "Resources", href: "/resources", icon: Library },
  { name: "Insight & Berita", shortName: "Insight", href: "/insight", icon: BookOpenText },
  { name: "Partners", shortName: "Partners", href: "/partners", icon: Handshake },
  { name: "About Us", shortName: "About", href: "/about-us", icon: Info },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActiveLink = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/85 backdrop-blur-2xl">
      <nav className="mx-auto flex min-h-[84px] max-w-[1840px] items-center justify-between gap-4 px-4 py-4 sm:px-7 xl:px-8 2xl:px-12">
        <Link href="/" className="group flex shrink-0 items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
          <div className="relative h-11 w-[145px] shrink-0 transition-transform duration-300 group-hover:scale-[1.02] sm:w-[165px]">
            <Image src="/inexportlogo.png" alt="INEXPORT" fill className="object-contain" sizes="165px" priority />
          </div>
          <span className="hidden border-l border-border pl-3 text-[10px] font-bold uppercase leading-4 tracking-[0.16em] text-muted-foreground 2xl:block">
            From Local<br />to Global
          </span>
        </Link>

        <div className="hidden flex-1 items-center justify-center xl:flex">
          <div className="flex items-center gap-0.5 rounded-full border bg-background/75 p-1.5 shadow-sm backdrop-blur-xl">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold transition-all duration-300 2xl:px-3.5 2xl:text-[12px] ${
                  isActiveLink(item.href)
                    ? "bg-[#BC1824] text-white shadow-md shadow-[#BC1824]/20"
                    : "text-foreground/65 hover:bg-muted hover:text-[#BC1824]"
                }`}
              >
                <span className="hidden 2xl:inline">{item.name}</span>
                <span className="2xl:hidden">{item.shortName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <ThemeToggle />
          <GoogleTranslate />
          <div className="mx-1 h-6 w-px bg-border/60" />
          <Button variant="outline" size="sm" className="h-10 rounded-full px-4 text-xs font-semibold" asChild>
            <Link href="/contact">Konsultasi</Link>
          </Button>
          <Button size="sm" className="gradient-primary h-10 rounded-full border-0 px-4 text-xs font-semibold text-white" asChild>
            <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
              Buka Platform <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border bg-background/70 shadow-sm"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen ? (
        <div id="mobile-navigation" className="border-t border-border/40 bg-background/96 px-4 pb-5 pt-3 shadow-2xl backdrop-blur-2xl xl:hidden">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 rounded-3xl bg-gradient-to-br from-[#BC1824] via-[#d9362e] to-[#FFA628] p-5 text-white shadow-lg">
              <p className="text-sm font-bold">INEXPORT Export Enablement Platform</p>
              <p className="mt-1.5 text-xs leading-5 text-white/80">
                Persiapkan bisnis, temukan supplier atau peluang buyer, lalu kelola RFQ, negosiasi, dokumen, dan progres ekspor dalam satu platform.
              </p>
            </div>
            <div className="grid gap-1 sm:grid-cols-2">
              {navigation.map((item) => {
                const Icon = item.icon
                const active = isActiveLink(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-colors ${
                      active ? "bg-[#BC1824]/10 text-[#BC1824]" : "text-foreground/75 hover:bg-muted"
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border bg-background">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.name}
                  </Link>
                )
              })}
            </div>
            <div className="mt-5 space-y-3 border-t border-border pt-5">
              <div className="flex items-center justify-center rounded-2xl border px-4 py-2.5"><GoogleTranslate /></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button variant="outline" size="lg" className="rounded-full" asChild>
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Konsultasi</Link>
                </Button>
                <Button size="lg" className="gradient-primary rounded-full border-0 text-white" asChild>
                  <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">Buka Platform <ExternalLink className="ml-2 h-4 w-4" /></a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
