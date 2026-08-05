import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

import { TikTokIcon } from "@/components/icons/tiktok-icon"
import { SOCIAL_LINKS } from "@/lib/social-links"

const footerLinks = [
  {
    title: "Solutions",
    links: [
      { name: "Platform Ekspor", href: "/platform" },
      { name: "Academy Ekspor", href: "/export-academy" },
      { name: "Layanan Pendampingan", href: "/export-services" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Artikel & Panduan", href: "/insight" },
      { name: "Mitra Ekosistem", href: "/partners" },
      { name: "Tentang INEXPORT", href: "/about-us" },
      { name: "Hubungi Tim", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Pusat Resources", href: "/resources" },
      { name: "Bantuan & Konsultasi", href: "/contact" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__ambient site-footer__ambient--red" aria-hidden="true" />
      <div className="site-footer__ambient site-footer__ambient--orange" aria-hidden="true" />
      <div className="site-footer__pattern" aria-hidden="true" />
      <div className="site-footer__orbit site-footer__orbit--one" aria-hidden="true" />
      <div className="site-footer__orbit site-footer__orbit--two" aria-hidden="true" />

      <div className="site-footer__inner">
        <div className="site-footer__topline">
          <p>
            <span aria-hidden="true" />
            From Local to Global
          </p>
          <p>Prepare. Connect. Deal. Export.</p>
        </div>

        <div className="site-footer__main">
          <div className="site-footer__brand-column">
            <Link href="/" className="site-footer__logo" aria-label="INEXPORT — Halaman utama">
              <Image
                src="/inexport-logo-white.webp"
                alt="INEXPORT"
                fill
                className="object-contain object-left"
                sizes="220px"
              />
            </Link>

            <p className="site-footer__description">
              INEXPORT connects export readiness, B2B sourcing, and deal progress in one focused
              journey for Indonesian suppliers and global buyers.
            </p>

            <div className="site-footer__socials" aria-label="Media sosial resmi INEXPORT">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram INEXPORT">
                <Instagram className="h-[18px] w-[18px]" />
                <span>Instagram</span>
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok INEXPORT">
                <TikTokIcon className="h-[18px] w-[18px]" />
                <span>TikTok</span>
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn INEXPORT">
                <Linkedin className="h-[18px] w-[18px]" />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="site-footer__brand-signature" aria-label="INEXPORT journey">
              {["Prepare", "Connect", "Deal", "Export"].map((item, index) => (
                <span key={item}>
                  <small>0{index + 1}</small>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <nav className="site-footer__navigation" aria-label="Footer navigation">
            {footerLinks.map((column) => (
              <div key={column.title} className="site-footer__link-group">
                <p>{column.title}</p>
                <ul>
                  {column.links.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href}>
                        <span>{item.name}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__contact-section">
          <div className="site-footer__contact-intro">
            <span>Connect with INEXPORT</span>
            <p>Partnerships, sourcing needs, media, and platform support.</p>
          </div>

          <div className="site-footer__contact-grid">
            <a href="mailto:contact@inexport.id" className="site-footer__contact-item">
              <span className="site-footer__contact-icon">
                <Mail className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>
                <small>Email</small>
                contact@inexport.id
              </span>
              <ArrowUpRight className="site-footer__contact-arrow h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="https://wa.me/6285110550616"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__contact-item"
            >
              <span className="site-footer__contact-icon">
                <Phone className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>
                <small>WhatsApp</small>
                +62 851 1055 0616
              </span>
              <ArrowUpRight className="site-footer__contact-arrow h-4 w-4" aria-hidden="true" />
            </a>

            <div className="site-footer__contact-item">
              <span className="site-footer__contact-icon">
                <MapPin className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>
                <small>Location</small>
                Jakarta, Indonesia
              </span>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} INEXPORT. All rights reserved.</p>
          <div>
            <span>Dari Nusantara untuk Dunia</span>
            <Link href="/studio">Content Studio</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
