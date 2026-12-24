import { cities, site } from "@/lib/site"
import { faqs } from "@/lib/faqs"

export function JsonLd() {
  const orgId = `${site.url}/#organization`
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        email: site.email,
        telephone: site.phoneE164,
        description: site.description,
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${site.url}/#localbusiness`,
        name: site.name,
        url: site.url,
        image: `${site.url}/og.png`,
        telephone: site.phoneE164,
        email: site.email,
        parentOrganization: { "@id": orgId },
        address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
        areaServed: cities.map((name) => ({ "@type": "City", name })),
        knowsAbout: [
          "Technical SEO",
          "Local SEO",
          "Google Business Profile",
          "Google Ads",
          "Google Tag Manager",
          "First-party tagging",
          "Cloudflare Workers",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  )
}
