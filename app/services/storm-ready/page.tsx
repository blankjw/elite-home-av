import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { EditorialImage } from "@/components/editorial-image"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo"
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Hurricane-Ready Home & Small Business Networks | Southeast Texas | Elite Home AV",
  description:
    "Keep Wi-Fi, cameras, and office networks running through Gulf Coast storms and generator transfer with UniFi dual-WAN failover, UPS battery backup, and clean rack installs in Lumberton and Beaumont, TX.",
  path: "/services/storm-ready",
})

const scopeItems = [
  {
    num: "01",
    title: "Generator Transfer Protection (UPS)",
    copy: "Standby generators take 10 to 30 seconds to transfer power. A properly sized rack UPS keeps your UniFi gateway, PoE switches, cameras, and Wi-Fi from rebooting every time power flickers.",
  },
  {
    num: "02",
    title: "Automatic Dual-WAN Failover",
    copy: "Pair your primary fiber or cable internet with automatic Starlink or 5G cellular failover inside a UniFi gateway so point-of-sale terminals, phones, and cameras stay reachable when lines go down.",
  },
  {
    num: "03",
    title: "Small-Business Network Checkups",
    copy: "Clean rack remediation, VLAN separation for office vs. guest Wi-Fi, reliable PoE switching, and documented cabling for Southeast Texas medical clinics, offices, and shops.",
  },
  {
    num: "04",
    title: "Surge & Clean Rack Infrastructure",
    copy: "Proper surge suppression, labeled patch panels, and ventilated rack layout designed for Southeast Texas heat, humidity, and lightning season.",
  },
] as const

const faqs = [
  {
    question: "Why does my Wi-Fi drop out even when I have a whole-home standby generator?",
    answer:
      "Whole-home generators need several seconds to start and switch over, which hard-reboots your modem, router, and cameras. Putting the network rack on a clean UPS bridges that transfer gap seamlessly.",
  },
  {
    question: "Can UniFi automatically fail over to Starlink or cellular if Spectrum or AT&T goes down?",
    answer:
      "Yes. UniFi gateways support automatic dual-WAN failover so traffic shifts to your backup connection in seconds and switches back automatically once primary service returns.",
  },
  {
    question: "Do you work on small business offices as well as homes in Southeast Texas?",
    answer:
      "Yes. I handle UniFi networks, clean rack builds, guest and staff Wi-Fi segmentation, and reliability upgrades for small businesses across Lumberton, Beaumont, Mid-County, and Orange.",
  },
] as const

export default function StormReadyPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Hurricane-ready home and small-business UniFi networks in Southeast Texas",
            description:
              "UPS battery backup, dual-WAN internet failover, surge protection, and small-business UniFi network engineering across Lumberton, Beaumont, and Southeast Texas.",
            path: "/services/storm-ready",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/services" },
            { name: "Hurricane-ready networks", path: "/services/storm-ready" },
          ]),
        ]}
      />
      <PageHero
        label="Gulf Coast Reliability"
        title={
          <>
            Storm-ready networks.
            <br />
            Built to stay online.
          </>
        }
        description="Whole-home generators keep the lights on, but power transfer glitches and downed cable lines still knock out Wi-Fi and cameras. I build UniFi racks with clean UPS backup and automatic failover for Southeast Texas homes and small businesses."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="mb-14 overflow-hidden">
            <EditorialImage
              name="integrated-rack"
              alt="In-wall equipment rack with illuminated network ports, patch cables, four amplifiers, control processor, receiver and power conditioner"
              priority
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Designed for Southeast Texas weather</p>
              <h2>No dropped calls on generator transfer. No dead office networks.</h2>
            </div>
            <p>
              Whether you just installed a standby generator at home or run a clinic or office that
              cannot afford downtime, a properly backed-up UniFi core keeps everything running
              quietly in the background.
            </p>
          </div>

          <div className="e-capabilities">
            {scopeItems.map((item) => (
              <div key={item.num} className="e-capability-row">
                <span className="e-capability-num">{item.num}</span>
                <div className="e-capability-title">
                  <h3>{item.title}</h3>
                </div>
                <p className="e-capability-copy">{item.copy}</p>
                <span aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="e-section e-obsidian">
        <div className="e-shell e-relationship">
          <div className="e-relationship-lead">
            <p className="e-kicker">Storm-Ready FAQ</p>
            <h2>Schedule a network check before storm season.</h2>
            <p>
              I walk your home or office in Lumberton, Beaumont, Mid-County, or Orange, inspect your
              existing wiring and rack, and give you a clear plan with zero fluff.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact?service=Networking+%26+integration" className="e-button">
                <span>Request a network check</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a href={CONTACT.phoneHref} className="e-text-link">
                Call {CONTACT.phone}
              </a>
            </div>
          </div>

          <ol className="e-process">
            {faqs.map((item, idx) => (
              <li key={item.question}>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
