import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { TrustSection } from "@/components/home/trust-section"
import { AboutSection } from "@/components/home/about-section"
import { CoreFeaturesSection } from "@/components/home/core-features-section"
import { SolutionsSection } from "@/components/home/solutions-section"
import { PlatformFeaturesSection } from "@/components/home/platform-features-section"
import { HowItWorksSection } from "@/components/home/how-it-works-section"
import { WhyInexportSection } from "@/components/home/why-inexport-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <AboutSection />
        <CoreFeaturesSection />
        <SolutionsSection />
        <PlatformFeaturesSection />
        <HowItWorksSection />
        <WhyInexportSection />
        <TestimonialsSection />
        <CTASection
          title="Start Your Export Journey Today"
          subtitle="From Local to Global with Inexport. Join thousands of Indonesian businesses expanding to international markets."
          primaryAction={{ label: "Join Platform", href: "/contact" }}
          secondaryAction={{ label: "Book Consultation", href: "/contact" }}
          showAppButton={true}
        />
      </main>
      <Footer />
    </div>
  )
}
