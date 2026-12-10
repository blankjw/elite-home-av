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
  title: "Home Theater, Security Cameras & Wi-Fi in Nederland, Port Neches, Groves & Orange, TX | Elite Home AV",
  description:
    "Local home theater, patio audio, Lutron lighting, UniFi security cameras, and whole-home Wi-Fi installation serving Nederland, Port Neches, Groves, Vidor, and Orange, TX.",
  path: "/service-area/mid-county",
})

const faqs = [
  {
    question: "Which Mid-County and Orange County cities do you cover?",
    answer:
      "I regularly serve Nederland, Port Neches, Groves, Port Arthur, Vidor, Bridge City, and Orange, TX for both residential and commercial projects.",
  },
  {
    question: "Can you install outdoor patio TVs and speakers that hold up to Gulf Coast humidity?",
    answer:
      "Yes. I specify weather-rated outdoor displays, architectural soffit and landscape speakers, and rack-mounted Sonos amplification so patio systems stand up to Southeast Texas heat and moisture.",
  },
  {
    question: "Do you handle whole-home Wi-Fi upgrades for brick or large two-story homes?",
    answer:
      "Yes. Brick walls and foil-backed insulation kill standard mesh routers. Hardwired ceiling-mounted UniFi access points deliver full-speed Wi-Fi across every room and out onto the patio.",
  },
] as const

export default function MidCountyPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Home theater, security cameras, and Wi-Fi in Mid-County and Orange, TX",
            description:
              "Custom home theater, patio audio, Lutron lighting, UniFi security cameras, and managed Wi-Fi for Nederland, Port Neches, Groves, Vidor, and Orange, Texas.",
            path: "/service-area/mid-county",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Mid-County & Orange, TX", path: "/service-area/mid-county" },
          ]),
        ]}
      />
      <PageHero
        label="Mid-County & Orange, TX"
        title={
          <>
            Nederland, Port Neches,
            <br />
            Groves, and Orange.
          </>
        }
        description="Custom home theaters, outdoor patio AV, Lutron lighting, hardwired UniFi cameras, and rock-solid Wi-Fi across Mid-County and Orange County."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Full-service local integration</p>
              <h2>Clean installs built for Gulf Coast homes.</h2>
            </div>
            <p>
              From weather-ready covered patio TVs and Sonos audio to hardwired UniFi Wi-Fi and
              cameras, every install is scoped clearly up front and backed locally.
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
            <p className="e-kicker">Mid-County & Orange FAQ</p>
            <h2>Start with a quick call or walkthrough.</h2>
            <p>
              Tell me what you want to add or fix in Nederland, Port Neches, Groves, Vidor, or
              Orange and we will line up a straightforward plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="e-button">
                <span>Request a quote</span>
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
