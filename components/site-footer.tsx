import Link from "next/link"
import { cities, navLinks, phoneLink, site, whatsappLink } from "@/lib/site"
import { Wordmark } from "@/components/wordmark"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Wordmark />
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            SEO, local search, Google Ads and first-party tracking for inquiry-driven businesses across Delhi NCR.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3 lg:col-span-2">
          <h2 className="text-sm font-medium text-foreground">Site</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={`/${l.href}`} className="hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/#audit" className="hover:text-foreground">
                Free audit
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-3 lg:col-span-3">
          <h2 className="text-sm font-medium text-foreground">Service area</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{cities.join(" · ")}</p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-3">
          <h2 className="text-sm font-medium text-foreground">Contact</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={phoneLink} className="tabular-nums hover:text-foreground">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-foreground">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
