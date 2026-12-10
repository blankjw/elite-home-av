"use client"
import { track } from "@vercel/analytics"
import { CONTACT } from "@/lib/site"

type Props = {
  location: "hero" | "header" | "header_mobile" | "footer"
  className?: string
  children?: React.ReactNode
}

export function TrackedPhoneLink({ location, className = "", children }: Props) {
  return (
    <a
      href={CONTACT.phoneHref}
      className={className}
      onClick={() => track("phone_call_click", { location })}
    >
      {children ?? CONTACT.phone}
    </a>
  )
}
