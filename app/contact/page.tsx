import Link from "next/link"
import type { ElementType } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Handshake,
  HelpCircle,
  ImageIcon,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Twitter,
  Youtube,
  Clock3,
  Video,
} from "lucide-react"

const contactItems = [
  {
    icon: Mail,
    title: "Email",
    desc: "Send us your inquiry anytime",
    value: "hello@inexport.id",
    href: "mailto:hello@inexport.id",
  },
  {
    icon: Phone,
    title: "Phone",
    desc: "Mon - Fri, 09.00 - 18.00 WIB",
    value: "+62 21 1234 5678",
    href: "tel:+622112345678",
  },
  {
    icon: MapPin,
    title: "Office",
    desc: "Our operational base",
    value: "Jakarta, Indonesia",
    href: "#office-map",
  },
]

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

const inquiryItems = [
  {
    icon: MessageCircle,
    title: "General Inquiry",
    text: "For platform, export, and business questions.",
  },
  {
    icon: Calendar,
    title: "Book Consultation",
    text: "Discuss export readiness and opportunities.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    text: "For universities, mentors, and communities.",
  },
]

const quickFaq = [
  {
    q: "Can I ask about export consultation?",
    a: "Yes, you can use this page to request export consultation and our team will follow up.",
  },
  {
    q: "Can organizations partner with INEXPORT?",
    a: "Yes, we are open to collaboration with institutions, mentors, communities, and business partners.",
  },
  {
    q: "Is this only for experienced exporters?",
    a: "No. INEXPORT is also designed for beginners and MSMEs that are starting from zero.",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-160px] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--border))_1px,transparent_0)] bg-[size:34px_34px] opacity-30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="text-center lg:col-span-6 lg:text-left">
                <Badge
                  variant="secondary"
                  className="mb-6 rounded-full border border-[#BC1824]/10 bg-[#BC1824]/10 px-4 py-1.5 text-[#BC1824]"
                >
                  <Sparkles className="mr-2 h-3.5 w-3.5" />
                  Contact INEXPORT
                </Badge>

                <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:mx-0 lg:text-6xl font-heading text-balance">
                  Let&apos;s Talk About Your{" "}
                  <span className="gradient-primary-text">Export Journey</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0 text-pretty">
                  Punya pertanyaan tentang ekspor, buyer global, partnership, atau
                  penggunaan platform INEXPORT? Hubungi tim kami dan mulai langkah
                  berikutnya menuju pasar global.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  {["Export consultation", "Partnership inquiry", "Platform support"].map(
                    (item) => (
                      <div
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#BC1824]" />
                        {item}
                      </div>
                    )
                  )}
                </div>

                <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                  <Button
                    size="lg"
                    className="gradient-primary h-12 rounded-full border-0 px-6 font-semibold text-white"
                    asChild
                  >
                    <Link href="#contact-section">
                      Send Message
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 rounded-full bg-background/70 px-6 font-semibold"
                    asChild
                  >
                    <a
                      href="https://app.inexport.id"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Inexport App
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* HERO VISUAL */}
              <div className="relative lg:col-span-6">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#BC1824]/15 via-[#FFA628]/10 to-transparent blur-3xl" />

                <div className="relative overflow-hidden rounded-[2rem] border bg-background/80 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
                  <div className="mb-4 flex items-center justify-between rounded-2xl border bg-muted/40 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#E86C6C]" />
                      <span className="h-3 w-3 rounded-full bg-[#FFA628]" />
                      <span className="h-3 w-3 rounded-full bg-emerald-400" />
                    </div>

                    <div className="hidden rounded-full bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground sm:block">
                      inexport.id/contact
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Secure
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#BC1824] via-[#D9362E] to-[#FFA628] p-8 text-white">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative">
                      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 ring-1 ring-white/15">
                        <Send className="h-3.5 w-3.5" />
                        Contact Workspace
                      </div>

                      <h2 className="max-w-md text-3xl font-bold tracking-tight font-heading">
                        Talk to the right team, faster and more clearly.
                      </h2>

                      <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                        This area can also be replaced with office photos, support team
                        photos, consultation visuals, or short company video footage.
                      </p>

                      <div className="mt-8 grid gap-3 sm:grid-cols-3">
                        <MiniStat value="24h" label="Response" />
                        <MiniStat value="WIB" label="Timezone" />
                        <MiniStat value="360°" label="Support" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INQUIRY SHORTCUTS */}
        <section className="py-14 sm:py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-4 md:grid-cols-3">
              {inquiryItems.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="border-b border-border/70 pb-4 md:border-b-0 md:border-r md:pr-6 last:border-r-0"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground font-heading">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* MAIN CONTACT SECTION */}
        <section
          id="contact-section"
          className="relative overflow-hidden py-16 sm:py-24 bg-muted/30"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-[#FFA628]/15 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#BC1824]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* LEFT - FORM */}
              <div className="lg:col-span-7">
                <div className="rounded-[2rem] border bg-background px-6 py-7 shadow-sm sm:px-8 sm:py-8">
                  <div className="max-w-2xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                      <Send className="h-3.5 w-3.5 text-[#BC1824]" />
                      Send Message
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-foreground font-heading">
                      Tell us what you need
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                      Isi form di bawah untuk konsultasi ekspor, pertanyaan platform,
                      kerja sama partner, atau kebutuhan support lainnya.
                    </p>
                  </div>

                  <form className="mt-10">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field
                        label="Name"
                        required
                        input={
                          <input
                            type="text"
                            placeholder="Your full name"
                            className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-[#BC1824]/40"
                          />
                        }
                      />

                      <Field
                        label="Email"
                        required
                        input={
                          <input
                            type="email"
                            placeholder="you@company.com"
                            className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-[#BC1824]/40"
                          />
                        }
                      />

                      <Field
                        label="Company"
                        input={
                          <input
                            type="text"
                            placeholder="Your company name"
                            className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-[#BC1824]/40"
                          />
                        }
                      />

                      <Field
                        label="Inquiry Type"
                        required
                        input={
                          <select className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-[#BC1824]/40">
                            <option>Select inquiry type</option>
                            <option>General Inquiry</option>
                            <option>Export Consultation</option>
                            <option>Partnership</option>
                            <option>Platform Support</option>
                          </select>
                        }
                      />
                    </div>

                    <div className="mt-6">
                      <Field
                        label="Message"
                        required
                        input={
                          <textarea
                            placeholder="Tell us about your export journey or how we can help..."
                            rows={6}
                            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-[#BC1824]/40"
                          />
                        }
                      />
                    </div>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-6 text-muted-foreground">
                        By sending this form, you agree to be contacted by the INEXPORT team.
                      </p>

                      <Button
                        type="submit"
                        className="gradient-primary h-12 rounded-full px-8 font-semibold text-white"
                      >
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                </div>
              </div>

              {/* RIGHT - CLEAN INFO PANEL */}
              <div className="lg:col-span-5">
                <div className="rounded-[2rem] border bg-background px-6 py-7 shadow-sm sm:px-7 sm:py-8">
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
                      <ShieldCheck className="h-6 w-6" />
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight text-foreground font-heading">
                      We&apos;ll guide your next export step.
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      Tim kami siap membantu kebutuhan inquiry awal, konsultasi ekspor,
                      partnership, hingga penggunaan platform INEXPORT.
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-3">
                    <StatBox value="24h" label="Response" />
                    <StatBox value="WIB" label="Timezone" />
                    <StatBox value="360°" label="Support" />
                  </div>

                  <div className="mt-8 divide-y divide-border">
                    {contactItems.map((item) => (
                      <ContactRow key={item.title} {...item} />
                    ))}
                  </div>

                  <div className="mt-8 border-t border-border pt-8">
                    <p className="text-sm font-semibold text-foreground">
                      Follow INEXPORT
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {socials.map((item) => {
                        const Icon = item.icon
                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            aria-label={item.label}
                            className="flex h-11 w-11 items-center justify-center rounded-xl border bg-background text-muted-foreground transition-all duration-300 hover:border-[#BC1824]/30 hover:bg-[#BC1824] hover:text-white"
                          >
                            <Icon className="h-4 w-4" />
                          </Link>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-border pt-8">
                    <div className="flex items-start gap-3">
                      <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#BC1824]" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Business Hours
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          Monday - Friday, 09.00 - 18.00 WIB
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAP + MEDIA PLACEHOLDER */}
        <section
          id="office-map"
          className="py-16 sm:py-20 bg-background"
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="h-full rounded-[2rem] border bg-muted/30 p-5">
                  <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[1.5rem] border border-dashed bg-background px-6 text-center">
                    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#BC1824] to-[#FFA628] text-white">
                      <MapPin className="h-10 w-10" />
                    </div>

                    <h3 className="text-2xl font-semibold text-foreground font-heading">
                      Google Map / Office Location Placeholder
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                      Bisa diganti dengan embed Google Maps, foto kantor, atau dokumentasi lokasi kegiatan INEXPORT.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-5">
                <SimpleMedia
                  icon={ImageIcon}
                  title="Office or Team Photo"
                  description="Tempat untuk foto tim support, suasana kantor, atau meeting consultation."
                />
                <SimpleMedia
                  icon={Video}
                  title="Support or Consultation Video"
                  description="Tempat untuk video intro, onboarding platform, atau penjelasan layanan."
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-20 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Quick FAQ"
              title="A Few Helpful Answers"
              description="Pertanyaan singkat yang sering ditanyakan sebelum menghubungi tim INEXPORT."
            />

            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
              {quickFaq.map((item) => (
                <div
                  key={item.q}
                  className="border-t border-[#BC1824]/20 bg-background px-1 pt-5"
                >
                  <h3 className="text-base font-semibold text-foreground font-heading">
                    {item.q}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function Field({
  label,
  required,
  input,
}: {
  label: string
  required?: boolean
  input: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">
        {label} {required && <span className="text-[#BC1824]">*</span>}
      </span>
      {input}
    </label>
  )
}

function MiniStat({
  value,
  label,
}: {
  value: string
  label: string
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
      <p className="text-xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs text-white/65">{label}</p>
    </div>
  )
}

function StatBox({
  value,
  label,
}: {
  value: string
  label: string
}) {
  return (
    <div className="rounded-xl border bg-muted/30 px-4 py-4">
      <p className="text-xl font-bold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

function ContactRow({
  icon: Icon,
  title,
  desc,
  value,
  href,
}: {
  icon: ElementType
  title: string
  desc: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-start gap-4 py-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
        <p className="mt-2 text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return <a href={href}>{content}</a>
  }

  return content
}

function SimpleMedia({
  icon: Icon,
  title,
  description,
}: {
  icon: ElementType
  title: string
  description: string
}) {
  return (
    <div className="rounded-[1.5rem] border bg-background p-5 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BC1824]/10 text-[#BC1824]">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-lg font-semibold text-foreground font-heading">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}