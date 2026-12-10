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
  title: "Home Theater, Security Cameras & UniFi Wi-Fi in Orange, Vidor & Bridge City, TX | Elite Home AV",
  description:
    "Custom home theater, outdoor patio TVs and Sonos audio, Lutron RadioRA 3 lighting and shades, UniFi Protect cameras, and commercial-grade Wi-Fi serving Orange, Vidor, and Bridge City, TX.",
  path: "/service-area/orange",
})

const faqs = [
  {
    question: "Do you serve all of Orange County including Vidor, Bridge City, and Mauriceville?",
    answer:
      "Yes. I regularly install and service residential and commercial systems across Orange, Vidor, Bridge City, Mauriceville, and Pinehurst.",
  },
  {
    question: "Can you set up storm-ready Wi-Fi and generator battery backup for my home or office in Orange?",
    answer:
      "Yes. I build clean UniFi racks with UPS battery backup to ride through standby generator transfer and automatic Starlink or cellular failover when primary internet lines drop.",
  },
  {
    question: "Do you handle Lutron motorized shades and RadioRA 3 lighting in Orange and Vidor?",
    answer:
      "Yes. I specify, install, and program Lutron RadioRA 3 keypads and motorized Lutron shades so rooms stay cool during Texas afternoons and dim cleanly in the evening.",
  },
] as const

export default function OrangePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Home theater, security cameras, and UniFi Wi-Fi in Orange, Vidor, and Bridge City, TX",
            description:
              "Custom home theater, Sonos patio audio, Lutron lighting and shades, UniFi cameras, and managed Wi-Fi for Orange, Vidor, Bridge City, and Orange County, Texas.",
            path: "/service-area/orange",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Orange, Vidor & Bridge City, TX", path: "/service-area/orange" },
          ]),
        ]}
      />
      <PageHero
        label="Orange County · Orange, Vidor & Bridge City"
        title={
          <>
            Orange, Vidor, and
            <br />
            Bridge City integration.
          </>
        }
        description="Home theaters, weather-rated patio AV and Sonos audio, Lutron RadioRA 3 lighting and shades, hardwired UniFi Protect cameras, and storm-ready Wi-Fi across Orange County."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">One installer across Orange County</p>
              <h2>Clean racks, sharp rooms, and local follow-through.</h2>
            </div>
            <p>
              Whether you are remodeling in Vidor, building in Bridge City, or upgrading an office
              or residence in Orange, you work directly with me from walkthrough through programming.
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
            <p className="e-kicker">Orange County FAQ</p>
            <h2>Let&apos;s walk your home or office.</h2>
            <p>
              Tell me what you want to upgrade in Orange, Vidor, Bridge City, or Mauriceville and we
              will put together a straight scope before anything gets mounted.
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
