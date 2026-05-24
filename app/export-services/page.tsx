import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Users,
  MessageSquare,
  FileText,
  Truck,
  CheckCircle,
  ArrowRight,
  Globe,
  Shield,
  Clock,
  Headphones,
} from "lucide-react"

const services = [
  {
    icon: Users,
    title: "Buyer Matching",
    description: "Connect with verified international buyers actively looking for Indonesian products. Our AI-powered matching system finds the best fit for your business.",
    features: [
      "AI-powered buyer recommendations",
      "Verified buyer profiles",
      "Direct messaging platform",
      "Deal facilitation support",
    ],
    color: "#BC1824",
  },
  {
    icon: MessageSquare,
    title: "Export Consultation",
    description: "Get personalized guidance from experienced export consultants who understand Indonesian markets and international trade dynamics.",
    features: [
      "One-on-one consultation sessions",
      "Export strategy development",
      "Market entry planning",
      "Risk assessment",
    ],
    color: "#FFA628",
  },
  {
    icon: FileText,
    title: "Export Documentation Assistance",
    description: "Simplify the complex world of export paperwork with our documentation support services and ready-to-use templates.",
    features: [
      "Document preparation guidance",
      "Template library access",
      "Compliance checking",
      "Certification support",
    ],
    color: "#BC1824",
  },
  {
    icon: Truck,
    title: "Logistics & Shipping Support",
    description: "Navigate international shipping with confidence through our logistics partner network and shipping coordination services.",
    features: [
      "Freight forwarder connections",
      "Shipping cost estimation",
      "Customs clearance support",
      "Tracking integration",
    ],
    color: "#FFA628",
  },
]

const processSteps = [
  {
    step: 1,
    title: "Initial Consultation",
    description: "Schedule a free consultation to discuss your export goals and current capabilities.",
  },
  {
    step: 2,
    title: "Assessment & Planning",
    description: "We assess your business readiness and develop a customized export strategy.",
  },
  {
    step: 3,
    title: "Service Implementation",
    description: "Our team implements the required services based on your specific needs.",
  },
  {
    step: 4,
    title: "Ongoing Support",
    description: "Receive continuous support as you execute your export operations.",
  },
]

const benefits = [
  {
    icon: Globe,
    title: "Global Network",
    description: "Access to buyers in 30+ countries across various industries.",
  },
  {
    icon: Shield,
    title: "Verified Partners",
    description: "All buyers and partners undergo verification for your security.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Quick turnaround on consultation requests and service delivery.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Personal account manager for premium service customers.",
  },
]

export default function ExportServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 sm:py-24">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#BC1824]/5 to-transparent" />
          </div>
          <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
            <Badge variant="secondary" className="mb-6 bg-[#BC1824]/10 text-[#BC1824]">
              Export Services
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-heading text-balance">
              End-to-End Export{" "}
              <span className="gradient-primary-text">Solutions</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              From finding international buyers to handling logistics, we provide comprehensive 
              export services to help your business succeed in global markets.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="gradient-primary text-white border-0" asChild>
                <Link href="/contact">
                  Book Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Services"
              title="Comprehensive Export Support"
              description="Everything you need to take your products from Indonesia to the world."
            />

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="rounded-2xl border border-border/50 overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-0">
                    <div className="p-6 border-b border-border/50">
                      <div className="flex items-start gap-4">
                        <div
                          className="h-14 w-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${service.color}15` }}
                        >
                          <service.icon className="h-7 w-7" style={{ color: service.color }} />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground font-heading">{service.title}</h3>
                          <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 bg-muted/20">
                      <p className="text-sm font-medium text-foreground mb-3">Key Features:</p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-[#FFA628] flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button className="mt-4 w-full" variant="outline" asChild>
                        <Link href="/contact">
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Process */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="How It Works"
              title="Simple Process, Powerful Results"
              description="Getting started with our export services is easy."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, index) => (
                <div key={step.step} className="relative">
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gradient-to-r from-[#BC1824] to-[#FFA628]/30 z-0" />
                  )}
                  <Card className="relative rounded-2xl border border-border/50 h-full bg-card">
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold font-heading text-lg mb-4">
                        {step.step}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground font-heading">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Why Us"
              title="Benefits of Our Services"
              description="Partner with us for a smoother export experience."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="rounded-2xl border border-border/50 text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="mx-auto h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-white mb-4">
                      <benefit.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading">{benefit.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          title="Ready to Grow Your Export Business?"
          subtitle="Book a free consultation with our export specialists and discover how we can help."
          primaryAction={{ label: "Book Consultation", href: "/contact" }}
          secondaryAction={{ label: "Contact Sales", href: "/contact" }}
          showAppButton={true}
        />
      </main>
      <Footer />
    </div>
  )
}
