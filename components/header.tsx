"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import {
  BookOpenText,
  BriefcaseBusiness,
  ExternalLink,
  GraduationCap,
  Handshake,
  Layers3,
  Menu,
  X,
} from "lucide-react"

import { GoogleTranslate } from "@/components/google-translate"
import { ThemeToggle } from "@/components/theme-toggle"

const navigation = [
  { name: "Platform", href: "/platform", icon: Layers3 },
  { name: "Export Academy", href: "/export-academy", icon: GraduationCap },
  { name: "Export Services", href: "/export-services", icon: BriefcaseBusiness },
  { name: "Insight & Berita", href: "/insight", icon: BookOpenText },
  { name: "Partners", href: "/partners", icon: Handshake },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 18)
    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })

    return () => window.removeEventListener("scroll", updateHeader)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header
      className={`site-header ${isScrolled ? "site-header--scrolled" : ""} ${
        mobileMenuOpen ? "site-header--menu-open" : ""
      }`}
    >
      <div className="site-header__surface">
        <nav className="site-header__nav" aria-label="Navigasi utama">
          <Link
            href="/"
            className="site-header__brand"
            aria-label="INEXPORT — Halaman utama"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="site-header__logo">
              <Image
                src="/inexportlogo.png"
                alt="INEXPORT"
                fill
                priority
                className="object-contain object-left"
                sizes="164px"
              />
            </span>
          </Link>

          <div className="site-header__links" aria-label="Menu utama">
            {navigation.map((item) => {
              const active = isActive(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-header__link ${active ? "site-header__link--active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>

          <div className="site-header__actions">
            <div className="site-header__utility-group">
              <ThemeToggle />
              <GoogleTranslate />
            </div>

            <Link href="/contact" className="site-header__consultation">
              Konsultasi
            </Link>

            <a
              href="https://app.inexport.id"
              target="_blank"
              rel="noopener noreferrer"
              className="site-header__platform"
            >
              <span>Buka Platform</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="site-header__mobile-actions">
            <ThemeToggle />
            <button
              type="button"
              className="site-header__menu-button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {mobileMenuOpen ? (
        <div id="mobile-navigation" className="site-header__mobile-panel">
          <div className="site-header__mobile-panel-inner">
            <div className="site-header__mobile-intro">
              <span>Explore INEXPORT</span>
              <p>Prepare, connect, negotiate, and track export progress in one journey.</p>
            </div>

            <div className="site-header__mobile-links">
              {navigation.map((item) => {
                const Icon = item.icon
                const active = isActive(item.href)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`site-header__mobile-link ${
                      active ? "site-header__mobile-link--active" : ""
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="site-header__mobile-link-icon">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>

            <div className="site-header__mobile-tools">
              <GoogleTranslate />
              <div className="site-header__mobile-ctas">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Konsultasi
                </Link>
                <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                  Buka Platform <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
