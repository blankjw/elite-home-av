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
  title: "Home Theater, UniFi Wi-Fi & Security Cameras in Silsbee & Kountze, TX | Elite Home AV",
  description:
    "Local Hardin County installer based just down the road in Lumberton. Custom home theater, Sonos patio audio, Lutron lighting and shades, UniFi cameras, gate access, and whole-property Wi-Fi in Silsbee and Kountze, TX.",
  path: "/service-area/silsbee",
})

const faqs = [
  {
    question: "Can you get reliable Wi-Fi and cameras out to a barn, workshop, or front gate on acreage in Silsbee or Kountze?",
    answer:
      "Yes. Many Hardin County properties have detached shops, barns, and long driveways. I link outbuildings and driveway gates back to the main house with buried fiber or commercial UniFi wireless bridges.",
  },
  {
    question: "Do you work with custom home builders in Hardin County during framing?",
    answer:
      "Yes. Because I am based right next door in Lumberton, it is easy to walk framing in Silsbee or Kountze, pull structured cabling for Wi-Fi, cameras, speakers, and Lutron controls cleanly, and return for trim-out.",
  },
  {
    question: "Can you tie Starlink or rural internet into a clean whole-home UniFi network?",
    answer:
      "Yes. I regularly bridge Starlink or local fiber into a UniFi gateway with ceiling-mounted access points so the entire house and patio get steady speeds without consumer mesh dropouts.",
  },
] as const

export default function SilsbeePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Home theater, UniFi Wi-Fi, and security cameras in Silsbee and Kountze, TX",
            description:
              "Custom home theater, Sonos audio, Lutron lighting and shades, UniFi Protect cameras, gate access, and acreage Wi-Fi in Silsbee, Kountze, and Hardin County, Texas.",
            path: "/service-area/silsbee",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Silsbee & Kountze, TX", path: "/service-area/silsbee" },
          ]),
        ]}
      />
      <PageHero
        label="Hardin County · Silsbee & Kountze"
        title={
          <>
            Silsbee and Kountze AV,
            <br />
            cameras, and acreage Wi-Fi.
          </>
        }
        description="Based right next door in Lumberton, I install custom home theaters, Sonos patio audio, Lutron RadioRA 3 lighting and shades, UniFi cameras, gate access, and whole-property Wi-Fi across Silsbee, Kountze, and Hardin County."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Built for Hardin County homes &amp; acreage</p>
              <h2>House, patio, shop, and front gate on one clean system.</h2>
            </div>
            <p>
              From new builds outside Silsbee to acreage properties in Kountze needing cameras at
              the gate and Wi-Fi in the workshop, everything is wired cleanly and backed locally.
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
            <p className="e-kicker">Silsbee &amp; Kountze FAQ</p>
            <h2>Direct local service right up Highway 96 and 69.</h2>
            <p>
              Call or text with your plans or address and we will schedule an on-site walkthrough in
              Silsbee, Kountze, or anywhere in Hardin County.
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
