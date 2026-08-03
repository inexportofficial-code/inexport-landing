import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CTASection({
  title = "Mulai perjalanan ekspor yang lebih terarah bersama INEXPORT",
  description = "Pilih peran Anda, lengkapi profil, dan gunakan workspace yang sesuai untuk memulai kesiapan ekspor atau kebutuhan sourcing.",
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#101012] px-6 py-12 text-white shadow-2xl sm:px-10 lg:px-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#FFA628]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#BC1824]/30 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFA628]">Dari Nusantara untuk Dunia</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
              <p className="mt-4 text-base leading-7 text-white/65">{description}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button size="lg" className="rounded-full bg-white px-6 text-[#BC1824] hover:bg-white/90" asChild>
                <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">Buka Platform <ExternalLink className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-white/20 bg-white/10 px-6 text-white hover:bg-white/15 hover:text-white" asChild>
                <Link href="/platform">Pelajari Platform <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
