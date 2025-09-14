import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google" // Changed import to Inter
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" }) // Defined Inter font

export const metadata: Metadata = {
  title: "Lab 1",
  description: "Created with v0",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
