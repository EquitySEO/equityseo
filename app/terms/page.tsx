import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the EquitySEO website.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>By using equityseo.com you agree to these terms.</p>
      <h2>Website content</h2>
      <p>
        Content on this site describes our services and past engagements. Case-study figures are published only after
        client verification and do not guarantee specific results for other businesses.
      </p>
      <h2>Engagements</h2>
      <p>Services are delivered under a separate written agreement that defines scope, fees and timelines.</p>
      <h2>Third-party links</h2>
      <p>Links to client websites and third-party platforms are provided for reference; we are not responsible for their content.</p>
    </LegalPage>
  )
}
