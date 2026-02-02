import Link from "next/link"
import { Plane, Hotel, Map, Car, FileCheck, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Plane,
    title: "Flights & Trains",
    description: "Book domestic and international flights with competitive prices and flexible options.",
    href: "/services#flights",
  },
  {
    icon: Hotel,
    title: "Hotels",
    description: "Find perfect accommodations from budget-friendly stays to luxury resorts worldwide.",
    href: "/services#hotels",
  },
  {
    icon: Map,
    title: "Tours & Excursions",
    description: "Explore curated tour packages and unique experiences in Ethiopia and beyond.",
    href: "/services#tours",
  },
  {
    icon: Car,
    title: "Car Rentals",
    description: "Rent reliable vehicles for your trips with flexible pickup and drop-off options.",
    href: "/services#car-rentals",
  },
  {
    icon: FileCheck,
    title: "Visa Assistance",
    description: "Get expert help with visa applications and travel documentation requirements.",
    href: "/services#visa",
  },
  {
    icon: Shield,
    title: "Travel Insurance",
    description: "Protect your journey with comprehensive travel insurance coverage options.",
    href: "/services#insurance",
  },
]

export function ServicesOverview() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            What We Offer
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-balance">Complete Travel Services</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From booking your flight to arranging your stay, we handle every detail of your journey.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.title} href={service.href}>
              <Card className="group h-full border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-card-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
