import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Portfolio } from "@/components/portfolio"
import { Capabilities } from "@/components/capabilities"
import { Process } from "@/components/process"
import { Faq } from "@/components/faq"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"
import { JsonLd } from "@/components/json-ld"

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Portfolio />
        <Capabilities />
        <Process />
        <Faq />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
