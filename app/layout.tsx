import type { Metadata, Viewport } from "next"
import { Geist, Instrument_Serif } from "next/font/google"
import { site } from "@/lib/site"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
})

const title = "EquitySEO — SEO, Local Search & Google Ads in Delhi NCR"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — EquitySEO" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "SEO agency Delhi NCR",
    "local SEO Faridabad",
    "Google Business Profile optimization",
    "Google Ads management Noida",
    "technical SEO Gurgaon",
    "first-party tracking",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "EquitySEO — SEO, local search, Google Ads and tracking in Delhi NCR" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
}

export const viewport: Viewport = {
  themeColor: "#090B0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${instrument.variable} bg-background`}>
      <body>{children}</body>
    </html>
  )
}
