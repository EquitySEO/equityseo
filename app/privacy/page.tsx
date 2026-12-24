import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How EquitySEO handles the information you share through this website.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This policy explains what information EquitySEO receives through equityseo.com and how it is used.</p>
      <h2>Information you share</h2>
      <p>
        The audit form prepares a message containing your name, phone number, website, city and notes. It is sent only
        when you choose to send it through WhatsApp. Calls and emails you initiate are handled the same way.
      </p>
      <h2>How we use it</h2>
      <p>We use these details solely to respond to your inquiry and deliver requested services. We do not sell them.</p>
      <h2>Analytics</h2>
      <p>We may use privacy-conscious analytics and advertising measurement to understand site performance.</p>
      <h2>Contact</h2>
      <p>
        For access or deletion requests, email <a className="text-foreground underline" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  )
}
