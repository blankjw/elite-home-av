type LogoMarkProps = { className?: string; size?: number; onLight?: boolean }

/** EH roofline monogram rendered in architectural obsidian/ivory and brushed brass. */
export function LogoMark({ className = "", size = 44, onLight = false }: LogoMarkProps) {
  const primary = onLight ? "#141517" : "#F4F1EA"
  const brass = "#C4A267"
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      data-brand="EH"
    >
      <path d="M7 31 50 10 93 31" fill="none" stroke={brass} strokeWidth="3.5" />
      <path d="M8 37 50 17 92 37" fill="none" stroke={primary} strokeWidth="6.5" />
      <path d="M15 44H46V53H25V63H43V72H25V83H46V92H15Z" fill={primary} />
      <path d="M53 44H63V63H80V44H90V92H80V73H63V92H53Z" fill={brass} />
    </svg>
  )
}
