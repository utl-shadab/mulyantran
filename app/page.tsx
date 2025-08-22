import { Navigation } from "@/components/ui/navigation"
import { HeroSection } from "@/components/ui/hero-section"
import { CompanyMarquee } from "@/components/ui/company-marquee"
import { TestimonialsSection } from "@/components/ui/testimonials-section"
import { Footer } from "@/components/ui/footer"
import { Loader } from "@/components/ui/loader"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-mulyantaran-black">
      <Loader />
      <Navigation />
      <HeroSection />
      <CompanyMarquee />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
