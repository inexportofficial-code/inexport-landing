import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardMockup } from "@/components/dashboard-mockup"
import { ArrowRight, ExternalLink, BookOpen, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#BC1824]/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-[#FFA628]/5 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6 bg-[#BC1824]/10 text-[#BC1824] hover:bg-[#BC1824]/20 px-4 py-1.5">
            Dari Nusantara untuk Dunia
          </Badge>

          {/* Headline */}
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-heading text-balance">
            Bawa Produk Lokal Indonesia ke{" "}
            <span className="gradient-primary-text">Pasar Global</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            INEXPORT membantu pelaku usaha, UMKM, dan eksportir pemula belajar ekspor, 
            menemukan buyer global, membaca peluang pasar, dan mengelola proses ekspor secara digital.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gradient-primary text-white border-0 font-semibold" asChild>
              <Link href="/export-academy">
                <BookOpen className="mr-2 h-4 w-4" />
                Start Learning Export
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="font-semibold" asChild>
              <Link href="/export-services">
                <Users className="mr-2 h-4 w-4" />
                Find Global Buyers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="font-semibold text-[#BC1824] hover:text-[#BC1824] hover:bg-[#BC1824]/10" asChild>
              <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Open Inexport App
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        {/* Dashboard Mockup */}
        <div className="mt-16">
          <DashboardMockup />
        </div>
      </div>
    </section>
  )
}
