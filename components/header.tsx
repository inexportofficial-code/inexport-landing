"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { GoogleTranslate } from "@/components/google-translate";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    name: "Home",
    shortName: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "About Us",
    shortName: "About",
    href: "/about-us",
    icon: Info,
  },
  {
    name: "Export Academy",
    shortName: "Academy",
    href: "/export-academy",
    icon: GraduationCap,
  },
  {
    name: "Export Services",
    shortName: "Services",
    href: "/export-services",
    icon: BriefcaseBusiness,
  },
  {
    name: "Resources",
    shortName: "Resources",
    href: "/resources",
    icon: Library,
  },
  {
    name: "Partners",
    shortName: "Partners",
    href: "/partners",
    icon: Handshake,
  },
]

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/82 backdrop-blur-2xl">
      <nav className="mx-auto flex min-h-[92px] max-w-[1840px] items-center justify-between gap-4 px-5 py-5 sm:px-7 xl:px-8 2xl:min-h-[104px] 2xl:gap-7 2xl:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="group flex min-w-0 shrink-0 items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="relative flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] shadow-lg shadow-[#BC1824]/20 2xl:h-14 2xl:w-14">
            {" "}
            <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative text-sm font-black tracking-tight text-white font-heading">
              IN
            </span>
          </div>

          <div className="leading-none">
            <div className="flex items-center whitespace-nowrap">
              <span className="text-2xl font-bold font-heading text-[#BC1824] 2xl:text-[28px]">
                {" "}
                IN
              </span>
              <span className="text-2xl font-bold font-heading text-[#FFA628] 2xl:text-[28px]">
                {" "}
                EXPORT
              </span>
            </div>

            <p className="mt-1.5 hidden max-w-[240px] truncate whitespace-nowrap text-xs font-medium tracking-wide text-muted-foreground 2xl:block">
              Dari Nusantara untuk Dunia
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 min-w-0 justify-center xl:flex">
<div className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border bg-background/70 p-1.5 shadow-sm backdrop-blur-xl">
            {navigation.map((item) => {
              const active = isActiveLink(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={[
"relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-300 2xl:px-5 2xl:py-3 2xl:text-sm",                    active
                      ? "bg-[#BC1824] text-white shadow-md shadow-[#BC1824]/20"
                      : "text-foreground/65 hover:bg-muted hover:text-[#BC1824]",
                  ].join(" ")}
                >
                  <span className="hidden 2xl:inline">{item.name}</span>
                  <span className="2xl:hidden">{item.shortName}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex 2xl:gap-3">
          <ThemeToggle />
          <GoogleTranslate />

          <div className="h-6 w-px bg-border mx-1" />
            <Button ...>Book Consultation</Button>
            <Button ...>Open App</Button>
          </div>


          <Button
            variant="outline"
            size="sm"
className="h-12 whitespace-nowrap rounded-full bg-background/70 px-4 text-[13px] font-semibold shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md 2xl:px-5 2xl:text-sm"            asChild
          >
            <Link href="/contact">
              <span className="hidden 2xl:inline">Book Consultation</span>
              <span className="2xl:hidden">Consult</span>
            </Link>
          </Button>

          <Button
            size="sm"
className="gradient-primary h-12 whitespace-nowrap rounded-full border-0 px-5 text-[13px] font-semibold text-white shadow-lg shadow-[#BC1824]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#BC1824]/25 2xl:px-6 2xl:text-sm"            asChild
          >
            <a
              href="https://app.inexport.id"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hidden 2xl:inline">Open App</span>
              <span className="2xl:hidden">App</span>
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
                    Learn export, find global buyers, and manage your export
                    journey in one modern platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-1 sm:grid-cols-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActiveLink(item.href);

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
                );
              })}
            </div>

            <div className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
              <div className="flex items-center justify-center gap-3 sm:col-span-2">
                <ThemeToggle />
                <GoogleTranslate />
              </div>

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
  );
}
