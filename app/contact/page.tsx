"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Facebook,
  Instagram,
  Loader2,
  CheckCircle,
} from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+251 911 123 456", "+251 911 789 012"],
    action: "tel:+251911123456",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@kefkotravel.com", "bookings@kefkotravel.com"],
    action: "mailto:info@kefkotravel.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["Bole Road, Atlas Building", "3rd Floor, Office 305", "Addis Ababa, Ethiopia"],
    action: "https://maps.google.com/?q=Bole+Road+Addis+Ababa+Ethiopia",
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Monday - Friday: 9AM - 6PM", "Saturday: 9AM - 1PM", "Sunday: Closed"],
    action: null,
  },
]

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/kefkotravel" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/kefkotravel" },
  { icon: Send, label: "Telegram", href: "https://t.me/kefkotravel" },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-foreground py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Get In Touch
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold text-background sm:text-5xl">
              <span className="text-balance">Contact Us</span>
            </h1>
            <p className="mt-4 text-lg text-background/80">
              Have questions about your trip? Need help with bookings? We&apos;re here to help. 
              Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info) => (
              <Card key={info.title} className="border-border bg-card">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <info.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-card-foreground">{info.title}</h3>
                  <div className="mt-2 space-y-1">
                    {info.details.map((detail) => (
                      <p key={detail} className="text-sm text-muted-foreground">
                        {info.action ? (
                          <a
                            href={info.action}
                            target={info.action.startsWith("http") ? "_blank" : undefined}
                            rel={info.action.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="hover:text-primary hover:underline"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">Send Us a Message</h2>
              <p className="mt-2 text-muted-foreground">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>

              {isSuccess ? (
                <Card className="mt-8 border-primary/30 bg-card">
                  <CardContent className="flex flex-col items-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-card-foreground">
                      Message Sent!
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      Thank you for contacting us. We&apos;ll respond to your inquiry shortly.
                    </p>
                    <Button
                      className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => {
                        setIsSuccess(false)
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          inquiryType: "",
                          message: "",
                        })
                      }}
                    >
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+251 9XX XXX XXX"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inquiryType">Inquiry Type *</Label>
                      <Select
                        value={formData.inquiryType}
                        onValueChange={(value) => handleChange("inquiryType", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="booking">Booking Inquiry</SelectItem>
                          <SelectItem value="pricing">Pricing Question</SelectItem>
                          <SelectItem value="packages">Tour Packages</SelectItem>
                          <SelectItem value="visa">Visa Assistance</SelectItem>
                          <SelectItem value="feedback">Feedback</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your travel plans or questions..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Map & Social */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">Visit Our Office</h2>
              <p className="mt-2 text-muted-foreground">
                Come visit us at our office in Bole, Addis Ababa.
              </p>

              {/* Map Embed */}
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5686!2d38.7851!3d9.0107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBole%20Road%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kefko Travel Agency Location"
                />
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-semibold text-foreground">Connect With Us</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Follow us on social media for travel tips and promotions
                </p>
                <div className="mt-4 flex items-center gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Quick Answers
          </h2>
          <p className="mt-2 text-muted-foreground">
            For immediate assistance, you can also reach us via:
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
            <a
              href="tel:+251911123456"
              className="flex items-center gap-2 rounded-full bg-primary/10 px-6 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="h-5 w-5" />
              Call Us Now
            </a>
            <a
              href="https://t.me/kefkotravel"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-primary/10 px-6 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Send className="h-5 w-5" />
              Chat on Telegram
            </a>
            <a
              href="mailto:info@kefkotravel.com"
              className="flex items-center gap-2 rounded-full bg-primary/10 px-6 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Mail className="h-5 w-5" />
              Send Email
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
