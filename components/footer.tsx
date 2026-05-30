import Link from "next/link"
import type { ElementType } from "react"
import {
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Sparkles,
  Linkedin,
  Instagram,
  Youtube,
  Twitter,
  CheckCircle2,
  Send,
  BookOpen,
  Users,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = {
  platform: [
    { name: "Export Academy", href: "/export-academy" },
    { name: "Export Services", href: "/export-services" },
    { name: "Resources", href: "/resources" },
    { name: "Partners", href: "/partners" },
  ],
  company: [
    { name: "About Us", href: "/about-us" },
    { name: "Contact", href: "/contact" },
    { name: "Careers", href: "#" },
    { name: "Press", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
}

const socialLinks = [
  { name: "LinkedIn", href: "#", icon: Linkedin },
  { name: "Instagram", href: "#", icon: Instagram },
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "YouTube", href: "#", icon: Youtube },
]

const highlights = [
  {
    icon: BookOpen,
    title: "Learn Export",
    description: "Structured export education.",
  },
  {
    icon: Users,
    title: "Find Buyers",
    description: "Connect with global buyers.",
  },
  {
    icon: FileText,
    title: "Prepare Documents",
    description: "Manage export readiness.",
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101012] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-260px] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#BC1824]/20 blur-3xl" />
        <div className="absolute -right-40 top-20 h-[460px] w-[460px] rounded-full bg-[#FFA628]/14 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[460px] w-[460px] rounded-full bg-[#BC1824]/14 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.58)_78%)]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        {/* Top CTA */}
        <div className="mb-10 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] shadow-2xl shadow-black/10 backdrop-blur-2xl">
          <div className="relative p-6 sm:p-8">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#FFA628]/20 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-[#BC1824]/20 blur-3xl" />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] shadow-lg shadow-[#BC1824]/20">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl font-heading">
                    Ready to take Indonesian products global?
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">
                    Start learning export, connect with buyers, and manage your export journey through the INEXPORT digital platform.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <Button
                  size="lg"
                  className="h-12 rounded-full bg-white px-6 font-semibold text-[#BC1824] shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90"
                  asChild
                >
                  <Link href="/contact">
                    Book Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/20 bg-white/10 px-6 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
                  asChild
                >
                  <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                    Open Inexport App
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Brand Card */}
          <div className="lg:col-span-4">
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/10 backdrop-blur-2xl sm:p-7">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#FFA628]/15 blur-3xl" />

              <div className="relative">
                <Link href="/" className="group inline-flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] shadow-lg shadow-[#BC1824]/20 transition-transform duration-300 group-hover:scale-105">
                    <span className="text-sm font-black tracking-tight text-white font-heading">
                      IN
                    </span>
                  </div>

                  <div className="leading-none">
                    <div className="flex items-center whitespace-nowrap">
                      <span className="text-2xl font-bold font-heading text-[#FF4B4B]">
                        IN
                      </span>
                      <span className="text-2xl font-bold font-heading text-[#FFA628]">
                        EXPORT
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium tracking-wide text-white/50">
                      Dari Nusantara untuk Dunia
                    </p>
                  </div>
                </Link>

                <p className="mt-6 text-sm leading-7 text-white/60">
                  Ekosistem digital ekspor yang membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, menemukan buyer global, membaca peluang pasar, dan mengelola proses ekspor secara digital.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Beginner friendly export learning",
                    "Global buyer matching support",
                    "Digital end-to-end export tools",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-white/65"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFA628]" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-3 gap-3">
                  <FooterMiniStat value="360°" label="Ecosystem" />
                  <FooterMiniStat value="24/7" label="AI Support" />
                  <FooterMiniStat value="Global" label="Access" />
                </div>
              </div>
            </div>
          </div>

          {/* Links Panel */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-xl shadow-black/10 backdrop-blur-2xl sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-white font-heading">
                    Explore INEXPORT
                  </p>
                  <p className="mt-1 text-sm text-white/50">
                    Navigate platform, company, and legal pages.
                  </p>
                </div>

                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#FFA628] ring-1 ring-white/10 sm:flex">
                  <Globe2 className="h-5 w-5" />
                </div>
              </div>

              <div className="grid gap-8 sm:grid-cols-3">
                <FooterColumn title="Platform" items={footerLinks.platform} />
                <FooterColumn title="Company" items={footerLinks.company} />
                <FooterColumn title="Legal" items={footerLinks.legal} />
              </div>

              <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 md:grid-cols-3">
                {highlights.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white/[0.045] p-4 ring-1 ring-white/10"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#FFA628]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/45">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Contact Panel */}
          <div className="lg:col-span-3">
            <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/10 backdrop-blur-2xl sm:p-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/70 ring-1 ring-white/10">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Contact & Support
              </div>

              <div className="space-y-3">
                <FooterContactItem
                  icon={Mail}
                  label="Email"
                  value="inexport.official@gmail.com"
                  href="mailto:inexport.official@gmail.com"
                />
                <FooterContactItem
                  icon={Phone}
                  label="Phone"
                  value="+62 813-8763-6261"
                  href="tel:+6281387636261"
                />
                <FooterContactItem
                  icon={MapPin}
                  label="Location"
                  value="Jakarta, Indonesia"
                />
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-sm font-semibold text-white">
                  Follow INEXPORT
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {socialLinks.map((item) => {
                    const Icon = item.icon

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        aria-label={item.name}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white/60 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#BC1824]"
                      >
                        <Icon className="h-4 w-4" />
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#BC1824] to-[#FFA628] p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/15">
                  <Send className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-white">
                  Export insights update
                </p>
                <p className="mt-1 text-xs leading-5 text-white/75">
                  Get export tips, market insights, and platform updates.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <p className="text-sm text-white/45">
              © {new Date().getFullYear()} INEXPORT. All rights reserved. Made with pride in Indonesia.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-white/45 md:justify-end">
              <Link href="#" className="transition-colors hover:text-white">
                Privacy
              </Link>
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <Link href="#" className="transition-colors hover:text-white">
                Terms
              </Link>
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <a
                href="https://app.inexport.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                app.inexport.id
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterMiniStat({
  value,
  label,
}: {
  value: string
  label: string
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
      <p className="text-lg font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-white/45">{label}</p>
    </div>
  )
}

function FooterColumn({
  title,
  items,
}: {
  title: string
  items: {
    name: string
    href: string
  }[]
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className="inline-flex text-sm leading-6 text-white/55 transition-colors hover:text-white"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FooterContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ElementType
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="group flex items-center gap-3 rounded-2xl bg-white/[0.055] p-3 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/[0.08]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFA628] transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-white/40">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-white/70">
          {value}
        </p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    )
  }

  return content
}
