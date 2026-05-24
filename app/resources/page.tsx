import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHeading } from "@/components/section-heading"
import { CTASection } from "@/components/cta-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen,
  BarChart3,
  FileText,
  Wrench,
  ArrowRight,
  Download,
  Clock,
  Eye,
} from "lucide-react"

const resourceCategories = [
  {
    icon: BookOpen,
    title: "Export Guides",
    description: "Step-by-step guides covering every aspect of export business operations.",
    count: "25+ guides",
    color: "#BC1824",
  },
  {
    icon: BarChart3,
    title: "Export Market Reports",
    description: "In-depth market analysis and demand reports for key export destinations.",
    count: "15+ reports",
    color: "#FFA628",
  },
  {
    icon: FileText,
    title: "Blog & Insights",
    description: "Expert articles, industry news, and success stories from Indonesian exporters.",
    count: "100+ articles",
    color: "#3D3D3D",
  },
  {
    icon: Wrench,
    title: "Export Tools",
    description: "Calculators, templates, and checklists to streamline your export operations.",
    count: "20+ tools",
    color: "#BC1824",
  },
]

const featuredResources = [
  {
    title: "Complete Guide to Export Documentation",
    category: "Guide",
    description: "Learn all the essential documents needed for international trade.",
    readTime: "15 min read",
    featured: true,
  },
  {
    title: "Southeast Asia Market Analysis 2024",
    category: "Report",
    description: "Comprehensive analysis of export opportunities in ASEAN markets.",
    readTime: "25 min read",
    featured: true,
  },
  {
    title: "Export Pricing Calculator",
    category: "Tool",
    description: "Calculate your export pricing including shipping and duties.",
    readTime: "Interactive",
    featured: false,
  },
  {
    title: "Success Story: Batik Brand Goes Global",
    category: "Article",
    description: "How a small batik business expanded to 10 countries.",
    readTime: "8 min read",
    featured: false,
  },
  {
    title: "Export Readiness Checklist",
    category: "Tool",
    description: "Comprehensive checklist to assess your export readiness.",
    readTime: "Interactive",
    featured: false,
  },
  {
    title: "Guide to Food & Beverage Export Regulations",
    category: "Guide",
    description: "Navigate F&B export regulations and certifications.",
    readTime: "20 min read",
    featured: false,
  },
]

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
            <Badge variant="secondary" className="mb-6 bg-[#BC1824]/10 text-[#BC1824]">
              Resources
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-heading text-balance">
              Export Knowledge{" "}
              <span className="gradient-primary-text">at Your Fingertips</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
              Access guides, market reports, tools, and insights to support your export journey.
            </p>
          </div>
        </section>

        {/* Resource Categories */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Categories"
              title="Explore Our Resources"
              description="Find the right resources for your export needs."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {resourceCategories.map((category) => (
                <Card
                  key={category.title}
                  className="group rounded-2xl border border-border/50 hover:shadow-xl hover:border-[#BC1824]/30 transition-all duration-300 cursor-pointer"
                >
                  <CardContent className="p-6">
                    <div
                      className="h-12 w-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
                      style={{ backgroundColor: `${category.color}15` }}
                    >
                      <category.icon className="h-6 w-6" style={{ color: category.color }} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading">{category.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#BC1824]">{category.count}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#BC1824] group-hover:translate-x-1 transition-all" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Resources */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Featured"
              title="Popular Resources"
              description="Our most accessed and highly rated export resources."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredResources.map((resource, index) => (
                <Card
                  key={resource.title}
                  className={`rounded-2xl border border-border/50 hover:shadow-lg transition-shadow ${
                    index < 2 ? "md:col-span-1 lg:col-span-1" : ""
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge
                        variant="secondary"
                        className={
                          resource.category === "Guide"
                            ? "bg-[#BC1824]/10 text-[#BC1824]"
                            : resource.category === "Report"
                            ? "bg-[#FFA628]/10 text-[#FFA628]"
                            : resource.category === "Tool"
                            ? "bg-blue-500/10 text-blue-600"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {resource.category}
                      </Badge>
                      {resource.featured && (
                        <Badge variant="outline" className="text-[#FFA628] border-[#FFA628]">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading line-clamp-2">
                      {resource.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{resource.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        {resource.readTime === "Interactive" ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                        <span>{resource.readTime}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-[#BC1824] hover:text-[#BC1824] hover:bg-[#BC1824]/10">
                        {resource.category === "Tool" ? "Use Tool" : "Read More"}
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button variant="outline" size="lg">
                View All Resources
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <Card className="rounded-3xl overflow-hidden border-0 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 gradient-primary text-white">
                  <h2 className="text-3xl font-bold font-heading">Free Export Starter Kit</h2>
                  <p className="mt-4 text-white/90">
                    Download our comprehensive starter kit including export checklist, documentation templates, and market research basics.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "Export readiness checklist",
                      "10 essential document templates",
                      "Market research guide",
                      "Pricing calculator spreadsheet",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <Download className="h-4 w-4" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button size="lg" className="mt-8 bg-white text-[#BC1824] hover:bg-white/90">
                    Download Free Kit
                    <Download className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="p-8 lg:p-12 bg-muted/30 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-5xl font-bold gradient-primary-text font-heading">10,000+</p>
                    <p className="mt-2 text-muted-foreground">Downloads this month</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          title="Need Personalized Guidance?"
          subtitle="Our export specialists can help you find the right resources for your specific needs."
          primaryAction={{ label: "Talk to an Expert", href: "/contact" }}
          showAppButton={true}
        />
      </main>
      <Footer />
    </div>
  )
}
