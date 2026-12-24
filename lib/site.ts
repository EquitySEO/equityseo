export const site = {
  name: "EquitySEO",
  url: "https://equityseo.com",
  tagline: "Search equity for Delhi NCR businesses",
  description:
    "EquitySEO builds compounding search equity for Delhi NCR businesses — technical SEO, local search and Google Business Profile, Google Ads, first-party tracking and conversion-focused web builds.",
  email: "hello@equityseo.com",
  // Placeholder contact numbers: replace with the verified business line before launch.
  phoneDisplay: "+91 00000 00000",
  phoneE164: "+910000000000",
  whatsappNumber: "910000000000",
} as const

export const cities = [
  "Faridabad",
  "Delhi",
  "Noida",
  "Greater Noida",
  "Gurgaon",
  "Ghaziabad",
  "Sonipat",
  "Panipat",
  "Meerut",
] as const

export const services = [
  "Technical SEO",
  "Local SEO & Google Business Profile",
  "Google Ads Management",
  "First-Party Tracking & Cloudflare",
  "Website Build (Wix / WordPress)",
  "Not sure yet — need an audit",
] as const

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
] as const

export function whatsappLink(message = "Hi EquitySEO, I'd like to discuss search growth for my business.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const phoneLink = `tel:${site.phoneE164}`
