import { BookingForm } from "@/components/booking/booking-form"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Clock, Headphones, CreditCard } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Book Your Trip - Kefko Travel Agency",
  description: "Book flights, hotels, tours, and car rentals with Kefko Travel Agency. Easy online booking with competitive prices.",
}

const features = [
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Your payment and personal information are protected with industry-standard encryption.",
  },
  {
    icon: Clock,
    title: "Quick Confirmation",
    description: "Get booking confirmation within 24 hours. Express options available for urgent travel.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our travel experts are available around the clock to assist with your booking.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    description: "Multiple payment options including credit cards, bank transfers, and mobile money.",
  },
]

export default function BookingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-foreground py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Book Online
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold text-background sm:text-5xl">
              <span className="text-balance">Start Your Journey</span>
            </h1>
            <p className="mt-4 text-lg text-background/80">
              Book your flights, hotels, tours, and car rentals all in one place. 
              Fill out the form below and our team will confirm your reservation.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border bg-card">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Need Help with Your Booking?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Contact us directly for personalized assistance
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
            <a
              href="tel:+251911123456"
              className="text-lg font-medium text-primary hover:underline"
            >
              +251 911 123 456
            </a>
            <span className="text-muted-foreground">|</span>
            <a
              href="mailto:bookings@kefkotravel.com"
              className="text-lg font-medium text-primary hover:underline"
            >
              bookings@kefkotravel.com
            </a>
            <span className="text-muted-foreground">|</span>
            <a
              href="https://t.me/kefkotravel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium text-primary hover:underline"
            >
              @kefkotravel on Telegram
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
