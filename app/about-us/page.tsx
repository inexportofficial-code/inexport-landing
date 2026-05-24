import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Lightbulb, Heart, Users, Globe } from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously evolve our platform to meet the changing needs of Indonesian exporters.",
  },
  {
    icon: Heart,
    title: "Empowerment",
    description: "We believe every Indonesian business has the potential to succeed in global markets.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We build a supportive ecosystem where exporters, mentors, and partners thrive together.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "We are committed to putting Indonesian products on the world map.",
  },
]

const team = [
  {
    name: "Ahmad Rizky",
    role: "Founder & CEO",
    bio: "Former trade diplomat with 15+ years in international commerce.",
  },
  {
    name: "Dewi Sartika",
    role: "Chief Product Officer",
    bio: "Product leader passionate about making export accessible.",
  },
  {
    name: "Budi Hartono",
    role: "Head of Export Academy",
    bio: "Export consultant who has trained 1000+ MSMEs.",
  },
  {
    name: "Siti Nurhaliza",
    role: "Head of Partnerships",
    bio: "Building bridges between Indonesian businesses and global markets.",
  },
]

export default function AboutUsPage() {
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
              About Us
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-heading text-balance">
              Empowering Indonesian Businesses to{" "}
              <span className="gradient-primary-text">Go Global</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              INEXPORT is the digital export ecosystem designed to help Indonesian businesses 
              succeed in international markets through education, technology, and connections.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission */}
              <Card className="rounded-2xl border border-border/50 overflow-hidden">
                <div className="h-2 gradient-primary" />
                <CardContent className="p-8">
                  <div className="h-14 w-14 rounded-2xl bg-[#BC1824]/10 flex items-center justify-center mb-6">
                    <Target className="h-7 w-7 text-[#BC1824]" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground font-heading">Our Mission</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    Membuka akses ekspor yang lebih mudah, terarah, dan berbasis teknologi untuk 
                    pelaku usaha Indonesia. We make export accessible for every Indonesian business, 
                    regardless of size or experience.
                  </p>
                </CardContent>
              </Card>

              {/* Vision */}
              <Card className="rounded-2xl border border-border/50 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-[#FFA628] to-[#BC1824]" />
                <CardContent className="p-8">
                  <div className="h-14 w-14 rounded-2xl bg-[#FFA628]/10 flex items-center justify-center mb-6">
                    <Eye className="h-7 w-7 text-[#FFA628]" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground font-heading">Our Vision</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    Menjadi ekosistem digital ekspor yang membantu produk Nusantara dikenal dan 
                    dipercaya di pasar dunia. We envision a world where Indonesian products are 
                    celebrated globally.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionHeading
                  badge="Our Story"
                  title="From a Simple Idea to a Movement"
                  centered={false}
                />
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    INEXPORT was born from a simple observation: Indonesian products have incredible 
                    potential in global markets, but many businesses struggle with the complexity of 
                    export processes.
                  </p>
                  <p>
                    Founded in 2023, we set out to democratize export knowledge and create a platform 
                    that connects aspiring exporters with the tools, education, and networks they need 
                    to succeed internationally.
                  </p>
                  <p>
                    Today, we serve thousands of Indonesian businesses across various industries, from 
                    handicrafts to food products, helping them navigate the path from local markets to 
                    global recognition.
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "5,000+", label: "Businesses Served" },
                  { value: "50+", label: "Export Courses" },
                  { value: "30+", label: "Target Countries" },
                  { value: "1,000+", label: "Buyer Connections" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-2xl bg-card border border-border/50 text-center"
                  >
                    <p className="text-3xl font-bold gradient-primary-text font-heading">{stat.value}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Values"
              title="What Drives Us Forward"
              description="Our core values guide everything we do at INEXPORT."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="rounded-2xl border border-border/50 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-white mb-4">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading">{value.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Our Team"
              title="Meet the People Behind INEXPORT"
              description="A passionate team dedicated to helping Indonesian businesses succeed globally."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <Card key={member.name} className="rounded-2xl border border-border/50 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto h-20 w-20 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold font-heading mb-4">
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading">{member.name}</h3>
                    <p className="text-sm text-[#BC1824] font-medium">{member.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          title="Join Us in This Journey"
          subtitle="Whether you want to become an exporter, mentor, or partner, there is a place for you at INEXPORT."
          primaryAction={{ label: "Become a Partner", href: "/partners" }}
          secondaryAction={{ label: "Contact Us", href: "/contact" }}
          showAppButton={true}
        />
      </main>
      <Footer />
    </div>
  )
}
