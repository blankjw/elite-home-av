import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { EditorialImage } from "@/components/editorial-image"
import { TrackedPhoneLink } from "@/components/tracked-phone-link"
import { CONTACT } from "@/lib/site"

export function Hero() {
  return (
    <section className="arrival" aria-labelledby="hero-title">
      <div className="e-shell arrival-heading">
        <div className="arrival-title-col">
          <p className="e-kicker">Lumberton &amp; Southeast Texas</p>
          <h1 id="hero-title">
            Quiet technology.
            <br />
            <em>Built into the space.</em>
          </h1>
        </div>
        <div className="arrival-intro">
          <p>
            Elite Home AV designs and installs private theaters, whole-home audio, architectural lighting,
            security cameras, and commercial-grade networks for homes and businesses across Southeast Texas.
          </p>
          <div className="arrival-actions">
            <Link className="e-button" href="/contact">
              <span>Request a quote</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <TrackedPhoneLink location="hero" className="arrival-call">
              Call {CONTACT.phone}
            </TrackedPhoneLink>
          </div>
        </div>
      </div>

      <figure className="arrival-figure">
        <div className="arrival-frame">
          <EditorialImage
            name="arrival"
            alt="Contemporary residence illuminated with warm architectural lighting at dusk"
            priority
            sizes="100vw"
          />
        </div>
        <figcaption>
          <span className="arrival-meta">Residential &amp; Commercial Integration</span>
          <a href="#possibilities">
            Explore disciplines
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </figcaption>
      </figure>
    </section>
  )
}
