export function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  tone = "dark",
}: {
  id: string
  eyebrow: string
  title: React.ReactNode
  lede?: string
  tone?: "dark" | "light"
}) {
  const muted = tone === "dark" ? "text-muted-foreground" : "text-card-muted-foreground"
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <p className={`text-sm font-medium uppercase tracking-[0.18em] ${muted}`}>{eyebrow}</p>
      <h2 id={id} className="font-serif text-4xl leading-[1.02] tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
      {lede && <p className={`max-w-2xl text-lg leading-relaxed text-pretty ${muted}`}>{lede}</p>}
    </div>
  )
}
