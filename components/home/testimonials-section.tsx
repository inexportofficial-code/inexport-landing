import { SectionHeading } from "@/components/section-heading"
import { TestimonialCard } from "@/components/testimonial-card"

const testimonials = [
  {
    quote: "INEXPORT helped us expand our specialty coffee brand to Singapore and Malaysia. The buyer matching feature connected us with the right distributors, and the export documentation tools saved us countless hours.",
    author: "Andi Pratama",
    role: "Founder",
    company: "Nusantara Coffee Co.",
  },
  {
    quote: "As a handicraft MSME, export documentation was always intimidating. The step-by-step guidance and template library made our first export to Japan possible. Now we ship to 5 countries!",
    author: "Sri Wahyuni",
    role: "Owner",
    company: "Batik Sekar Jaya",
  },
  {
    quote: "The AI Export Assistant is like having an export consultant available 24/7. It helped us validate market demand in Europe before we invested in product certification.",
    author: "Budi Santoso",
    role: "Export Manager",
    company: "Indo Spice Foods",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          badge="Success Stories"
          title="From Local Heroes to Global Players"
          description="See how Indonesian businesses are achieving export success with INEXPORT."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.author}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
              company={testimonial.company}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
