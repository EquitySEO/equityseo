import { Mail } from "lucide-react"
import { cities, site } from "@/lib/site"
import { AuditForm } from "@/components/audit-form"
import { CallButton, WhatsAppButton } from "@/components/cta-buttons"
import { SectionHeading } from "@/components/section-heading"

export function ContactSection() {
  return (
    <section id="audit" aria-labelledby="audit-title" className="bg-forest">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading
            id="audit-title"
            eyebrow="Free audit"
            title={
              <>
                See where your <span className="italic">equity</span> is leaking.
              </>
            }
            lede="Share a few details and we'll review your search visibility, Google Business Profile and tracking — then tell you what to fix first."
          />

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <WhatsAppButton />
            <CallButton />
          </div>

          <a
            href={`mailto:${site.email}`}
            className="inline-flex w-fit items-center gap-2 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            <Mail className="size-4" aria-hidden="true" />
            {site.email}
          </a>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Delhi NCR coverage</h3>
            <ul className="flex flex-wrap gap-2">
              {cities.map((c) => (
                <li key={c} className="rounded-full border border-border px-3 py-1.5 text-sm">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <AuditForm />
        </div>
      </div>
    </section>
  )
}
