import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { SOLUTIONS } from "@/lib/solutions"

export const metadata: Metadata = pageMetadata({
  title: "Home Theater, UniFi Networking, Lutron Lighting & Sonos Audio | Southeast Texas | Elite Home AV",
  description:
    "Explore home theater, Sonos whole-home audio, Lutron RadioRA 3 lighting and shades, UniFi Protect cameras, RTI automation, and UniFi networking across Lumberton, Beaumont, and Southeast Texas.",
  path: "/services",
})

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title={
          <>
            Better spaces.
            <br />
            Working as one.
          </>
        }
        description="UniFi networking and cameras, Lutron RadioRA 3 lighting and shades, Sonos audio, home theaters, and RTI control planned together for Southeast Texas homes and businesses."
      />
      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="solution-directory">
            {SOLUTIONS.map((s) => (
              <article className="solution-tile" id={s.slug} key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <div className="experience-photo">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h2>
                    {s.title}
                    <ArrowUpRight size={20} />
                  </h2>
                  <p>{s.summary}</p>
                </Link>
              </article>
            ))}
          </div>
          <div className="e-capabilities">
            <Link href="/services/storm-ready" className="e-capability-row">
              <span className="e-capability-num">07</span>
              <div className="e-capability-title">
                <h3>Hurricane-Ready Networks &amp; Business Wi-Fi</h3>
              </div>
              <p className="e-capability-copy">
                UPS battery backup, dual-WAN cellular or Starlink failover, and clean small-business network checkups built for Gulf Coast storms.
              </p>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            <Link href="/care" className="e-capability-row">
              <span className="e-capability-num">08</span>
              <div className="e-capability-title">
                <h3>ELITE Care</h3>
              </div>
              <p className="e-capability-copy">
                Ongoing local troubleshooting, planned maintenance, and support beyond installation.
              </p>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
