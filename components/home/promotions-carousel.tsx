"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Plane, ArrowRight } from "lucide-react"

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
  },
]

export function PromotionsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + 1 >= promotions.length - itemsPerView + 1 ? 0 : prev + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev - 1 < 0 ? promotions.length - itemsPerView : prev - 1
    )
  }

  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Special Offers
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              <span className="text-balance">Featured Promotions</span>
            </h2>
            <p className="mt-2 text-muted-foreground">
              Don&apos;t miss out on these exclusive travel deals
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="border-border bg-card text-foreground hover:bg-primary hover:text-primary-foreground"
              aria-label="Previous promotion"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="border-border bg-card text-foreground hover:bg-primary hover:text-primary-foreground"
              aria-label="Next promotion"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div className="mt-10 overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView + 2)}%)` }}
          >
            {promotions.map((promo) => (
              <Card
                key={promo.id}
                className="min-w-[calc(100%-1.5rem)] flex-shrink-0 overflow-hidden border-border bg-card sm:min-w-[calc(50%-0.75rem)] lg:min-w-[calc(33.333%-1rem)]"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={promo.image || "/placeholder.svg"}
                    alt={promo.destination}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {promo.tag}
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Plane className="h-3 w-3" />
                    <span>{promo.airline}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-card-foreground">
                    {promo.destination}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{promo.route}</p>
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
                      size="sm"
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Link href={`/booking?destination=${promo.destination}`}>
                        Book
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* View All Link */}
        <div className="mt-10 text-center">
          <Button
            asChild
            variant="outline"
            className="border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link href="/promotions">
              View All Promotions
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
