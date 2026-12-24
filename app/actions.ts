"use server"

import { z } from "zod"
import { cities, services, whatsappLink } from "@/lib/site"

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{7,15}$/, "Enter a valid phone number"),
  website: z
    .string()
    .trim()
    .max(200, "URL is too long")
    .refine((v) => v === "" || /^(https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v), "Enter a valid website"),
  city: z.enum(cities, { message: "Choose a city" }),
  service: z.enum(services, { message: "Choose a service" }),
  message: z.string().trim().max(600, "Keep it under 600 characters"),
  company_fax: z.string().max(0),
})

export type AuditState =
  | { status: "idle" }
  | { status: "error"; errors: Partial<Record<string, string>> }
  | { status: "success"; whatsappUrl: string; name: string }

export async function requestAudit(_prev: AuditState, formData: FormData): Promise<AuditState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    website: String(formData.get("website") ?? ""),
    city: String(formData.get("city") ?? ""),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? ""),
    company_fax: String(formData.get("company_fax") ?? ""),
  }

  const result = schema.safeParse(raw)
  if (!result.success) {
    const errors: Record<string, string> = {}
    for (const issue of result.error.issues) {
      const key = String(issue.path[0])
      if (key === "company_fax") return { status: "idle" }
      errors[key] ??= issue.message
    }
    return { status: "error", errors }
  }

  const d = result.data
  const brief = [
    "Hi EquitySEO, I'd like a free audit.",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    d.website && `Website: ${d.website}`,
    `City: ${d.city}`,
    `Interested in: ${d.service}`,
    d.message && `Notes: ${d.message}`,
  ]
    .filter(Boolean)
    .join("\n")

  return { status: "success", whatsappUrl: whatsappLink(brief), name: d.name }
}
