import { Plus } from "lucide-react"
import { faqs } from "@/lib/faqs"
import { SectionHeading } from "@/components/section-heading"

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Straight answers." />
        </div>
        <div className="flex flex-col gap-3 lg:col-span-7">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-surface open:bg-forest">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
