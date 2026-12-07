"use client"

import { FormEvent, Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import { track } from "@vercel/analytics"
import { SiteCta } from "@/components/site-cta"
import { FieldError } from "@/components/ui/field"
import { CONTACT } from "@/lib/site"

const services = [
  "Home audio",
  "Home theater",
  "Lighting",
  "Surveillance & access control",
  "Automation",
  "Networking & integration",
  "Not sure yet",
]

type Status = "idle" | "submitting" | "saved" | "error"
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^(?:\+?1[ .-]?)?(?:\(\d{3}\)[ .-]?|\d{3}[ .-]?)\d{3}[ .-]?\d{4}$/

function validateFields({ name, phone, email, service, message }: Record<"name" | "phone" | "email" | "service" | "message", string>) {
  return {
    name: name.trim() ? undefined : "Enter your name.",
    phone: !phone.trim()
      ? "Enter your phone number."
      : phonePattern.test(phone.trim()) ? undefined : "Enter a 10-digit phone number, such as (409) 555-0123.",
    email: email.trim() && !emailPattern.test(email.trim()) ? "Enter an email address such as name@example.com." : undefined,
    service: services.includes(service) ? undefined : "Choose a solution or select Not sure yet.",
    message: message.trim() ? undefined : "Tell us a little about your project or service request.",
  }
}

function ContactFormInner() {
  const params = useSearchParams()
  const presetIntent = params.get("intent") === "existing_service" ? "existing_service" : "new_project"
  const presetService = params.get("service") || ""
  const [status, setStatus] = useState<Status>("idle")
  const [validationStarted, setValidationStarted] = useState(false)
  const [formData, setFormData] = useState({
    intent: presetIntent,
    name: "",
    phone: "",
    email: "",
    service: services.includes(presetService) ? presetService : "",
    message: "",
  })
  const errors = validationStarted ? validateFields(formData) : undefined

  function fieldProps(field: keyof ReturnType<typeof validateFields>) {
    const hasError = Boolean(errors?.[field])
    return {
      id: field,
      name: field,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? `${field}-error` : undefined,
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "submitting") return

    setValidationStarted(true)
    const firstError = Object.entries(validateFields(formData)).find(([, message]) => message)
    if (firstError) {
      setStatus("idle")
      const field = e.currentTarget.elements.namedItem(firstError[0])
      if (field instanceof HTMLElement) {
        requestAnimationFrame(() => field.focus())
      }
      return
    }

    setStatus("submitting")
    try {
      const res = await fetch("https://formspree.io/f/mkjnaddb", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error("Submission failed")
      track("contact_form_submitted", {
        intent: formData.intent,
        service: formData.service,
      })
      setStatus("saved")
    } catch {
      track("contact_form_error", { intent: formData.intent })
      setStatus("error")
    }
  }

  const fieldClass =
    "w-full bg-[#152942] border border-[#78899C] rounded-sm text-white placeholder-[#B8C3CF] px-3 py-3 text-sm focus:border-[#AAB6C5] aria-invalid:border-red-400 transition-colors"

  if (status === "saved") {
    return (
      <div className="border-t border-[#31445A] pt-8">
        <h2 className="text-xl font-medium text-white">Thank you for getting in touch.</h2>
        <p className="mt-3 text-[#C3CCD7] leading-relaxed">
          Your inquiry was accepted. John will follow up using the contact details you provided. For time-sensitive help, please call.
        </p>
        <div className="mt-6">
          <SiteCta href={CONTACT.phoneHref} variant="text">
            Call {CONTACT.phone}
          </SiteCta>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="border-t border-[#31445A] pt-8">
      <h2 className="text-xl font-medium text-white mb-6">{formData.intent === "existing_service" ? "Request service" : "Project inquiry"}</h2>
      {status === "error" ? (
        <p role="alert" className="mb-6 text-sm text-red-400">Your message could not be sent. Please try again or call {CONTACT.phone}.</p>
      ) : null}
      <div className="space-y-6">
        <fieldset className="text-sm text-[#C3CCD7]">
          <legend className="text-xs text-[#9BA7B5] mb-2">What do you need?</legend>
          <label className="mr-6 inline-flex min-h-11 items-center"><input type="radio" name="intent" checked={formData.intent === "new_project"} onChange={() => setFormData((p) => ({ ...p, intent: "new_project" }))} className="mr-2" />New project</label>
          <label className="inline-flex min-h-11 items-center"><input type="radio" name="intent" checked={formData.intent === "existing_service"} onChange={() => setFormData((p) => ({ ...p, intent: "existing_service" }))} className="mr-2" />Existing system / ELITE Care</label>
        </fieldset>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-xs text-[#9BA7B5] mb-2">Name</label>
            <input {...fieldProps("name")} autoComplete="name" required value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className={fieldClass} />
            <FieldError id="name-error" className="mt-2 text-red-300">{errors?.name}</FieldError>
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs text-[#9BA7B5] mb-2">Phone</label>
            <input {...fieldProps("phone")} autoComplete="tel" type="tel" required value={formData.phone} onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))} className={fieldClass} />
            <FieldError id="phone-error" className="mt-2 text-red-300">{errors?.phone}</FieldError>
          </div>
        </div>
        <div>
          <label htmlFor="email" className="block text-xs text-[#9BA7B5] mb-2">Email (optional)</label>
          <input {...fieldProps("email")} autoComplete="email" type="email" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} className={fieldClass} />
          <FieldError id="email-error" className="mt-2 text-red-300">{errors?.email}</FieldError>
        </div>
        <div>
          <label htmlFor="service" className="block text-xs text-[#9BA7B5] mb-2">Solution</label>
          <select {...fieldProps("service")} required value={formData.service} onChange={(e) => setFormData((p) => ({ ...p, service: e.target.value }))} className={`${fieldClass} bg-[#0B1526]`}>
            <option value="" disabled>Select a solution</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <FieldError id="service-error" className="mt-2 text-red-300">{errors?.service}</FieldError>
        </div>
        <div>
          <label htmlFor="message" className="block text-xs text-[#9BA7B5] mb-2">Details</label>
          <textarea {...fieldProps("message")} required rows={5} value={formData.message} onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))} className={`${fieldClass} resize-none`} />
          <FieldError id="message-error" className="mt-2 text-red-300">{errors?.message}</FieldError>
        </div>
        <p className="text-xs text-[#9BA7B5]">Your details are used to respond to your inquiry. Please don’t include passwords or access codes.</p>
        <button type="submit" disabled={status === "submitting"} className="e-button disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Send inquiry"}
        </button>
      </div>
    </form>
  )
}

export default function ContactForm() {
  return <Suspense fallback={<p className="text-sm text-[#9BA7B5]">Loading form…</p>}><ContactFormInner /></Suspense>
}
