import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
const inter = Inter({ subsets: ["latin"] })
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import Navigation from "@/components/header/Header"
import Footer from "@/components/footer/Footer"

export const metadata: Metadata = {
  title: "GreenNest - Grow Happiness, One Plant at a Time",
  description:
    "Bring nature closer to home with our curated collection of plants, tools, and gardening essentials. Your green journey starts here.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <Suspense fallback={null}>{children}</Suspense>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
