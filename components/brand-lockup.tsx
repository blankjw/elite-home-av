import Link from "next/link"
import { LogoMark } from "@/components/logo-mark"

type BrandLockupProps = {
  variant?: "hero" | "nav" | "footer"
  className?: string
  linked?: boolean
  onLight?: boolean
}

function Wordmark({ variant, onLight }: { variant: "hero" | "nav" | "footer"; onLight?: boolean }) {
  const size =
    variant === "hero"
      ? "text-2xl sm:text-3xl"
      : variant === "footer"
        ? "text-2xl"
        : "text-xl sm:text-[22px]"

  return (
    <p
      className={`font-serif ${size} font-medium tracking-[0.16em] whitespace-nowrap leading-none ${
        onLight ? "text-[#141517]" : "text-[#F4F1EA]"
      }`}
    >
      ELITE
    </p>
  )
}

export function BrandLockup({
  variant = "hero",
  className = "",
  linked = true,
  onLight = false,
}: BrandLockupProps) {
  const markSize = variant === "hero" ? 64 : variant === "footer" ? 46 : 36

  const content = (
    <div className={`flex items-center gap-3.5 sm:gap-4 ${className}`}>
      <LogoMark size={markSize} onLight={onLight} className="shrink-0" />
      <div className="min-w-0">
        <Wordmark variant={variant} onLight={onLight} />
        <p
          className={`mt-1.5 text-[10px] font-medium uppercase tracking-[0.26em] ${
            onLight ? "text-[#585651]" : "text-[#A7A196]"
          }`}
        >
          Home AV
        </p>
      </div>
    </div>
  )

  if (linked) {
    return (
      <Link href="/" className="group block min-w-0" aria-label="Elite Home AV home">
        {content}
      </Link>
    )
  }

  return content
}
