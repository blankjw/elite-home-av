import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Hero } from "@/components/hero"
import { EditorialImage } from "@/components/editorial-image"

const disciplines = [
  {
    num: "03",
    name: "Architectural Lighting",
    copy: "Warm scenes, clean dimming, and keypads that replace banks of plastic switches.",
    slug: "lighting",
  },
  {
    num: "04",
    name: "Everyday Automation",
    copy: "Lighting, audio, climate, and shades working together from one clear interface.",
    slug: "automation",
  },
  {
    num: "05",
    name: "Surveillance & Access",
    copy: "High-clarity cameras, gate entry, and local recording you own outright.",
    slug: "surveillance",
  },
  {
    num: "06",
    name: "Networking & Infrastructure",
    copy: "Structured wiring, clean racks, and full-property Wi-Fi built to stay online.",
    slug: "networking",
  },
] as const

export default function Home() {
  return (
    <>
      <Hero />

      <section id="possibilities" className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Selected disciplines</p>
              <h2>
                One room done right.
                <br />
                Or a complete property.
              </h2>
            </div>
            <p>
              Every system is planned around how the rooms are actually lived in, with hardware tucked out
              of sight and controls anyone in the house can pick up in seconds.
            </p>
          </div>

          <div className="experience-pair">
            <Link href="/services/theater" className="experience-card">
              <div className="experience-photo">
                <EditorialImage
                  name="cinema"
                  alt="Private home theater with custom acoustic walls, wide screen, and leather seating"
                />
              </div>
              <div className="experience-caption">
                <div>
                  <p className="e-kicker">01 &middot; Private Cinema</p>
                  <h3 className="experience-tagline">Calibrated picture and sound built for the room.</h3>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>

            <Link href="/services/audio" className="experience-card">
              <div className="experience-photo">
                <EditorialImage
                  name="outdoor"
                  alt="Flush frameless in-ceiling architectural speakers inside and recessed cedar-soffit speakers on the patio, controlled from a multi-zone tablet"
                />
              </div>
              <div className="experience-caption">
                <div>
                  <p className="e-kicker">02 &middot; Architectural &amp; Outdoor Audio</p>
                  <h3 className="experience-tagline">Even coverage inside the house and out by the patio.</h3>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>
          </div>

          <div className="e-capabilities" aria-label="Additional systems">
            {disciplines.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="e-capability-row">
                <span className="e-capability-num">{item.num}</span>
                <div className="e-capability-title">
                  <h3>{item.name}</h3>
                </div>
                <p className="e-capability-copy">{item.copy}</p>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="control-story">
        <figure>
          <EditorialImage
            name="control"
            alt="Flush-mounted RTI in-wall touchpanel on a smooth architectural plaster wall showing lighting, audio, shades, climate, and a live UniFi Protect front-entry camera, paired with an RTI handheld remote"
          />
          <figcaption>RTI wall panel &amp; handheld control with live UniFi Protect</figcaption>
        </figure>
        <div className="control-copy">
          <p className="e-kicker">Tactile simplicity</p>
          <h2>
            Fewer switches on the wall.
            <br />
            <em>One press for the evening.</em>
          </h2>
          <p>
            Instead of five dimmers and three apps, a single engraved keypad sets your lighting, music,
            and shades as you walk in or turn in for the night.
          </p>
          <Link href="/services/automation" className="e-text-link">
            Explore automation
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="e-section e-obsidian">
        <div className="e-shell e-relationship">
          <div className="e-relationship-lead">
            <p className="e-kicker">Direct accountability</p>
            <h2>
              One local partner.
              <br />
              From rough-in to handoff.
            </h2>
            <p>
              Based in Lumberton and serving Beaumont, Orange, and the rest of Southeast Texas. You work
              directly with me from the first site walk through final programming.
            </p>
            <Link href="/gallery" className="e-text-link">
              View our work
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <ol className="e-process">
            <li>
              <span>01</span>
              <div>
                <h3>Walk the property</h3>
                <p>
                  We look at the framing, finished rooms, or existing wiring and talk through what needs
                  to work better.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Lock in a clear plan</h3>
                <p>
                  You get a straight scope with equipment, wire paths, and placement settled before
                  anything goes on the wall.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Clean install and walkthrough</h3>
                <p>
                  Every rack is labeled, every system is tested, and I walk your family or staff through
                  daily use before I leave.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="e-section e-paper e-care">
        <div className="e-shell e-care-inner">
          <div className="e-care-copy">
            <p className="e-kicker">ELITE Care</p>
            <h2>
              Clean infrastructure.
              <br />
              Support that answers.
            </h2>
            <p>
              Every system is backed by neat, serviceable wiring and real local support when you need
              updates, troubleshooting, or an expansion down the road.
            </p>
            <Link href="/care" className="e-text-link">
              Discover ELITE Care
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <figure>
            <EditorialImage
              name="network"
              alt="19-inch matte-black equipment rack housing brushed-silver UniFi rackmount hardware above four matte-black Sonos Amps on custom rack shelves"
            />
            <figcaption>UniFi rack core &amp; multi-zone Sonos Amp integration</figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
