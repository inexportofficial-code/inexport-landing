import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Truck,
  Building,
  Users,
  GraduationCap,
  CheckCircle,
  ArrowRight,
  Handshake,
  Globe,
} from "lucide-react"

const partnerCategories = [
  {
    icon: Truck,
    title: "Logistics Partners",
    description: "Trusted shipping and freight forwarding companies for seamless international delivery.",
    partners: ["JNE Logistics", "Pos Indonesia", "DB Schenker", "DHL Express"],
  },
  {
    icon: Building,
    title: "Government Programs",
    description: "Collaboration with government agencies to support Indonesian exporters.",
    partners: ["Kemendag RI", "BKPM", "KADIN Indonesia", "LPEI"],
  },
  {
    icon: Users,
    title: "Trade Organizations",
    description: "Partnership with trade associations and export communities.",
    partners: ["APINDO", "GAPMMI", "ASITA", "GPEI"],
  },
  {
    icon: GraduationCap,
    title: "University & Business Collaboration",
    description: "Academic partnerships for research, training, and talent development.",
    partners: ["Universitas Trisakti", "ITB", "UI", "UGM"],
  },
]

const featuredPartners = [
  {
    name: "Universitas Trisakti",
    type: "Academic Partner",
    description: "Strategic partnership for export education curriculum development and research collaboration.",
    benefits: [
      "Joint certification programs",
      "Student internship opportunities",
      "Research collaboration",
      "Export training workshops",
    ],
  },
  {
    name: "PT Tartaruga Logistics",
    type: "Logistics Partner",
    description: "Premier logistics partner providing end-to-end shipping solutions for Indonesian exporters.",
    benefits: [
      "Discounted shipping rates",
      "Priority handling",
      "Real-time tracking",
      "Customs clearance support",
    ],
  },
]

const partnershipBenefits = [
  {
    icon: Globe,
    title: "Extended Reach",
    description: "Access to a wider network of exporters and international buyers.",
  },
  {
    icon: Handshake,
    title: "Co-branding Opportunities",
    description: "Joint marketing and promotional activities.",
  },
  {
    icon: Users,
    title: "Community Access",
    description: "Connect with our growing community of Indonesian exporters.",
  },
  {
    icon: Building,
    title: "Platform Integration",
    description: "Integrate your services with our export platform.",
  },
]

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
            <Badge variant="secondary" className="mb-6 bg-[#BC1824]/10 text-[#BC1824]">
              Partners
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-heading text-balance">
              Building a Stronger{" "}
              <span className="gradient-primary-text">Export Ecosystem</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              We collaborate with leading organizations to provide comprehensive support 
              for Indonesian businesses going global.
            </p>
            <Button size="lg" className="mt-8 gradient-primary text-white border-0" asChild>
              <Link href="#become-partner">
                Become a Partner
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Partner Categories */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Partners"
              title="Partner Network"
              description="Collaborating with industry leaders across various sectors."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {partnerCategories.map((category) => (
                <Card
                  key={category.title}
                  className="rounded-2xl border border-border/50 hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#BC1824]/10 to-[#FFA628]/10 flex items-center justify-center flex-shrink-0">
                        <category.icon className="h-6 w-6 text-[#BC1824]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground font-heading">{category.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {category.partners.map((partner) => (
                            <Badge key={partner} variant="secondary" className="text-xs">
                              {partner}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Partners */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Featured"
              title="Strategic Partnerships"
              description="Highlighting our key partnerships driving export success."
            />

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPartners.map((partner) => (
                <Card
                  key={partner.name}
                  className="rounded-2xl border border-border/50 overflow-hidden"
                >
                  <div className="h-2 gradient-primary" />
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground font-heading">{partner.name}</h3>
                        <Badge variant="secondary" className="mt-1 bg-[#FFA628]/10 text-[#FFA628]">
                          {partner.type}
                        </Badge>
                      </div>
                      <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center text-2xl font-bold text-muted-foreground font-heading">
                        {partner.name.charAt(0)}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{partner.description}</p>
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-medium text-foreground">Partnership Benefits:</p>
                      {partner.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-[#FFA628] flex-shrink-0" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Become a Partner */}
        <section id="become-partner" className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionHeading
                  badge="Join Us"
                  title="Become a Partner"
                  description="Join our ecosystem and help Indonesian businesses succeed in global markets."
                  centered={false}
                />

                <div className="mt-8 space-y-4">
                  {partnershipBenefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="flex items-start gap-4 p-4 rounded-xl bg-muted/50"
                    >
                      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center text-white flex-shrink-0">
                        <benefit.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground font-heading">{benefit.title}</h3>
                        <p className="text-sm text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button size="lg" className="mt-8 gradient-primary text-white border-0" asChild>
                  <Link href="/contact">
                    Apply for Partnership
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              {/* Partnership Types */}
              <Card className="rounded-2xl border border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground font-heading mb-4">Partnership Types</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Logistics Partner",
                        description: "Shipping, freight forwarding, and warehousing services.",
                      },
                      {
                        title: "Technology Partner",
                        description: "Platform integrations and tech solutions.",
                      },
                      {
                        title: "Academic Partner",
                        description: "Universities and training institutions.",
                      },
                      {
                        title: "Financial Partner",
                        description: "Export financing and insurance services.",
                      },
                      {
                        title: "Content Partner",
                        description: "Export content creation and education.",
                      },
                    ].map((type) => (
                      <div
                        key={type.title}
                        className="p-4 rounded-xl border border-border/50 hover:border-[#BC1824]/30 transition-colors"
                      >
                        <h4 className="font-medium text-foreground">{type.title}</h4>
                        <p className="text-sm text-muted-foreground">{type.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          title="Ready to Partner with Us?"
          subtitle="Let us discuss how we can create value together for Indonesian exporters."
          primaryAction={{ label: "Contact Partnership Team", href: "/contact" }}
          showAppButton={false}
        />
      </main>
      <Footer />
    </div>
  )
}
