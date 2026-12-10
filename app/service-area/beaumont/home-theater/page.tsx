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
  title: "Home Theater Installation in Beaumont, TX | Custom Media Rooms | Elite Home AV",
  description:
    "Custom home theater and media room installation in Beaumont, TX. Surround sound, 4K projection or large-format TVs, Lutron lighting, clean equipment racks, and one-touch RTI control.",
  path: "/service-area/beaumont/home-theater",
})

const scopeItems = [
  {
    num: "01",
    title: "Screen & Viewing Geometry",
    copy: "Right-sized 4K projection screens or large-format displays matched to seating distance and room light so the picture holds up day or night.",
  },
  {
    num: "02",
    title: "Calibrated Surround Sound",
    copy: "In-wall, in-ceiling, and Dolby Atmos speaker placement tuned to the room so dialogue stays clear and bass hits cleanly without rattling trim.",
  },
  {
    num: "03",
    title: "Hidden Equipment Rack",
    copy: "Receivers, streaming sources, game consoles, and power conditioning tucked neatly in a ventilated closet rack instead of piled under the screen.",
  },
  {
    num: "04",
    title: "Lighting & One-Remote Control",
    copy: "Lutron dimming scenes paired with an RTI handheld remote or wall panel so one button dims the lights and starts the movie.",
  },
] as const

const faqs = [
  {
    question: "Should I go with a projector or a large 4K TV for my Beaumont media room?",
    answer:
      "If the room has strong light control and you want a 120-inch or larger cinema feel, a 4K laser projector shines. For multi-purpose living rooms or bonus rooms with windows, a high-brightness 85 to 100 inch display usually wins.",
  },
  {
    question: "When should I call you during a new build or remodel in Beaumont?",
    answer:
      "Before sheetrock goes up is ideal so speaker wire, subwoofer lines, fiber HDMI, and rack circuits land in the exact spots. I also retrofit finished Beaumont rooms cleanly without leaving exposed cables.",
  },
  {
    question: "Will my family need four remotes to watch a movie?",
    answer:
      "No. I program RTI control so one handheld remote or wall touchpanel handles the display, surround sound, streaming boxes, and Lutron room lights together.",
  },
] as const

export default function BeaumontHomeTheaterPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Home theater installation in Beaumont, TX",
            description:
              "Custom home theater and media room design, surround sound, 4K displays, lighting scenes, and RTI control in Beaumont, Texas.",
            path: "/service-area/beaumont/home-theater",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service area", path: "/service-area" },
            { name: "Beaumont, TX", path: "/service-area/beaumont" },
            { name: "Home theater", path: "/service-area/beaumont/home-theater" },
          ]),
        ]}
      />
      <PageHero
        label="Beaumont, TX · Home Theater"
        title={
          <>
            Custom home theaters
            <br />
            built for Beaumont homes.
          </>
        }
        description="Dedicated cinema rooms and clean living-room surround systems across Beaumont and Southeast Texas. Calibrated picture, hidden rack wiring, Lutron dimming, and one simple remote."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="mb-14 overflow-hidden">
            <EditorialImage
              name="cinema"
              alt="Custom private home theater with fluted walnut acoustic walls, wide cinema screen, and leather seating"
              priority
              sizes="100vw"
              className="h-[clamp(280px,42vw,560px)] w-full object-cover"
            />
          </div>

          <div className="e-section-heading">
            <div>
              <p className="e-kicker">What goes into a real theater</p>
              <h2>Picture, sound, lighting, and control planned together.</h2>
            </div>
            <p>
              Mounting a TV on drywall is easy. Making the room sound balanced, hiding every wire,
              and keeping daily control effortless is what separates a custom install from a pile of
              gear.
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
            <p className="e-kicker">Beaumont Theater FAQ</p>
            <h2>Plan your room with a local installer.</h2>
            <p>
              Send your room dimensions or framing plans, or call to set up an on-site walkthrough in
              Beaumont, Lumberton, or Mid-County.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/contact?service=Home+theater" className="e-button">
                <span>Request a theater quote</span>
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
