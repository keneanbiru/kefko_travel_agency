import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Plane,
  Hotel,
  Map,
  Car,
  FileCheck,
  Shield,
  ArrowRight,
  Check,
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services - Kefko Travel Agency",
  description: "Explore our comprehensive travel services including flights, hotels, tours, car rentals, visa assistance, and travel insurance.",
}

const services = [
  {
    id: "flights",
    icon: Plane,
    title: "Flights & Trains",
    description: "Book domestic and international flights with competitive prices. We partner with major airlines to offer you the best deals and flexible booking options.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop",
    features: [
      "Domestic and international flight bookings",
      "Multi-city and round-trip options",
      "Economy, business, and first-class tickets",
      "Group booking discounts",
      "24/7 booking support",
      "Flexible cancellation options",
    ],
    faqs: [
      {
        question: "How far in advance should I book my flight?",
        answer: "We recommend booking international flights 2-3 months in advance for the best prices, and domestic flights at least 2-4 weeks ahead.",
      },
      {
        question: "Can I change my flight after booking?",
        answer: "Yes, most tickets allow changes with applicable fees. We'll help you navigate the airline's policies and minimize any change fees.",
      },
    ],
  },
  {
    id: "hotels",
    icon: Hotel,
    title: "Hotels",
    description: "Find the perfect accommodation for your trip. From budget-friendly hostels to luxury resorts, we have options for every traveler and budget.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    features: [
      "Wide range of accommodations worldwide",
      "Best price guarantee",
      "Free cancellation on select hotels",
      "Loyalty program benefits",
      "Special corporate rates",
      "Family and group packages",
    ],
    faqs: [
      {
        question: "Do you offer all-inclusive packages?",
        answer: "Yes, we offer various all-inclusive resort packages that include accommodations, meals, and activities at competitive prices.",
      },
      {
        question: "Can I request specific room amenities?",
        answer: "Absolutely! Let us know your preferences and we'll work with hotels to accommodate special requests like room location, bed type, or accessibility needs.",
      },
    ],
  },
  {
    id: "tours",
    icon: Map,
    title: "Tours & Excursions",
    description: "Explore Ethiopia and the world with our curated tour packages. Experience unique destinations with knowledgeable local guides.",
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&h=400&fit=crop",
    features: [
      "Guided cultural and historical tours",
      "Adventure and safari excursions",
      "Private and group tour options",
      "Custom itinerary planning",
      "Local expert guides",
      "All-inclusive tour packages",
    ],
    faqs: [
      {
        question: "What popular tours do you offer in Ethiopia?",
        answer: "Our most popular Ethiopian tours include the Historic Route (Lalibela, Gondar, Axum), Omo Valley cultural tours, Danakil Depression expeditions, and Simien Mountains trekking.",
      },
      {
        question: "Can you customize a tour itinerary for me?",
        answer: "Yes! We specialize in creating personalized itineraries based on your interests, budget, and time constraints. Contact us to discuss your dream trip.",
      },
    ],
  },
  {
    id: "car-rentals",
    icon: Car,
    title: "Car Rentals",
    description: "Rent reliable vehicles for your trips. Choose from a wide range of cars, from economy to luxury, with flexible pickup and drop-off options.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop",
    features: [
      "Wide selection of vehicles",
      "Airport pickup and drop-off",
      "24/7 roadside assistance",
      "GPS and child seat options",
      "Flexible rental periods",
      "Driver services available",
    ],
    faqs: [
      {
        question: "What documents do I need to rent a car?",
        answer: "You'll need a valid driver's license, passport (for international visitors), and a credit card for the security deposit.",
      },
      {
        question: "Do you offer drivers with the rental?",
        answer: "Yes, we offer professional driver services for those who prefer not to drive themselves. Drivers are experienced and knowledgeable about local routes.",
      },
    ],
  },
  {
    id: "visa",
    icon: FileCheck,
    title: "Visa Assistance",
    description: "Get expert help with visa applications and travel documentation. Our team ensures your paperwork is complete and submitted correctly.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    features: [
      "Visa application guidance",
      "Document verification",
      "Embassy appointment scheduling",
      "Fast-track processing options",
      "Multiple country applications",
      "Travel documentation support",
    ],
    faqs: [
      {
        question: "How long does visa processing take?",
        answer: "Processing times vary by country and visa type. Standard processing usually takes 1-3 weeks, while expedited services may be available for urgent travel.",
      },
      {
        question: "What if my visa application is rejected?",
        answer: "We'll review the rejection reason with you, help strengthen your application, and guide you through the reapplication process if possible.",
      },
    ],
  },
  {
    id: "insurance",
    icon: Shield,
    title: "Travel Insurance",
    description: "Protect your journey with comprehensive travel insurance. Coverage options include trip cancellation, medical emergencies, and lost luggage.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
    features: [
      "Trip cancellation coverage",
      "Medical emergency protection",
      "Lost luggage compensation",
      "Flight delay benefits",
      "24/7 emergency assistance",
      "Coverage for adventure activities",
    ],
    faqs: [
      {
        question: "When should I purchase travel insurance?",
        answer: "We recommend purchasing insurance as soon as you book your trip to maximize coverage, especially for trip cancellation benefits.",
      },
      {
        question: "Does insurance cover COVID-19 related issues?",
        answer: "Yes, our insurance partners offer plans that cover COVID-19 related medical expenses and trip cancellations. Ask us for specific policy details.",
      },
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Our Services
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold text-background sm:text-5xl">
              <span className="text-balance">Complete Travel Solutions</span>
            </h1>
            <p className="mt-4 text-lg text-background/80">
              From flights and hotels to tours and visa assistance, we provide comprehensive 
              travel services to make your journey seamless and memorable.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className={`grid items-center gap-12 lg:grid-cols-2 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  {/* Image */}
                  <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                      <service.icon className="h-10 w-10" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="font-serif text-3xl font-bold text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* FAQs */}
                    <div className="mt-8">
                      <h3 className="mb-4 font-semibold text-foreground">
                        Frequently Asked Questions
                      </h3>
                      <Accordion type="single" collapsible className="w-full">
                        {service.faqs.map((faq, faqIndex) => (
                          <AccordionItem key={faqIndex} value={`${service.id}-faq-${faqIndex}`}>
                            <AccordionTrigger className="text-left text-sm text-foreground">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground">
                              {faq.answer}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>

                    <div className="mt-8">
                      <Button
                        asChild
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <Link href="/booking">
                          Book {service.title}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground">
            <span className="text-balance">Need help choosing the right service?</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our travel experts are ready to help you plan your perfect trip.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/booking">Start Booking</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
