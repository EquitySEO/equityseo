"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { navLinks } from "@/lib/site"
import { WhatsAppButton } from "@/components/cta-buttons"
import { Wordmark } from "@/components/wordmark"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#" aria-label="EquitySEO home">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#audit"
            className="hidden h-10 items-center rounded-full border border-border px-4 text-sm text-foreground transition-colors hover:bg-foreground/10 sm:inline-flex"
          >
            Free audit
          </a>
          <div className="hidden sm:block">
            <WhatsAppButton label="WhatsApp" size="sm" />
          </div>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border px-5 pb-6 pt-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {[...navLinks, { href: "#audit", label: "Free audit" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg text-foreground hover:bg-foreground/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex">
            <WhatsAppButton />
          </div>
        </nav>
      )}
    </header>
  )
}
