import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { pageMetadata } from "@/lib/seo"
import { CONTACT } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Southeast Texas Service Area | Lumberton, Beaumont & Mid-County | Elite Home AV",
  description:
    "Elite Home AV installs home theaters, whole-home audio, Lutron lighting, UniFi security cameras, gate access, and commercial-grade Wi-Fi across Lumberton, Beaumont, Mid-County, and Orange, TX.",
  path: "/service-area",
})

const areas = [
  {
    num: "01",
    title: "Lumberton, TX",
    href: "/service-area/lumberton",
    copy: "Home base for Elite Home AV. Custom home theaters, Lutron lighting, UniFi cameras, gate access, and whole-home Wi-Fi across Lumberton, Silsbee, and Kountze.",
  },
  {
    num: "02",
    title: "Beaumont, TX",
    href: "/service-area/beaumont",
    copy: "Dedicated home theaters, architectural audio, security camera systems, and commercial-grade networks for Beaumont homes and offices.",
  },
  {
    num: "03",
    title: "Mid-County, TX",
    href: "/service-area/mid-county",
    copy: "Serving Nederland, Port Neches, and Groves with clean pre-wire, patio AV, Lutron lighting and shades, UniFi Wi-Fi, and local ongoing support.",
  },
  {
    num: "04",
    title: "Silsbee & Kountze, TX",
    href: "/service-area/silsbee",
    copy: "Hardin County custom homes and acreage properties: home theaters, Sonos patio audio, UniFi cameras, gate access, and outbuilding Wi-Fi links.",
  },
  {
    num: "05",
    title: "Orange, Vidor & Bridge City, TX",
    href: "/service-area/orange",
    copy: "Orange County residential and small-business AV, Lutron RadioRA 3 lighting and shades, UniFi cameras, and storm-ready networks.",
  },
] as const

const specialtyPages = [
  {
    title: "Beaumont Home Theater Installation",
    href: "/service-area/beaumont/home-theater",
    copy: "Dedicated media rooms, acoustic planning, surround sound, and one-touch RTI control in Beaumont and West End.",
  },
  {
    title: "UniFi Security Cameras & Gate Access",
    href: "/service-area/security-cameras",
    copy: "Local-recording UniFi Protect cameras and gate entry across Lumberton, Beaumont, and Southeast Texas with no monthly subscription fees.",
  },
  {
    title: "Hurricane-Ready & Business Networks",
    href: "/services/storm-ready",
    copy: "UPS generator transfer protection, dual-WAN failover, and clean UniFi racks built for Gulf Coast storms and offices.",
  },
] as const

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        label="Southeast Texas"
        title={
          <>
            Based in Lumberton.
            <br />
            Built for Southeast Texas.
          </>
        }
        description="I design, wire, install, and support home theaters, whole-home audio, Lutron lighting, UniFi security cameras, and reliable networks across Lumberton, Beaumont, Mid-County, and Orange."
      />

      <section className="e-section e-paper">
        <div className="e-shell">
          <div className="e-section-heading">
            <div>
              <p className="e-kicker">Where I work</p>
              <h2>
                Local on-site planning.
                <br />
                No out-of-town sub-crews.
              </h2>
            </div>
            <p>
              Every estimate, rough-in, rack build, and walkthrough is handled locally out of
              Lumberton, so you have one direct number when you need help down the road.
            </p>
          </div>

          <div className="e-capabilities">
            {areas.map((area) => (
              <Link key={area.href} href={area.href} className="e-capability-row">
                <span className="e-capability-num">{area.num}</span>
                <div className="e-capability-title">
                  <h3>{area.title}</h3>
                </div>
                <p className="e-capability-copy">{area.copy}</p>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="mt-16 border-t border-[rgba(20,21,23,0.16)] pt-12">
            <p className="e-kicker">Popular local guides</p>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {specialtyPages.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block border-t border-[rgba(20,21,23,0.16)] pt-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-3xl text-[#141517] transition-colors group-hover:text-[#7E6131]">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#141517]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[#4A4843]">{item.copy}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="e-section e-obsidian">
        <div className="e-shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="e-kicker">Not sure if you are in range?</p>
            <h2>Call or text with your address and project scope.</h2>
            <p className="mt-5 text-sm leading-7 text-[#C4BEB3]">
              I regularly cover Lumberton, Beaumont, Orange, Nederland, Port Neches, Groves,
              Silsbee, Kountze, and Vidor, plus surrounding Hardin, Jefferson, and Orange County
              properties.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/contact" className="e-button">
              <span>Request a quote</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a href={CONTACT.phoneHref} className="e-text-link">
              Call {CONTACT.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
