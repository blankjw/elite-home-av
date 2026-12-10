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
  title: "Home Theater, Security Cameras & Smart Home in Beaumont, TX | Elite Home AV",
  description:
    "Custom home theater installation, whole-home audio, Lutron lighting, UniFi security cameras, gate access, and commercial-grade Wi-Fi for homes and businesses in Beaumont, TX.",
  path: "/service-area/beaumont",
})

const faqs = [
  {
    question: "Do you serve West End Beaumont and commercial offices?",
    answer:
      "Yes. I work throughout Beaumont, including West End residential neighborhoods, custom builds, medical clinics, and local commercial spaces needing clean Wi-Fi, cameras, audio, or conference displays.",
  },
  {
    question: "Can you clean up an existing messy AV rack or Wi-Fi network in Beaumont?",
    answer:
      "Yes. A big part of my Beaumont work is replacing dead spots, tangled racks, and unreliable consumer routers with labeled UniFi switches, hardwired access points, and clean Sonos or RTI control.",
  },
  {
    question: "Do you build dedicated home theaters in Beaumont?",
    answer:
      "Yes. I handle screen sizing, speaker layout, projector or large-format TV mounting, acoustic placement, lighting dimming, and single-remote RTI control. See the Beaumont home theater page for details.",
  },
] as const

export default function BeaumontPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Home theater, security cameras, and networking in Beaumont, TX",
            description:
              "Custom home theater, whole-home audio, Lutron lighting, UniFi security cameras, automation, and commercial-grade Wi-Fi for Beaumont, Texas homes and businesses.",
            path: "/service-area/beaumont",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Beaumont, TX", path: "/service-area/beaumont" },
          ]),
        ]}
      />
      <PageHero
        label="Beaumont, Texas"
        title={
          <>
            Beaumont home theater,
            <br />
            security, and Wi-Fi.
          </>
        }
        description="Based 15 minutes up the road in Lumberton, I design, install, and support custom AV, Lutron lighting, UniFi cameras, and commercial-grade networks for Beaumont homes and businesses."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">One plan, one local point of contact</p>
              <h2>Start with the room or fix the whole property.</h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-[#4A4843]">
                From a dedicated West End theater room to a full-house UniFi network and camera
                upgrade, every system is wired cleanly and backed by local support.
              </p>
              <Link href="/service-area/beaumont/home-theater" className="e-text-link mt-5">
                Beaumont home theater guide
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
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
            <p className="e-kicker">Beaumont FAQ</p>
            <h2>Direct service without big-box handoffs.</h2>
            <p>
              Tell me what room or system you want to upgrade in Beaumont and we will put together a
              clear scope before anything gets mounted.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="e-button">
                <span>Schedule a Beaumont walkthrough</span>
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
