import Link from "next/link"
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = {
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
  social: [
    { name: "LinkedIn", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "YouTube", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#18181B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold font-heading text-[#BC1824]">IN</span>
              <span className="text-2xl font-bold font-heading text-[#FFA628]">EXPORT</span>
            </Link>
            <p className="mt-4 text-sm text-neutral-400 max-w-xs">
              Dari Nusantara untuk Dunia. Ekosistem digital ekspor yang membantu produk Indonesia go global.
            </p>
            <Button size="sm" className="mt-6 gradient-primary text-white border-0" asChild>
              <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                Open Inexport App
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </a>
            </Button>

            {/* Contact Info */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <Mail className="h-4 w-4" />
                <span>hello@inexport.id</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <Phone className="h-4 w-4" />
                <span>+62 21 1234 5678</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-neutral-400">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Platform</h3>
            <ul className="mt-4 space-y-3">
              {navigation.platform.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold text-white">Social</h3>
            <ul className="mt-4 space-y-3">
              {navigation.social.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-neutral-800 pt-8">
          <p className="text-center text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} INEXPORT. All rights reserved. Made with pride in Indonesia.
          </p>
        </div>
      </div>
    </footer>
  )
}
