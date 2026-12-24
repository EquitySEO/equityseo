import { Code2, LayoutTemplate, MapPinned, MousePointerClick, ShieldCheck } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const items = [
  {
    icon: Code2,
    title: "Technical SEO",
    body: "Crawlability, indexation, heading hierarchy, internal linking and Core Web Vitals — the structure rankings are built on.",
    deliverables: ["Crawl & index audit", "Template-level fixes", "CWV tuning"],
  },
  {
    icon: MapPinned,
    title: "Local SEO & GBP",
    body: "Google Business Profile categories, services, posts and reviews, aligned with city-level pages for every NCR market you serve.",
    deliverables: ["GBP management", "NAP consistency", "City landing pages"],
  },
  {
    icon: MousePointerClick,
    title: "Google Ads Management",
    body: "Search campaigns structured by intent and city, optimised against tracked calls, WhatsApp clicks and form leads — not impressions.",
    deliverables: ["Campaign architecture", "Conversion actions", "Weekly bid & query review"],
  },
  {
    icon: ShieldCheck,
    title: "First-Party Tracking & Cloudflare",
    body: "Google Tag Manager, first-party tagging and Google Tag Gateway served through Cloudflare Workers and DNS for durable, accurate measurement.",
    deliverables: ["GTM containers", "Cloudflare Workers", "Google Tag Gateway"],
  },
  {
    icon: LayoutTemplate,
    title: "Web Architecture",
    body: "Inquiry-first builds and rebuilds in Wix Studio, Wix Editor and WordPress — including HivePress directories structured with Rank Math.",
    deliverables: ["Wix Studio / Editor", "WordPress & HivePress", "Rank Math schema"],
  },
]

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="bg-forest">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          id="capabilities-title"
          eyebrow="Capabilities"
          title={
            <>
              Five disciplines, <span className="italic">one ledger.</span>
            </>
          }
          lede="Organic, local and paid search share the same tracking layer, so each channel's contribution is visible and every fix is accountable."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, body, deliverables }) => (
            <li key={title} className="flex flex-col gap-5 bg-forest p-7 transition-colors hover:bg-forest-raised">
              <span className="flex size-11 items-center justify-center rounded-xl bg-forest-raised">
                <Icon className="size-5 text-foreground" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5" aria-label={`${title} deliverables`}>
                {deliverables.map((d) => (
                  <li key={d} className="rounded-full border border-border px-2.5 py-1 text-xs text-foreground/85">
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 bg-foreground p-7 text-background">
            <p className="font-serif text-3xl leading-tight text-balance">Not sure which lever moves first?</p>
            <a
              href="#audit"
              className="inline-flex h-11 w-fit items-center rounded-full bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-forest"
            >
              Start with an audit
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
