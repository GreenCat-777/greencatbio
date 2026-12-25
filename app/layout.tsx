import type React from "react"
import type { Metadata } from "next"
import { Chakra_Petch, Geist_Mono, Literata } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import KofiWidget from "@/components/KofiWidget"
import SiteHeader from "@/components/site-header"
import Script from "next/script"
import "./globals.css"

const chakra = Chakra_Petch({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-chakra" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const literata = Literata({ subsets: ["latin"], variable: "--font-literata" })

const description = "I jailbreak Kindles and put Linux on them. Scripts, Linux ports, docs, and how to reach me."

export const metadata: Metadata = {
  metadataBase: new URL("https://www.greencat777.xyz"),
  title: "GreenCat777 | Kindle jailbreaking and Linux ports",
  description,
  openGraph: {
    type: "website",
    title: "GreenCat777",
    description,
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GreenCat777",
    description,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${chakra.variable} ${geistMono.variable} ${literata.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <Analytics />
        <KofiWidget />

        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9161990347608428"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
