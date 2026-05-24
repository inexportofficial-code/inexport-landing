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
  FileText,
  Search,
  TrendingUp,
  Clock,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  GraduationCap,
} from "lucide-react"

const courses = [
  {
    icon: BookOpen,
    title: "Beginner Export Course",
    description: "Master the fundamentals of export business, from understanding international trade to finding your first buyer.",
    level: "Beginner",
    duration: "8 hours",
    modules: 12,
    color: "from-[#BC1824] to-[#BC1824]",
  },
  {
    icon: FileText,
    title: "Export Documentation Course",
    description: "Learn to prepare all essential export documents including invoices, packing lists, and certificates of origin.",
    level: "Intermediate",
    duration: "6 hours",
    modules: 8,
    color: "from-[#FFA628] to-[#FFA628]",
  },
  {
    icon: Search,
    title: "International Market Research",
    description: "Discover how to identify target markets, analyze competition, and validate demand for your products.",
    level: "Intermediate",
    duration: "10 hours",
    modules: 15,
    color: "from-[#BC1824] to-[#FFA628]",
  },
  {
    icon: TrendingUp,
    title: "Global Trade Strategy",
    description: "Develop winning strategies for entering and scaling in international markets with expert insights.",
    level: "Advanced",
    duration: "12 hours",
    modules: 18,
    color: "from-[#3D3D3D] to-[#3D3D3D]",
  },
]

const learningPath = [
  {
    step: 1,
    title: "Foundation",
    description: "Start with export fundamentals and basic trade concepts.",
    courses: ["Beginner Export Course", "Trade Terminology"],
  },
  {
    step: 2,
    title: "Documentation",
    description: "Master the paperwork required for international trade.",
    courses: ["Export Documentation", "Compliance & Regulations"],
  },
  {
    step: 3,
    title: "Market Research",
    description: "Learn to identify and analyze target markets.",
    courses: ["Market Research", "Buyer Profiling"],
  },
  {
    step: 4,
    title: "Strategy & Scaling",
    description: "Develop strategies to grow your export business.",
    courses: ["Global Trade Strategy", "International Expansion"],
  },
]

const stats = [
  { value: "50+", label: "Expert Courses" },
  { value: "200+", label: "Video Lessons" },
  { value: "5,000+", label: "Students Enrolled" },
  { value: "95%", label: "Satisfaction Rate" },
]

export default function ExportAcademyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 sm:py-24">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-[#FFA628]/5 to-transparent" />
          </div>
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="secondary" className="mb-6 bg-[#BC1824]/10 text-[#BC1824]">
                  Export Academy
                </Badge>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-heading text-balance">
                  Learn Export from{" "}
                  <span className="gradient-primary-text">Industry Experts</span>
                </h1>
                <p className="mt-6 text-lg text-muted-foreground text-pretty">
                  Comprehensive courses designed to take you from export beginner to confident 
                  international trader. Learn at your own pace with practical, hands-on content.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="gradient-primary text-white border-0" asChild>
                    <Link href="#courses">
                      <GraduationCap className="mr-2 h-4 w-4" />
                      Browse Courses
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/contact">
                      Get Free Consultation
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-2xl bg-card border border-border/50 text-center shadow-sm"
                  >
                    <p className="text-3xl font-bold gradient-primary-text font-heading">{stat.value}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section id="courses" className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Featured Courses"
              title="Start Your Export Education"
              description="Choose from our curated selection of export courses designed for Indonesian businesses."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {courses.map((course) => (
                <Card
                  key={course.title}
                  className="group rounded-2xl border border-border/50 overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className={`h-2 bg-gradient-to-r ${course.color}`} />
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${course.color}/10 flex items-center justify-center`}>
                        <course.icon className="h-6 w-6 text-[#BC1824]" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {course.level}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground font-heading">{course.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{course.description}</p>
                    
                    <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{course.modules} modules</span>
                      </div>
                    </div>

                    <Button className="mt-6 w-full gradient-primary text-white border-0 group-hover:opacity-90 transition-opacity">
                      Start Learning
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Path */}
        <section className="py-16 sm:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Learning Path"
              title="Your Journey to Export Mastery"
              description="Follow our structured learning path to become a confident exporter."
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {learningPath.map((phase, index) => (
                <div key={phase.step} className="relative">
                  {index < learningPath.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#BC1824] to-[#FFA628]/30 z-0" />
                  )}
                  <Card className="relative rounded-2xl border border-border/50 h-full">
                    <CardContent className="p-6">
                      <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold font-heading mb-4">
                        {phase.step}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground font-heading">{phase.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{phase.description}</p>
                      <div className="mt-4 space-y-2">
                        {phase.courses.map((course) => (
                          <div key={course} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-[#FFA628]" />
                            <span className="text-foreground">{course}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Learn With Us */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <SectionHeading
              badge="Why Choose Us"
              title="Learn from the Best in Export"
              description="Our courses are designed by industry experts with real-world export experience."
            />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: Users,
                  title: "Expert Instructors",
                  description: "Learn from export professionals with decades of combined experience.",
                },
                {
                  icon: Award,
                  title: "Certification",
                  description: "Earn recognized certificates to showcase your export expertise.",
                },
                {
                  icon: BookOpen,
                  title: "Practical Content",
                  description: "Real-world case studies and hands-on exercises you can apply immediately.",
                },
              ].map((feature) => (
                <Card key={feature.title} className="rounded-2xl border border-border/50 text-center">
                  <CardContent className="p-6">
                    <div className="mx-auto h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center text-white mb-4">
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground font-heading">{feature.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          title="Ready to Start Learning?"
          subtitle="Join thousands of Indonesian businesses mastering export with INEXPORT Academy."
          primaryAction={{ label: "Enroll Now", href: "/contact" }}
          secondaryAction={{ label: "View All Courses", href: "#courses" }}
          showAppButton={true}
        />
      </main>
      <Footer />
    </div>
  )
}
