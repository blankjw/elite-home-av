import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo"
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "UniFi Security Camera & Gate Access Installation | Beaumont & Lumberton TX | Elite Home AV",
  description:
    "Hardwired UniFi Protect security cameras, license plate recognition, and UniFi Access gate and door entry for homes, ranches, and businesses across Lumberton, Beaumont, and Southeast Texas.",
  path: "/service-area/security-cameras",
})

const scopeItems = [
  {
    num: "01",
    title: "Hardwired UniFi Protect Cameras",
    copy: "4K PoE turret and bullet cameras mounted cleanly under soffits with zero exposed conduit, crisp night vision, and reliable person and vehicle alerts.",
  },
  {
    num: "02",
    title: "Gate & Entry Access Control",
    copy: "UniFi Access intercoms, PIN/NFC readers, and gate hub integration so you can see who is at the gate and open it from your phone or wall panel.",
  },
  {
    num: "03",
    title: "Local Recording You Own",
    copy: "Footage stays on your own on-site UniFi NVR with fast timeline scrubbing and remote app access without paying monthly cloud fees per camera.",
  },
  {
    num: "04",
    title: "Long-Range Property Coverage",
    copy: "Clean point-to-point wireless bridges and buried fiber links to bring cameras and Wi-Fi out to barns, workshops, detached garages, and front gates.",
  },
] as const

const faqs = [
  {
    question: "Are there any monthly monitoring or cloud storage fees?",
    answer:
      "No. UniFi Protect records directly to your own local NVR hard drives on-site, and the mobile app for viewing live feeds and alerts is free.",
  },
  {
    question: "Can you cover a driveway gate or detached barn far from the house?",
    answer:
      "Yes. Depending on line of sight and trenching, I connect gates, shops, and barns using buried fiber or commercial point-to-point wireless bridges so cameras and gate hubs stay rock solid.",
  },
  {
    question: "Do you install security cameras for Southeast Texas businesses as well as homes?",
    answer:
      "Yes. I install UniFi Protect cameras, UniFi Access door readers, and managed networks for offices, shops, clinics, and residential estates across Lumberton, Beaumont, Mid-County, and Orange.",
  },
] as const

export default function SecurityCamerasPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "UniFi security camera and gate access installation in Southeast Texas",
            description:
              "Hardwired UniFi Protect security cameras, gate access control, and local NVR recording for Lumberton, Beaumont, and Southeast Texas.",
            path: "/service-area/security-cameras",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Security cameras & gate access", path: "/service-area/security-cameras" },
          ]),
        ]}
      />
      <PageHero
        label="Southeast Texas · Security & Access"
        title={
          <>
            Security cameras and gate access.
            <br />
            No monthly fees.
          </>
        }
        description="Hardwired UniFi Protect cameras and UniFi Access gate and door entry for homes, acreage properties, and businesses across Lumberton, Beaumont, Mid-County, and Orange."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="mb-14 overflow-hidden">
            <img
              src="/images/editorial/entry.webp"
              alt="UniFi Access reader mounted flush beside a contemporary architectural entry door"
              width={1536}
              height={1024}
              className="h-[clamp(280px,42vw,560px)] w-full object-cover"
            />
          </div>

          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Reliable hardware, clean installs</p>
              <h2>Hardwired coverage from the front gate to the back porch.</h2>
            </div>
            <p>
              Battery Wi-Fi cameras drop offline right when you need them. Hardwired PoE cameras and
              dedicated local recording stay online 24/7 and pull up instantly on your phone.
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
            <p className="e-kicker">Camera & Access FAQ</p>
            <h2>Walk the property and map every angle.</h2>
            <p>
              I walk your home, driveway gate, or business in person to confirm blind spots, wire
              paths, and NVR storage before quoting.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact?service=Surveillance+%26+access+control" className="e-button">
                <span>Request a camera quote</span>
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
