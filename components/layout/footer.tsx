import Link from "next/link"
import { Plane, Phone, Mail, MapPin, Clock, Facebook, Instagram, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  services: [
    { label: "Flights & Trains", href: "/services#flights" },
    { label: "Hotels", href: "/services#hotels" },
    { label: "Tours & Excursions", href: "/services#tours" },
    { label: "Car Rentals", href: "/services#car-rentals" },
    { label: "Visa Assistance", href: "/services#visa" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Promotions", href: "/promotions" },
    { label: "Contact", href: "/contact" },
    { label: "Book Now", href: "/booking" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Plane className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-bold">Kefko Travel</span>
            </Link>
            <p className="text-sm text-background/70">
              Your trusted travel partner in Addis Ababa, Ethiopia. Let&apos;s fly together!
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-background/70">
                <Phone className="h-4 w-4" />
                <span>+251 911 123 456</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <Mail className="h-4 w-4" />
                <span>info@kefkotravel.com</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <MapPin className="h-4 w-4" />
                <span>Bole Road, Addis Ababa</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <Clock className="h-4 w-4" />
                <span>Mon-Sat: 9AM - 6PM</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Newsletter</h3>
            <p className="mb-4 text-sm text-background/70">
              Subscribe to get the latest deals and travel updates.
            </p>
            <form className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="border-background/30 bg-background/10 text-background placeholder:text-background/50"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/20 pt-8 md:flex-row">
          <p className="text-sm text-background/70">
            &copy; {new Date().getFullYear()} Kefko Travel Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 transition-colors hover:text-background"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 transition-colors hover:text-background"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://t.me/kefkotravel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 transition-colors hover:text-background"
              aria-label="Telegram"
            >
              <Send className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
