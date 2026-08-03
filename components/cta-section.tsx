import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CTASection({
  title = "Ready to move from local potential to global opportunity?",
  description = "Daftar sebagai supplier atau buyer, lengkapi profil, dan mulai gunakan workspace yang sesuai dengan kebutuhan bisnis Anda.",
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="site-cta" aria-labelledby="site-cta-title">
      <div className="site-cta__glow site-cta__glow--red" aria-hidden="true" />
      <div className="site-cta__glow site-cta__glow--orange" aria-hidden="true" />
      <div className="site-cta__pattern" aria-hidden="true" />

      <div className="site-cta__inner">
        <div className="site-cta__copy">
          <p className="site-cta__eyebrow">Dari Nusantara untuk Dunia</p>
          <h2 id="site-cta-title">{title}</h2>
          <p className="site-cta__description">{description}</p>
        </div>

        <div className="site-cta__side">
          <div className="site-cta__journey">
            <p>One connected export journey</p>
            <div>
              {[
                ["01", "Prepare"],
                ["02", "Connect"],
                ["03", "Deal"],
                ["04", "Export"],
              ].map(([number, label]) => (
                <span key={number}>
                  <small>{number}</small>
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="site-cta__actions">
            <Button size="lg" className="site-cta__primary" asChild>
              <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Buka Platform <ExternalLink className="h-4 w-4" />
              </a>
            </Button>

            <Button size="lg" variant="outline" className="site-cta__secondary" asChild>
              <Link href="/platform">
                Pelajari Platform <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
