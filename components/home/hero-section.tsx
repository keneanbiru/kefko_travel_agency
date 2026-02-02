import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="text-center lg:text-left">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">
              Kefko Travel Agency
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight text-background sm:text-5xl lg:text-6xl">
              <span className="text-balance">Your next trip starts here</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-background/80">
              Discover extraordinary destinations with Ethiopia&apos;s premier travel agency. 
              From flights to visa assistance, we make your journey seamless and memorable.
            </p>
            <p className="mt-2 font-serif text-xl italic text-primary">
              Let&apos;s fly together
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button
                asChild
                size="lg"
                className="w-full bg-primary px-8 text-primary-foreground hover:bg-primary/90 sm:w-auto"
              >
                <Link href="/booking">
                  Book Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-background/30 bg-transparent text-background hover:bg-background/10 sm:w-auto"
              >
                <Link href="/promotions">View Packages</Link>
              </Button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-background/10">
                  <img
                    src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=400&h=500&fit=crop"
                    alt="Lalibela Rock Churches in Ethiopia"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-background/10">
                  <img
                    src="https://images.unsplash.com/photo-1569974498991-d3c12a504f95?w=400&h=300&fit=crop"
                    alt="Airplane in the sky"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-background/10">
                  <img
                    src="https://images.unsplash.com/photo-1586611292717-f828b167408c?w=400&h=300&fit=crop"
                    alt="Ethiopian landscape"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-background/10">
                  <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=500&fit=crop"
                    alt="Luxury hotel resort"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-xl border border-background/10 bg-card p-4 shadow-2xl lg:left-auto lg:right-0 lg:translate-x-0">
              <div className="flex items-center gap-6 text-card-foreground">
                <div className="text-center">
                  <p className="text-2xl font-bold">500+</p>
                  <p className="text-xs text-muted-foreground">Destinations</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold">15k+</p>
                  <p className="text-xs text-muted-foreground">Happy Travelers</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <p className="text-2xl font-bold">10+</p>
                  <p className="text-xs text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
