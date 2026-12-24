"use client"

import { useState } from "react"
import { categories, projects, type CategoryId } from "@/lib/projects"
import { SectionHeading } from "@/components/section-heading"
import { ProjectCard } from "@/components/project-card"

type Filter = CategoryId | "all"

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all")
  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="work-title"
          eyebrow="Portfolio & case studies"
          title={
            <>
              Work in <span className="italic">market</span>, not in a deck.
            </>
          }
          lede="Live client engagements across rentals, security, directories, media and measurement. Figures appear only once a client has verified them."
        />

        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = filter === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c.id)}
                className={`h-10 rounded-full border px-4 text-sm transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            )
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} case {visible.length === 1 ? "study" : "studies"}
      </p>

      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug} className="flex">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}
