import { HeroSection } from "@/components/home/hero-section"
import { ServicesOverview } from "@/components/home/services-overview"
import { PromotionsCarousel } from "@/components/home/promotions-carousel"
import { ContactBanner } from "@/components/home/contact-banner"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <PromotionsCarousel />
      <ContactBanner />
    </>
  )
}
