import React from "react"
import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const _dmSans = DM_Sans({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Kefko Travel Agency - Your Next Trip Starts Here',
  description: 'Kefko Travel Agency in Addis Ababa, Ethiopia offers flights, hotels, tours, car rentals, and visa assistance. Let\'s fly together!',
  keywords: ['travel agency', 'Ethiopia', 'Addis Ababa', 'flights', 'hotels', 'tours', 'visa assistance'],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
