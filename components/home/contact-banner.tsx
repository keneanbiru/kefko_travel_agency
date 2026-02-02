import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, Mail, Send, ArrowRight } from "lucide-react"

export function ContactBanner() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-primary">
          <div className="grid lg:grid-cols-2">
            {/* Content */}
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground sm:text-4xl">
                <span className="text-balance">Ready to start your adventure?</span>
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80">
                Contact us today and let our travel experts help you plan your perfect trip. 
                We&apos;re available via phone, email, or Telegram.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <a
                  href="tel:+251911123456"
                  className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 p-4 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
                >
                  <Phone className="h-5 w-5" />
                  <div>
                    <p className="text-xs text-primary-foreground/70">Call Us</p>
                    <p className="font-medium">+251 911 123 456</p>
                  </div>
                </a>
                <a
                  href="mailto:info@kefkotravel.com"
                  className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 p-4 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
                >
                  <Mail className="h-5 w-5" />
                  <div>
                    <p className="text-xs text-primary-foreground/70">Email</p>
                    <p className="font-medium">info@kefko.com</p>
                  </div>
                </a>
                <a
                  href="https://t.me/kefkotravel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 p-4 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
                >
                  <Send className="h-5 w-5" />
                  <div>
                    <p className="text-xs text-primary-foreground/70">Telegram</p>
                    <p className="font-medium">@kefkotravel</p>
                  </div>
                </a>
              </div>

              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  <Link href="/contact">
                    Get In Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Image */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop"
                alt="Airplane wing over clouds"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
