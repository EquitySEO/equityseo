import Image from "next/image"
import { ArrowRight, MapPin } from "lucide-react"
import { WhatsAppButton } from "@/components/cta-buttons"

const proof = [
  { value: "9", label: "NCR cities in active coverage" },
  { value: "6", label: "Live engagements documented below" },
  { value: "5", label: "Disciplines under one accountable team" },
  { value: "0", label: "Unverified metrics published" },
]

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 md:px-8 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="flex flex-col gap-8 lg:col-span-7 lg:pt-6">
          <p className="rise inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4 text-whatsapp" aria-hidden="true" />
            Serving Delhi NCR · Faridabad to Meerut
          </p>

          <h1
            id="hero-title"
            className="rise font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-[5.5rem]"
            style={{ animationDelay: "80ms" }}
          >
            Search equity that <span className="italic">compounds</span> — organic and paid.
          </h1>

          <p
            className="rise max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
            style={{ animationDelay: "160ms" }}
          >
            Technical SEO, Google Business Profile, Google Ads and first-party tracking for NCR businesses that live on
            inquiries. Every ranking, call and WhatsApp message is engineered to be measured.
          </p>

          <div className="rise flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <WhatsAppButton />
            <a
              href="#audit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-base font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Request a free audit
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="rise relative lg:col-span-5" style={{ animationDelay: "200ms" }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border border-border">
            <Image
              src="/images/hero-ncr.png"
              alt="Aerial night view of an NCR expressway interchange with light trails"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5 pt-20">
              <figcaption className="flex items-end justify-between gap-4 text-sm">
                <span className="text-foreground">Built for how NCR searches</span>
                <span className="text-muted-foreground">Maps · Search · Ads</span>
              </figcaption>
            </div>
          </div>
        </figure>
      </div>

      <div className="border-y border-border bg-surface">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
          {proof.map((p, i) => (
            <div
              key={p.label}
              className={`flex flex-col gap-1 py-6 ${i % 2 === 1 ? "pl-5 md:pl-8" : ""} ${
                i > 0 ? "lg:border-l lg:border-border lg:pl-8" : ""
              } ${i % 2 === 1 ? "border-l border-border" : ""} ${i > 1 ? "border-t border-border lg:border-t-0" : ""}`}
            >
              <dt className="order-2 text-sm leading-snug text-muted-foreground">{p.label}</dt>
              <dd className="order-1 font-serif text-4xl tabular-nums text-foreground">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
