import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteFooter } from "@/components/site-footer"

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-5 py-16 md:py-24">
        <Link href="/" className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to EquitySEO
        </Link>
        <h1 className="font-serif text-5xl tracking-tight">{title}</h1>
        <div className="flex flex-col gap-5 leading-relaxed text-muted-foreground [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
