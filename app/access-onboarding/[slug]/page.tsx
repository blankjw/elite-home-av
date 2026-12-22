import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import AccessOnboardingWorkspace from "@/components/AccessOnboardingWorkspace"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = {
  title: "UniFi Access Onboarding | Elite Home AV",
  description:
    "Live UniFi Access onboarding guide and employee roster for Elite Home AV clients.",
  robots: {
    index: false,
    follow: false,
  },
}

const STEPS = [
  {
    num: "01",
    title: "Fill in your roster below",
    body: "Enter the office manager, door schedule, and employees who need front-door access. Come back and update this page anytime.",
  },
  {
    num: "02",
    title: "We load your team into UniFi Access",
    body: "Elite Home AV sets up your schedules, intercom call receivers, and user accounts, then sends each person an email invite.",
  },
  {
    num: "03",
    title: "Employees download UniFi Endpoint",
    body: "Each person installs the free UniFi Endpoint app on iPhone or Android and taps the invite link in their email to activate.",
  },
  {
    num: "04",
    title: "Tap, enter a PIN, or scan a card",
    body: "Once active, staff unlock the door with their phone, personal PIN on the intercom keypad, or an assigned NFC keycard or fob.",
  },
] as const

export default async function SiteOnboardingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  return (
    <>
      <PageHero
        label="Client Onboarding"
        title="UniFi Access setup &amp; live employee roster."
        description="Review the quick setup guide and app links below, then unlock your shared roster to add or update employees anytime."
      >
        <div className="border-t border-[#31445A] pt-8 space-y-3">
          <p className="text-sm text-[#9BA7B5]">Need help with setup?</p>
          <a
            href={CONTACT.phoneHref}
            className="block text-2xl font-medium text-white hover:text-[#AAB6C5] transition-colors"
          >
            {CONTACT.phone}
          </a>
          <a
            href={CONTACT.emailHref}
            className="block text-sm text-[#C3CCD7] hover:text-white transition-colors"
          >
            {CONTACT.email}
          </a>
        </div>
      </PageHero>

      <section className="contact-body">
        <div className="e-shell space-y-16">
          {/* Step 1: Overview & Apps */}
          <div className="space-y-10">
            <div>
              <p className="eyebrow mb-2">Step 1</p>
              <h2 className="text-2xl font-medium text-white">How UniFi Access Works</h2>
              <p className="mt-2 text-sm text-[#9BA7B5] max-w-2xl leading-relaxed">
                UniFi Access uses two free apps: one for everyday employees to unlock the door, and one for managers who add or remove staff.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((step) => (
                <div key={step.num} className="border border-[#2B2E33] bg-[#11151B]/80 p-5">
                  <p className="text-xs font-medium tracking-widest text-[#C4A267]">{step.num}</p>
                  <h3 className="mt-2 text-base font-medium text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-[#9BA7B5] leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>

            {/* App Downloads */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-[#2B2E33] bg-[#15171A] p-6 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C4A267]">For All Employees</p>
                  <h3 className="mt-1 text-lg font-medium text-white">UniFi Endpoint App</h3>
                  <p className="mt-2 text-sm text-[#C3CCD7] leading-relaxed">
                    Used by staff to accept their email invite, unlock the front door from their phone (Mobile Tap or button), and answer intercom visitor calls if assigned.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://apps.apple.com/app/unifi-identity-endpoint/id6450954172"
                    target="_blank"
                    rel="noreferrer"
                    className="border border-[#31445A] px-4 py-2 text-xs font-medium text-white hover:border-[#C4A267] hover:text-[#C4A267] transition-colors"
                  >
                    Download for iPhone (App Store)
                  </a>
                  <a
                    href="https://play.google.com/store/search?q=UniFi%20Endpoint&c=apps"
                    target="_blank"
                    rel="noreferrer"
                    className="border border-[#31445A] px-4 py-2 text-xs font-medium text-white hover:border-[#C4A267] hover:text-[#C4A267] transition-colors"
                  >
                    Download for Android (Google Play)
                  </a>
                </div>
              </div>

              <div className="border border-[#2B2E33] bg-[#15171A] p-6 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C4A267]">For Admins &amp; Office Managers</p>
                  <h3 className="mt-1 text-lg font-medium text-white">UniFi Access App &amp; Web Portal</h3>
                  <p className="mt-2 text-sm text-[#C3CCD7] leading-relaxed">
                    Used by designated managers to add new hires, deactivate departing staff, view door entry logs, change unlock schedules, and unlock doors remotely.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://apps.apple.com/app/unifi-access/id1578429007"
                    target="_blank"
                    rel="noreferrer"
                    className="border border-[#31445A] px-4 py-2 text-xs font-medium text-white hover:border-[#C4A267] hover:text-[#C4A267] transition-colors"
                  >
                    iPhone (App Store)
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.ui.access.app"
                    target="_blank"
                    rel="noreferrer"
                    className="border border-[#31445A] px-4 py-2 text-xs font-medium text-white hover:border-[#C4A267] hover:text-[#C4A267] transition-colors"
                  >
                    Android (Google Play)
                  </a>
                  <a
                    href="https://unifi.ui.com"
                    target="_blank"
                    rel="noreferrer"
                    className="border border-[#31445A] px-4 py-2 text-xs font-medium text-white hover:border-[#C4A267] hover:text-[#C4A267] transition-colors"
                  >
                    Web Portal (unifi.ui.com)
                  </a>
                </div>
              </div>
            </div>

            {/* Face Unlock & NFC Phone Tap Setup */}
            <div className="space-y-4">
              <div>
                <p className="eyebrow mb-2">Employee Setup</p>
                <h3 className="text-xl font-medium text-white">Setting Up Face Unlock &amp; NFC Phone Tap</h3>
                <p className="mt-1.5 text-sm text-[#9BA7B5]">
                  Once you accept your UniFi Endpoint email invite, it takes under a minute to turn on hands-free Face Unlock and phone tap.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-[#2B2E33] bg-[#15171A] p-6 space-y-3">
                  <p className="text-xs uppercase tracking-wider text-[#C4A267]">Facial Recognition</p>
                  <h4 className="text-base font-medium text-white">Face Unlock</h4>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-[#C3CCD7] leading-relaxed">
                    <li>Open the <strong className="text-white">UniFi Endpoint</strong> app on your phone.</li>
                    <li>Tap <strong className="text-white">Upload Face Photo for Face Unlock</strong> (or tap your profile icon &rarr; <strong className="text-white">Door Access &rarr; Face Photo</strong>).</li>
                    <li>Stand in good lighting with no sunglasses, masks, or glare, and slowly move your head to complete the circle. Tap <strong className="text-white">Done</strong>.</li>
                    <li><strong className="text-white">To unlock the door:</strong> Face the G3 Intercom and look straight at the camera for a second.</li>
                  </ol>
                </div>

                <div className="border border-[#2B2E33] bg-[#15171A] p-6 space-y-3">
                  <p className="text-xs uppercase tracking-wider text-[#C4A267]">Phone &amp; Watch Tap</p>
                  <h4 className="text-base font-medium text-white">NFC Phone Tap (Touch Pass &amp; Mobile Tap)</h4>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-[#C3CCD7] leading-relaxed">
                    <li>Open <strong className="text-white">UniFi Endpoint</strong> after accepting your invite.</li>
                    <li><strong className="text-white">Apple Wallet / Google Wallet (Touch Pass):</strong> Tap <strong className="text-white">Add to Apple Wallet</strong> or <strong className="text-white">Add to Google Wallet</strong> &rarr; <strong className="text-white">Add</strong>.</li>
                    <li><strong className="text-white">iPhone &amp; Apple Watch:</strong> Express Mode turns on automatically. Just tap your phone or watch to the G3 Intercom without opening any app (works offline too).</li>
                    <li><strong className="text-white">Android:</strong> Wake your phone screen and tap the back of the phone against the G3 Intercom.</li>
                    <li><strong className="text-white">Mobile Tap (App / Bluetooth):</strong> Keep Bluetooth on for UniFi Endpoint and tap your phone to the reader or press Unlock in the app.</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Day-to-day manager reference */}
            <div className="border border-[#2B2E33] bg-[#11151B]/60 p-6">
              <h3 className="text-base font-medium text-white">Quick Manager Reference (After Initial Setup)</h3>
              <div className="mt-4 grid md:grid-cols-3 gap-6 text-sm text-[#C3CCD7]">
                <div>
                  <p className="font-medium text-white">Adding a new hire</p>
                  <p className="mt-1 text-[#9BA7B5] leading-relaxed">
                    Open UniFi Access &rarr; Users &rarr; Add User. Enter their name and email, pick their access policy, and click Send Invitation.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-white">Removing an employee</p>
                  <p className="mt-1 text-[#9BA7B5] leading-relaxed">
                    Open UniFi Access &rarr; Users &rarr; select the person &rarr; Deactivate or Remove. Their phone, PIN, and card stop working immediately.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-white">Unlocking for deliveries</p>
                  <p className="mt-1 text-[#9BA7B5] leading-relaxed">
                    When a visitor rings the intercom, assigned receivers get a live video call in the app with a one-tap Unlock button.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Live Persistent Workspace */}
          <AccessOnboardingWorkspace slug={slug} />
        </div>
      </section>
    </>
  )
}
