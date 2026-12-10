"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { BrandLockup } from "@/components/brand-lockup"
import { TrackedPhoneLink } from "@/components/tracked-phone-link"
import { CONTACT, GOOGLE_REVIEW_URL, SOCIAL_LINKS } from "@/lib/site"

export function Footer() {
  const path = usePathname()
  if (path === "/card") {
    return (
      <footer className="e-footer">
        <div className="e-shell">
          <div className="e-footer-bottom">
            <span>&copy; {new Date().getFullYear()} Elite Home AV LLC</span>
            <div>
              <Link href="/">Back to site</Link>
            </div>
          </div>
        </div>
      </footer>
    )
  }
  return (
    <footer className="e-footer">
      <div className="e-shell">
        <div className="e-footer-invite">
          <div>
            <p className="e-kicker">Start a project</p>
            <h2>
              Let&apos;s plan your space.
            </h2>
          </div>
          <Link href="/contact" className="e-button">
            <span>Schedule a walkthrough</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="e-footer-grid">
          <div>
            <BrandLockup variant="footer" linked={false} />
            <p className="e-footer-description">
              Integrated audio, theater, lighting, security, and networks.
              <br />
              Based in Lumberton, serving Southeast Texas.
            </p>
          </div>
          <div>
            <p className="e-kicker">Direct contact</p>
            <TrackedPhoneLink location="footer" />
            <a href={CONTACT.emailHref}>{CONTACT.email}</a>
            <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
              Leave a Google review
            </a>
            <div className="e-footer-socials">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Elite Home AV on ${label} (opens in a new tab)`}
                >
                  {label}
                </a>
              ))}
            </div>
            <p>{CONTACT.location}</p>
          </div>
          <div>
            <p className="e-kicker">Explore</p>
            <Link href="/services">Solutions</Link>
            <Link href="/service-area">Service area</Link>
            <Link href="/gallery">Our work</Link>
            <Link href="/care">ELITE Care</Link>
            <Link href="/about">About ELITE</Link>
          </div>
        </div>

        <div className="e-footer-bottom">
          <span>&copy; {new Date().getFullYear()} Elite Home AV LLC</span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a
              href="https://elite-private-job-log-hosted.jwblank.workers.dev/"
              rel="nofollow"
              aria-label="Admin private job log"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
