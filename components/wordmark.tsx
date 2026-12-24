export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-lg bg-forest-raised font-serif text-lg leading-none text-foreground"
      >
        E
      </span>
      <span className="font-serif text-2xl leading-none tracking-tight text-foreground">
        Equity<span className="italic">SEO</span>
      </span>
    </span>
  )
}
