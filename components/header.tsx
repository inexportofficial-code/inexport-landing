"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  Menu,
  X,
  ExternalLink,
  Home,
  Info,
  GraduationCap,
  BriefcaseBusiness,
  Library,
  Handshake,
  Mail,
  Sparkles,
  ShieldCheck,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "About Us",
    href: "/about-us",
    icon: Info,
  },
  {
    name: "Export Academy",
    href: "/export-academy",
    icon: GraduationCap,
  },
  {
    name: "Export Services",
    href: "/export-services",
    icon: BriefcaseBusiness,
  },
  {
    name: "Resources",
    href: "/resources",
    icon: Library,
  },
  {
    name: "Partners",
    href: "/partners",
    icon: Handshake,
  },
  {
    name: "Contact",
    href: "/contact",
    icon: Mail,
  },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-4 py-4 sm:px-6 xl:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] shadow-lg shadow-[#BC1824]/20">
            <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative text-sm font-black tracking-tight text-white font-heading">
              IN
            </span>
          </div>

          <div className="leading-none">
            <div className="flex items-center whitespace-nowrap">
              <span className="text-2xl font-bold font-heading text-[#BC1824]">
                IN
              </span>
              <span className="text-2xl font-bold font-heading text-[#FFA628]">
                EXPORT
              </span>
            </div>
            <p className="mt-1 hidden whitespace-nowrap text-[11px] font-medium tracking-wide text-muted-foreground sm:block">
              Dari Nusantara untuk Dunia
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden min-w-0 flex-1 justify-center xl:flex">
          <div className="flex max-w-full items-center gap-1 overflow-hidden rounded-full border bg-background/70 p-1 shadow-sm backdrop-blur-xl">
            {navigation.map((item) => {
              const active = isActiveLink(item.href)

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={[
                    "relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
                    active
                      ? "bg-[#BC1824] text-white shadow-md shadow-[#BC1824]/20"
                      : "text-foreground/65 hover:bg-muted hover:text-[#BC1824]",
                  ].join(" ")}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Button
            variant="outline"
            size="sm"
            className="h-10 whitespace-nowrap rounded-full bg-background/70 px-4 font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            asChild
          >
            <Link href="/contact">Book Consultation</Link>
          </Button>

          <Button
            size="sm"
            className="gradient-primary h-10 whitespace-nowrap rounded-full border-0 px-5 font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#BC1824]/25"
            asChild
          >
            <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
              Open App
              <ExternalLink className="ml-2 h-3.5 w-3.5" />
            </a>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-background/70 text-foreground shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-muted xl:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile / Tablet Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background/95 px-4 pb-5 pt-3 shadow-2xl backdrop-blur-2xl xl:hidden">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 overflow-hidden rounded-3xl border bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-5 text-white shadow-lg shadow-[#BC1824]/15">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/15">
                  <Sparkles className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    INEXPORT Digital Platform
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/75">
                    Learn export, find global buyers, and manage your export journey in one modern platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-1 sm:grid-cols-2">
              {navigation.map((item) => {
                const Icon = item.icon
                const active = isActiveLink(item.href)

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={[
                      "group flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-medium transition-all duration-300",
                      active
                        ? "bg-[#BC1824]/10 text-[#BC1824]"
                        : "text-foreground/75 hover:bg-muted hover:text-[#BC1824]",
                    ].join(" ")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={[
                          "flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300",
                          active
                            ? "border-[#BC1824]/20 bg-[#BC1824]/10 text-[#BC1824]"
                            : "bg-background text-muted-foreground group-hover:text-[#BC1824]",
                        ].join(" ")}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      {item.name}
                    </span>

                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#BC1824]" />
                  </Link>
                )
              })}
            </div>

            <div className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
              <Button
                variant="outline"
                size="lg"
                asChild
                className="h-12 w-full rounded-full bg-background/70 font-semibold shadow-sm backdrop-blur-xl"
              >
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Book Consultation
                </Link>
              </Button>

              <Button
                size="lg"
                className="gradient-primary h-12 w-full rounded-full border-0 font-semibold text-white shadow-lg shadow-[#BC1824]/20"
                asChild
              >
                <a
                  href="https://app.inexport.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Open Inexport App
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Secure digital export platform
            </div>
          </div>
        </div>
      )}
    </header>
  )
}