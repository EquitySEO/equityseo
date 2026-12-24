"use client"

import { useActionState } from "react"
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react"
import { requestAudit, type AuditState } from "@/app/actions"
import { cities, services } from "@/lib/site"

const field =
  "h-12 w-full rounded-xl border border-card-border bg-card-muted px-4 text-base text-card-foreground placeholder:text-card-muted-foreground/70 focus:border-card-foreground focus:outline-none aria-[invalid=true]:border-red-700"

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-card-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export function AuditForm() {
  const [state, action, pending] = useActionState<AuditState, FormData>(requestAudit, { status: "idle" })
  const errors = state.status === "error" ? state.errors : {}
  const err = (k: string) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  })

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-start gap-5 rounded-[20px] bg-card p-8 text-card-foreground" role="status">
        <CheckCircle2 className="size-8 text-forest-raised" aria-hidden="true" />
        <h3 className="font-serif text-3xl">Brief ready, {state.name.split(" ")[0]}.</h3>
        <p className="leading-relaxed text-card-muted-foreground">
          Send it on WhatsApp and we&apos;ll reply with next steps for your audit.
        </p>
        <a
          href={state.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-whatsapp px-6 font-medium text-whatsapp-foreground transition-colors hover:bg-whatsapp-hover"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Send brief on WhatsApp
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-5 rounded-[20px] bg-card p-6 text-card-foreground md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required maxLength={80} className={field} {...err("name")} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="+91"
            className={field}
            {...err("phone")}
          />
        </Field>
      </div>

      <Field id="website" label="Website" optional error={errors.website}>
        <input
          id="website"
          name="website"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="yourbusiness.com"
          className={field}
          {...err("website")}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="city" label="City" error={errors.city}>
          <select id="city" name="city" required defaultValue="" className={field} {...err("city")}>
            <option value="" disabled>
              Select city
            </option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field id="service" label="Focus" error={errors.service}>
          <select id="service" name="service" required defaultValue="" className={field} {...err("service")}>
            <option value="" disabled>
              Select service
            </option>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="What should we look at?" optional error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={3}
          maxLength={600}
          className={`${field} h-auto py-3 leading-relaxed`}
          {...err("message")}
        />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company_fax">Leave blank</label>
        <input id="company_fax" name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-card-foreground px-6 font-medium text-card transition-colors hover:bg-forest-raised disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
        Request free audit
        {!pending && <ArrowRight className="size-4" aria-hidden="true" />}
      </button>
      <p className="text-xs leading-relaxed text-card-muted-foreground">
        Your brief is sent via WhatsApp. No spam, no newsletters.
      </p>
    </form>
  )
}
