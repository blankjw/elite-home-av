import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import AccessOnboardingLookup from "@/components/AccessOnboardingLookup"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = {
  title: "UniFi Access Onboarding | Elite Home AV",
  description: "Client onboarding portal for UniFi Access door control systems.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function AccessOnboardingIndexPage() {
  return (
    <>
      <PageHero
        label="Client Onboarding"
        title="Open your UniFi Access onboarding sheet."
        description="Enter your site name and access code provided by Elite Home AV to view or update your employee roster."
      >
        <div className="border-t border-[#31445A] pt-8 space-y-2">
          <p className="text-sm text-[#9BA7B5]">Need your site code?</p>
          <a
            href={CONTACT.phoneHref}
            className="block text-2xl font-medium text-white hover:text-[#AAB6C5] transition-colors"
          >
            {CONTACT.phone}
          </a>
        </div>
      </PageHero>

      <section className="contact-body">
        <div className="e-shell">
          <AccessOnboardingLookup />
        </div>
      </section>
    </>
  )
}
