"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export default function AccessOnboardingLookup() {
  const router = useRouter()
  const [site, setSite] = useState("")
  const [code, setCode] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const slug = site
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
    if (!slug) return
    const query = code.trim() ? `?code=${encodeURIComponent(code.trim())}` : ""
    router.push(`/access-onboarding/${encodeURIComponent(slug)}${query}`)
  }

  const fieldClass =
    "w-full bg-[#15171A] border border-[#2B2E33] rounded-none text-[#F4F1EA] placeholder-[#9C968B] px-3.5 py-3 text-sm focus:border-[#C4A267] focus:outline-none transition-colors"

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-5 border-t border-[#31445A] pt-8">
      <div>
        <label htmlFor="siteSlug" className="block text-xs text-[#9BA7B5] mb-2">
          Site Name
        </label>
        <input
          id="siteSlug"
          required
          placeholder="e.g. aspire-2b"
          value={site}
          onChange={(e) => setSite(e.target.value)}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="siteCode" className="block text-xs text-[#9BA7B5] mb-2">
          Site Access Code
        </label>
        <input
          id="siteCode"
          type="password"
          required
          placeholder="6-digit code from Elite Home AV"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className={fieldClass}
        />
      </div>
      <button type="submit" className="e-button">
        Open Onboarding Page
      </button>
    </form>
  )
}
