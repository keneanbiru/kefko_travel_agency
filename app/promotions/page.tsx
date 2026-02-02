import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Clock, ArrowRight, Sparkles, Calendar, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Promotions & Deals - Kefko Travel Agency",
  description: "Discover exclusive travel deals and promotions. Save on flights, hotels, and tour packages with Kefko Travel Agency.",
}

const promotions = [
  {
    id: 1,
    destination: "Dubai, UAE",
    route: "Addis Ababa → Dubai",
    price: 450,
    originalPrice: 550,
    airline: "Ethiopian Airlines",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop",
    tag: "Hot Deal",
    validUntil: "March 31, 2026",
    description: "Experience the luxury and wonder of Dubai with this exclusive flight deal. Includes free stopover options.",
    highlights: ["Direct flight", "23kg baggage included", "Flexible booking"],
  },
  {
    id: 2,
    destination: "Nairobi, Kenya",
    route: "Addis Ababa → Nairobi",
    price: 280,
    originalPrice: 350,
    airline: "Kenya Airways",
    image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=600&h=400&fit=crop",
    tag: "Limited Time",
    validUntil: "February 28, 2026",
    description: "Discover the vibrant city of Nairobi and experience Kenya's incredible wildlife.",
    highlights: ["2-hour flight", "Safari add-on available", "City tour included"],
  },
  {
    id: 3,
    destination: "Cairo, Egypt",
    route: "Addis Ababa → Cairo",
    price: 380,
    originalPrice: 480,
    airline: "EgyptAir",
    image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=600&h=400&fit=crop",
    tag: "Best Seller",
    validUntil: "April 15, 2026",
    description: "Visit the ancient pyramids and explore the rich history of Egypt's capital.",
    highlights: ["Pyramids tour option", "Nile cruise add-on", "Hotel packages"],
  },
  {
    id: 4,
    destination: "Bangkok, Thailand",
    route: "Addis Ababa → Bangkok",
    price: 620,
    originalPrice: 780,
    airline: "Thai Airways",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&h=400&fit=crop",
    tag: "Popular",
    validUntil: "May 30, 2026",
    description: "Experience the perfect blend of ancient temples and modern city life in Bangkok.",
    highlights: ["One stopover", "Beach extension available", "Meal included"],
  },
  {
    id: 5,
    destination: "London, UK",
    route: "Addis Ababa → London",
    price: 780,
    originalPrice: 950,
    airline: "Ethiopian Airlines",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop",
    tag: "Premium Deal",
    validUntil: "June 30, 2026",
    description: "Explore the historic streets of London with our premium flight deal.",
    highlights: ["Direct flight", "46kg baggage", "Lounge access"],
  },
  {
    id: 6,
    destination: "Istanbul, Turkey",
    route: "Addis Ababa → Istanbul",
    price: 420,
    originalPrice: 520,
    airline: "Turkish Airlines",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop",
    tag: "New",
    validUntil: "April 30, 2026",
    description: "Discover the magic where East meets West in beautiful Istanbul.",
    highlights: ["Free city tour", "Bosphorus cruise option", "Hotel combo"],
  },
]

const tourPackages = [
  {
    id: 101,
    title: "Historic Ethiopia Route",
    duration: "8 Days / 7 Nights",
    price: 1850,
    originalPrice: 2200,
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&h=400&fit=crop",
    tag: "Featured",
    includes: ["Lalibela", "Gondar", "Axum", "Bahir Dar"],
    description: "Explore Ethiopia's ancient history with visits to rock-hewn churches, castles, and obelisks.",
    groupSize: "2-12 people",
  },
  {
    id: 102,
    title: "Omo Valley Cultural Tour",
    duration: "6 Days / 5 Nights",
    price: 1450,
    originalPrice: 1700,
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=400&fit=crop",
    tag: "Adventure",
    includes: ["Mursi Tribe", "Hamer Village", "Karo People", "Markets"],
    description: "Immerse yourself in the unique cultures of Ethiopia's Omo Valley tribes.",
    groupSize: "4-8 people",
  },
  {
    id: 103,
    title: "Danakil Depression Expedition",
    duration: "4 Days / 3 Nights",
    price: 980,
    originalPrice: 1200,
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=400&fit=crop",
    tag: "Extreme",
    includes: ["Erta Ale Volcano", "Salt Flats", "Dallol", "Camel Caravans"],
    description: "Witness one of the most extreme and alien landscapes on Earth.",
    groupSize: "6-10 people",
  },
]

export default function PromotionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-foreground py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Special Offers
            </div>
            <h1 className="font-serif text-4xl font-bold text-background sm:text-5xl">
              <span className="text-balance">Exclusive Travel Deals</span>
            </h1>
            <p className="mt-4 text-lg text-background/80">
              Take advantage of our limited-time promotions on flights, hotels, and 
              tour packages. Book now and save on your next adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Flight Deals Section */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-foreground">Flight Deals</h2>
            <p className="mt-2 text-muted-foreground">
              Exclusive flight promotions from Addis Ababa to top destinations
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {promotions.map((promo) => (
              <Card key={promo.id} className="group overflow-hidden border-border bg-card">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={promo.image || "/placeholder.svg"}
                    alt={promo.destination}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground">
                    {promo.tag}
                  </Badge>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
                    <div className="flex items-center gap-2 text-xs text-background/80">
                      <Plane className="h-3 w-3" />
                      <span>{promo.airline}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground">
                    {promo.destination}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{promo.route}</p>
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                    {promo.description}
                  </p>
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    {promo.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full bg-secondary px-2 py-1 text-xs text-secondary-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>Valid until {promo.validUntil}</span>
                  </div>

                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground line-through">
                        ${promo.originalPrice}
                      </p>
                      <p className="text-2xl font-bold text-primary">
                        ${promo.price}
                        <span className="text-sm font-normal text-muted-foreground">/person</span>
                      </p>
                    </div>
                    <Button
                      asChild
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Link href={`/booking?destination=${encodeURIComponent(promo.destination)}`}>
                        Book Now
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Packages Section */}
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-serif text-3xl font-bold text-foreground">Tour Packages</h2>
            <p className="mt-2 text-muted-foreground">
              All-inclusive tour packages with guided experiences
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {tourPackages.map((tour) => (
              <Card key={tour.id} className="group overflow-hidden border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={tour.image || "/placeholder.svg"}
                    alt={tour.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground">
                    {tour.tag}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{tour.groupSize}</span>
                    </div>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-card-foreground">
                    {tour.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {tour.description}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-medium text-muted-foreground">Includes:</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {tour.includes.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
                    <div>
                      <p className="text-sm text-muted-foreground line-through">
                        ${tour.originalPrice}
                      </p>
                      <p className="text-2xl font-bold text-primary">
                        ${tour.price}
                        <span className="text-sm font-normal text-muted-foreground">/person</span>
                      </p>
                    </div>
                    <Button
                      asChild
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Link href="/booking?type=tours">
                        Book Tour
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground sm:text-4xl">
            <span className="text-balance">Can&apos;t find what you&apos;re looking for?</span>
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Contact us for custom travel packages tailored to your needs and budget.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
