import { MessageCircle, Phone } from "lucide-react"
import { phoneLink, site, whatsappLink } from "@/lib/site"

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-offset-2"

export function WhatsAppButton({
  label = "Chat on WhatsApp",
  message,
  size = "md",
}: {
  label?: string
  message?: string
  size?: "sm" | "md"
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp-hover ${
        size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-6 text-base"
      }`}
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      {label}
      <span className="sr-only">(opens WhatsApp in a new tab)</span>
    </a>
  )
}

export function CallButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <a
      href={phoneLink}
      className={`${base} h-12 border px-6 text-base ${
        tone === "dark"
          ? "border-border text-foreground hover:bg-foreground/10"
          : "border-card-border text-card-foreground hover:bg-card-foreground/5"
      }`}
    >
      <Phone className="size-4" aria-hidden="true" />
      <span>
        Call <span className="tabular-nums">{site.phoneDisplay}</span>
      </span>
    </a>
  )
}
