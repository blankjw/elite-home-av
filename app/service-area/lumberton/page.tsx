import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo"
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema"
import { SOLUTIONS } from "@/lib/solutions"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Home Theater, Security Cameras & Smart Home in Lumberton, TX | Elite Home AV",
  description:
    "Based in Lumberton, TX. Custom home theater, whole-home audio, Lutron lighting, UniFi security cameras, gate access, and commercial-grade Wi-Fi for Lumberton homes and businesses.",
  path: "/service-area/lumberton",
})

const faqs = [
  {
    question: "Do you handle pre-wiring for new custom homes in Lumberton?",
    answer:
      "Yes. I work directly with Lumberton homeowners and custom builders at framing to run clean structured cabling for Wi-Fi access points, UniFi cameras, patio speakers, home theaters, and Lutron lighting before sheetrock goes up.",
  },
  {
    question: "Can you upgrade an existing Lumberton home without tearing up walls?",
    answer:
      "Yes. Most retrofit projects combine clean attic or crawlspace cable pulls, wireless Lutron keypads and shades, and rack-mounted Sonos and UniFi hardware so the house stays neat.",
  },
  {
    question: "Do your UniFi security cameras require a monthly cloud subscription?",
    answer:
      "No. UniFi Protect records locally on hardware you own, with fast mobile viewing, person and vehicle alerts, and zero monthly storage fees.",
  },
] as const

export default function LumbertonPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Home theater, security cameras, and smart home installation in Lumberton, TX",
            description:
              "Custom home theater, whole-home audio, Lutron lighting, UniFi security cameras, gate access, and commercial-grade networking in Lumberton, Texas.",
            path: "/service-area/lumberton",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Lumberton, TX", path: "/service-area/lumberton" },
          ]),
        ]}
      />
      <PageHero
        label="Lumberton, Texas"
        title={
          <>
            Lumberton home theater,
            <br />
            cameras, and networks.
          </>
        }
        description="Elite Home AV is based right here in Lumberton. I plan, wire, install, and support custom AV, Lutron lighting, UniFi security cameras, gate access, and full-property Wi-Fi."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Local from day one</p>
              <h2>Built clean for new construction and existing homes.</h2>
            </div>
            <p>
              Whether you are building in Lumberton or fixing slow Wi-Fi, patchy patio audio, or
              aging cameras in an existing home, you deal directly with me from walkthrough through
              handoff.
            </p>
          </div>

          <div className="e-capabilities">
            {SOLUTIONS.map((solution, idx) => (
              <Link
                key={solution.slug}
                href={`/services/${solution.slug}`}
                className="e-capability-row"
              >
                <span className="e-capability-num">{String(idx + 1).padStart(2, "0")}</span>
                <div className="e-capability-title">
                  <h3>{solution.title}</h3>
                </div>
                <p className="e-capability-copy">{solution.summary}</p>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="e-section e-obsidian">
        <div className="e-shell e-relationship">
          <div className="e-relationship-lead">
            <p className="e-kicker">Common questions</p>
            <h2>Straight answers before we start.</h2>
            <p>
              Have a framing set of plans or an existing house in Lumberton, Silsbee, or Kountze?
              Call or send your details and we will schedule a walkthrough.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="e-button">
                <span>Request a walkthrough</span>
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
