export const categories = [
  { id: "all", label: "All" },
  { id: "local", label: "Local SEO & GBP" },
  { id: "paid", label: "Paid Search & Tracking" },
  { id: "web", label: "Web & Directory" },
  { id: "editorial", label: "Editorial & Media" },
] as const

export type CategoryId = Exclude<(typeof categories)[number]["id"], "all">

export type Project = {
  slug: string
  name: string
  domain?: string
  sector: string
  categories: CategoryId[]
  summary: string
  scope: string[]
  metrics: string[]
  screenshot?: { src: string; alt: string }
}

export const screenshotCaptureDate = "Dec 2026"

export const projects: Project[] = [
  {
    slug: "safe-rent-a-car",
    name: "Safe Rent A Car",
    domain: "saferentacar.in",
    sector: "Luxury, vintage & bridal car rental",
    categories: ["local", "web"],
    summary:
      "Rebuilt the on-page foundation for a premium rental fleet serving weddings and corporate travel across Delhi NCR, with every page routed toward an inquiry.",
    scope: [
      "H1–H3 hierarchy, grammar and copy cleanup sitewide",
      "Descriptive alt text across the fleet gallery",
      "Inquiry-first UX: WhatsApp, call and form capture on every page",
    ],
    metrics: ["Organic inquiries", "Call & WhatsApp leads"],
    screenshot: {
      src: "/images/work/saferentacar.png",
      alt: "Safe Rent A Car homepage: chauffeur hero with WhatsApp and Call buttons in the header and a Check Availability quote form",
    },
  },
  {
    slug: "groom-drive",
    name: "Groom Drive",
    domain: "groomdrive.com",
    sector: "Wedding luxury car rental",
    categories: ["local", "web"],
    summary:
      "Fleet-led landing architecture for flower-decorated wedding cars — Audi, BMW, Mercedes, Jaguar, Range Rover, Rolls Royce, Bentley, convertibles and vintage — mapped to NCR search demand.",
    scope: [
      "Model- and category-level pages for sedans, SUVs, convertibles and vintage",
      "Location intent coverage across Delhi NCR",
      "Booking inquiry flow built around WhatsApp",
    ],
    metrics: ["Ranking keywords", "Booking inquiries"],
    screenshot: {
      src: "/images/work/groomdrive.png",
      alt: "Groom Drive homepage: flower-decorated wedding sedan under the headline Not Just a Ride. A Grand Entrance, with Get a Quote and WhatsApp buttons",
    },
  },
  {
    slug: "safe-pso-bouncer",
    name: "Safe PSO Bouncer",
    sector: "Event security & bouncer deployment",
    categories: ["local"],
    summary:
      "Local SEO and Google Business Profile management for an event security provider staffing venues including Expo Centre Noida.",
    scope: [
      "Google Business Profile categories, services and posting cadence",
      "Venue- and event-type relevance signals",
      "Review acquisition and NAP consistency",
    ],
    metrics: ["GBP calls", "Map pack visibility"],
  },
  {
    slug: "trustin",
    name: "TrustIn.in",
    domain: "trustin.in",
    sector: "Local business directory",
    categories: ["web"],
    summary:
      "A WordPress local business directory on HivePress, styled with custom CSS and structured for scale with Rank Math.",
    scope: [
      "HivePress listings, categories and search architecture",
      "Custom CSS design layer over the base theme",
      "Rank Math schema, sitemaps and title templates",
    ],
    metrics: ["Indexed listings", "Organic sessions"],
    screenshot: {
      src: "/images/work/trustin.png",
      alt: "TrustIn.in homepage: Discover Verified Local Businesses headline above a keyword, location and category search bar",
    },
  },
  {
    slug: "prime-headline",
    name: "Prime Headline",
    domain: "primeheadline.com",
    sector: "Digital news publication",
    categories: ["editorial"],
    summary:
      "Search foundations for a digital newsroom: clean crawl paths, consistent heading hierarchy, topical clusters and Core Web Vitals headroom.",
    scope: [
      "Indexability and crawl budget review",
      "Heading hierarchy and article templates",
      "Topical authority mapping and Core Web Vitals tuning",
    ],
    metrics: ["Indexed articles", "Core Web Vitals pass rate"],
  },
  {
    slug: "tracking-architecture",
    name: "Tracking & Paid Search Architecture",
    sector: "Google Ads · GTM · Cloudflare",
    categories: ["paid"],
    summary:
      "Measurement plumbing behind paid search: Google Ads conversion tag AW-17911606371, Google Tag Manager, first-party tagging and Google Tag Gateway served through Cloudflare.",
    scope: [
      "Google Ads conversion actions and GTM container design",
      "First-party tagging via Cloudflare Workers and DNS",
      "Google Tag Gateway implementation",
    ],
    metrics: ["Conversion match rate", "Cost per lead"],
  },
]
