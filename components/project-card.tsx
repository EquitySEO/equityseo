import { ArrowUpRight, Check, ImageIcon } from "lucide-react"
import { categories, type Project } from "@/lib/projects"

const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? id

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex w-full flex-col overflow-hidden rounded-[20px] bg-card text-card-foreground">
      <div
        role="img"
        aria-label={`Screenshot placeholder for ${project.name} — pending client approval`}
        className="relative m-2 flex aspect-[16/10] flex-col justify-between rounded-[14px] bg-forest p-4 text-foreground"
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="ml-2 truncate rounded-full bg-background/40 px-3 py-0.5 text-xs text-muted-foreground">
            {project.domain ?? "private implementation"}
          </span>
        </div>
        <div className="flex flex-col items-start gap-2" aria-hidden="true">
          <p className="font-serif text-3xl leading-none">{project.name}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-foreground/30 px-2.5 py-1 text-xs text-muted-foreground">
            <ImageIcon className="size-3.5" />
            Screenshot pending client approval
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 px-6 pb-6 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span key={c} className="rounded-full bg-card-muted px-2.5 py-1 text-xs font-medium text-card-muted-foreground">
              {labelFor(c)}
            </span>
          ))}
        </div>

        <header className="flex flex-col gap-1">
          <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
          <p className="text-sm text-card-muted-foreground">{project.sector}</p>
        </header>

        <p className="leading-relaxed text-card-muted-foreground">{project.summary}</p>

        <ul className="flex flex-col gap-2 text-sm">
          {project.scope.map((s) => (
            <li key={s} className="flex gap-2.5 leading-relaxed">
              <Check className="mt-0.5 size-4 shrink-0 text-forest-raised" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>

        <dl className="mt-auto grid grid-cols-2 gap-2 border-t border-card-border pt-5">
          {project.metrics.map((m) => (
            <div key={m} className="flex flex-col gap-1 rounded-xl border border-dashed border-card-border p-3">
              <dt className="text-xs text-card-muted-foreground">{m}</dt>
              <dd className="text-sm font-medium">Pending verification</dd>
            </div>
          ))}
        </dl>

        {project.domain && (
          <a
            href={`https://${project.domain}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
          >
            Visit {project.domain}
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  )
}
