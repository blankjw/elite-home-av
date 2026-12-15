import "./rack-pair.css"
import "./brand-ribbon.css"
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
    copy: "Local recording and wireless bridges for cameras at distant gates and barns.",
    slug: "surveillance",
  },
  {
    num: "06",
    name: "Networking & Infrastructure",
    copy: "Whole-property Wi-Fi and automatic Starlink backup for rural homes and lake houses.",
    slug: "networking",
  },
] as const

export default function Home() {
  return (
    <>
      <Hero />
      <aside id="brands" className="e-obsidian scroll-mt-24" aria-label="Brands We Work With">
        <div className="e-shell brand-ribbon">
          <input type="checkbox" id="pause-brands" aria-label="Pause brand scrolling" />
          <div className="brand-window">
            <div className="brand-track">
              {[0, 1].map(copy => (
                <ul key={copy} aria-hidden={copy === 1}>
                  {[
                    "Sony", "Samsung", "LG", "Epson", "JVC",
                    "Denon", "Marantz", "Yamaha", "Klipsch", "Sonance", "Sonos",
                    "RTI", "Lutron", "Leviton", "UniFi", "Starlink",
                  ].map(name => <li key={name}>{name}</li>)}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </aside>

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
                  name="patio-audio"
                  alt="Covered limestone patio with recessed speakers in a timber ceiling"
                />
              </div>
              <div className="experience-caption">
                <div>
                  <p className="e-kicker">02 &middot; Architectural &amp; Outdoor Audio · AI concept</p>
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

      <section id="scenes" className="control-story scroll-mt-24">
        <figure style={{ height: "auto", minHeight: 0, alignSelf: "center" }}>
          <EditorialImage
            className="!h-auto"
            name="sunnata-scenes"
            alt="White keypad with All On, Relax, Off and raise/lower controls beside two illuminated dimmers"
          />
          <figcaption style={{ position: "static" }}>AI design concept · Lutron Sunnata scene controls</figcaption>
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
              I’m based in Lumberton and serve Beaumont, Port Neches, Orange, and the rest of the Golden Triangle, plus Hemphill and Toledo Bend. You work
              directly with me from the first site walk through final programming.
            </p>
            <Link href="/gallery" className="e-text-link">
              Explore design ideas
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <ol className="e-process">
            <li>
              <span>01</span>
              <div>
                <h3>Walk the property</h3>
                <p>
                  I walk the property with you, check the wiring and framing, and ask what you’d like to work better.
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

      <section id="builders" className="e-paper">
        <div className="e-shell border-b border-current/15 py-12">
          <p className="e-kicker">For builders &amp; architects</p>
          <details className="mt-4">
            <summary className="cursor-pointer text-2xl">Pre-wire checklist: before drywall</summary>
            <ul className="my-6 grid max-w-3xl gap-4">
              {[
                "Mark TV centers, blocking, speaker locations and seating on the plans.",
                "Reserve a ventilated rack location with power and room for service.",
                "Map ceiling Wi-Fi, camera views, keypad heights and shade power with the electrician.",
                "Plan conduit to gates, shops and docks before trenching or pouring concrete.",
                "Test and label each cable, then photograph open walls before insulation.",
              ].map(item => <li key={item}><label className="flex items-start gap-3">
                <input className="mt-1 size-4 shrink-0" type="checkbox" />{item}
              </label></li>)}
            </ul>
            <Link href="/contact?intent=new_project" className="e-text-link">Schedule a rough-in walk <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </details>
        </div>
      </section>

      <section id="rack" className="e-section e-paper e-care">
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
          <div className="rack-pair">
            {[
              { name: "theater-rack", title: "Home theater", alt: "Black theater equipment recessed into a wall with white trim", description: "A built-in rack keeps the receiver and video sources out of sight from the seats.", credit: "AI illustration based on an Elite Home AV installation" },
              { name: "network-rack", title: "Network, audio & control", alt: "Commercial rack with silver network switches, patch cables, a control processor and amplifiers", description: "One rack connects Wi-Fi access points, audio zones and controls across a home or business.", credit: "AI design concept · Commercial equipment room" },
            ].map(({ name, title, alt, description, credit }) => (
              <figure key={name}>
                <img src={`/images/editorial/${name}-1024.webp`} srcSet={`/images/editorial/${name}-512.webp 512w, /images/editorial/${name}-1024.webp 1024w`} sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw" loading="lazy" width={1024} height={1536} alt={alt} />
                <figcaption>
                  <strong>{title}</strong>
                  {description}
                  <small>{credit}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
