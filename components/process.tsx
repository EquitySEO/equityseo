import { SectionHeading } from "@/components/section-heading"

const steps = [
  {
    title: "Audit",
    body: "Indexation, on-page structure, Google Business Profile, ad accounts and existing tags — reviewed against how your buyers actually search.",
  },
  {
    title: "Architecture & Tracking",
    body: "Page and city structure is mapped, and calls, WhatsApp clicks and form leads are wired into GTM and Google Ads before spend scales.",
  },
  {
    title: "Execution",
    body: "Technical fixes, content, GBP management and campaigns ship in focused sprints, each tied to a measurable outcome.",
  },
  {
    title: "Compounding ROI",
    body: "Rankings, reviews and conversion data accumulate. Budget shifts toward what the ledger proves, and the equity keeps building.",
  },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        id="process-title"
        eyebrow="Process"
        title={
          <>
            From audit to <span className="italic">compounding</span> returns.
          </>
        }
      />

      <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-4 rounded-[20px] border border-border bg-surface p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-foreground font-medium tabular-nums text-background">
                {i + 1}
              </span>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-3xl leading-tight">{s.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
