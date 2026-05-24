import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Linkedin,
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  Handshake,
  HelpCircle,
} from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us a message anytime",
    value: "hello@inexport.id",
    href: "mailto:hello@inexport.id",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri from 9am to 6pm WIB",
    value: "+62 21 1234 5678",
    href: "tel:+622112345678",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Come say hello at our office",
    value: "Jakarta, Indonesia",
    href: "#",
  },
]

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
]

const quickLinks = [
  {
    icon: MessageCircle,
    title: "General Inquiry",
    description: "Questions about our platform or services",
    href: "#contact-form",
  },
  {
    icon: Handshake,
    title: "Partnership",
    description: "Interested in becoming a partner",
    href: "/partners",
  },
  {
    icon: HelpCircle,
    title: "Support",
    description: "Need help with the platform",
    href: "#contact-form",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
            <Badge variant="secondary" className="mb-6 bg-[#BC1824]/10 text-[#BC1824]">
              Contact Us
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-heading text-balance">
              Let&apos;s Start a{" "}
              <span className="gradient-primary-text">Conversation</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              Have questions about export? Want to explore partnership opportunities? 
              We&apos;re here to help you succeed in global markets.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div id="contact-form">
                <h2 className="text-2xl font-bold text-foreground font-heading mb-2">Send us a Message</h2>
                <p className="text-muted-foreground mb-6">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>

              {/* Contact Info & Quick Links */}
              <div className="space-y-8">
                {/* Contact Information */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground font-heading mb-6">Get in Touch</h2>
                  <div className="space-y-4">
                    {contactInfo.map((info) => (
                      <Card key={info.title} className="rounded-xl border border-border/50">
                        <CardContent className="p-4">
                          <a
                            href={info.href}
                            className="flex items-start gap-4 hover:opacity-80 transition-opacity"
                          >
                            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 flex items-center justify-center flex-shrink-0">
                              <info.icon className="h-5 w-5 text-[#BC1824]" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{info.title}</h3>
                              <p className="text-sm text-muted-foreground">{info.description}</p>
                              <p className="text-sm font-medium text-[#BC1824] mt-1">{info.value}</p>
                            </div>
                          </a>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground font-heading mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-[#BC1824] hover:text-white transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground font-heading mb-4">Quick Links</h3>
                  <div className="space-y-3">
                    {quickLinks.map((link) => (
                      <a
                        key={link.title}
                        href={link.href}
                        className="flex items-center gap-3 p-3 rounded-xl border border-border/50 hover:border-[#BC1824]/30 hover:bg-muted/30 transition-all"
                      >
                        <link.icon className="h-5 w-5 text-[#FFA628]" />
                        <div>
                          <p className="font-medium text-foreground text-sm">{link.title}</p>
                          <p className="text-xs text-muted-foreground">{link.description}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Open App CTA */}
                <Card className="rounded-2xl border-0 overflow-hidden">
                  <div className="gradient-primary p-6 text-white">
                    <h3 className="text-lg font-semibold font-heading">Ready to Start Exporting?</h3>
                    <p className="mt-2 text-sm text-white/90">
                      Access our full suite of export tools and start your journey today.
                    </p>
                    <Button
                      className="mt-4 bg-white text-[#BC1824] hover:bg-white/90"
                      asChild
                    >
                      <a href="https://app.inexport.id" target="_blank" rel="noopener noreferrer">
                        Open Inexport App
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section Placeholder */}
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <Card className="rounded-2xl border border-border/50 overflow-hidden">
              <div className="aspect-[21/9] bg-muted flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                  <p className="text-muted-foreground">Jakarta, Indonesia</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Interactive map coming soon</p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
