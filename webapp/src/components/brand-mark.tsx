import Link from 'next/link'
import { cn } from '@kumpelapp/utils'

/**
 * Eigene Wortmarke „V im Schacht" – bewusst kein Vereinswappen (Markenschutz).
 * Das V steht für Veilchen, der Schacht für das Wismut-Erbe.
 */
export function BrandMark({
  showName = true,
  className,
}: {
  showName?: boolean
  className?: string
}) {
  return (
    <Link
      href="/"
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-md transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:scale-[0.99]',
        className
      )}
      aria-label="KumpelApp Startseite"
    >
      <span className="flex h-10 w-10 items-center justify-center border border-fc-licht/45 bg-fc-veilchen/20 transition-[border-color,background-color,transform,box-shadow] duration-200 group-hover:-translate-y-px group-hover:border-fc-licht/70 group-hover:bg-fc-veilchen/30 group-hover:shadow-[0_0_0_1px_rgba(203,174,99,0.12)]">
        <svg viewBox="0 0 48 48" className="h-6 w-6 transition-transform duration-200 group-hover:scale-[1.03]" fill="none" aria-hidden="true">
          <path d="M4 8h40" stroke="currentColor" className="text-fc-licht" strokeWidth="2" />
          <path d="M10 8v10M38 8v10" stroke="currentColor" className="text-fc-licht" strokeWidth="2" />
          <path
            d="M15 38 24 16l9 22"
            stroke="currentColor"
            className="text-fc-fg transition-colors duration-200 group-hover:text-white"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path d="M9 38h30" stroke="currentColor" className="text-fc-licht" strokeWidth="2" />
        </svg>
      </span>
      {showName ? (
        <span className="flex flex-col leading-none">
          <span className="fc-display text-xl text-fc-fg transition-colors duration-200 group-hover:text-white">KumpelApp</span>
          <span className="fc-label mt-1 text-[10px] text-fc-licht/80 transition-colors duration-200 group-hover:text-fc-licht">Im Schacht brennt Licht</span>
        </span>
      ) : null}
    </Link>
  )
}
