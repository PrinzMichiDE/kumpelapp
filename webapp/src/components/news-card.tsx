import { ArrowUpRight } from 'lucide-react'

export type NewsItem = {
  id: string
  title: string
  publishedAt: Date
  source?: string | null
  externalUrl: string
  category?: string
  teaser?: string | null
}

/** Redaktionelle Karte im Stil von „Neues aus dem Schacht": weißes Papier auf dunklem Grund. */
export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group relative flex h-full flex-col bg-fc-papier text-fc-schacht shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgba(82,56,139,0.55)] focus-within:-translate-y-0.5 focus-within:shadow-[0_18px_36px_-20px_rgba(82,56,139,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0">
      <div className="h-1 w-full bg-fc-veilchen" aria-hidden="true" />
      <div className="flex flex-1 flex-col p-5">
        <p className="fc-label !text-fc-veilchen">{item.category ?? 'Aktuelles'}</p>
        <h3 className="fc-display mt-2 text-xl leading-tight text-fc-schacht">
          <a
            href={item.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.title} (öffnet externen Artikel)`}
            className="rounded-sm transition-colors group-hover:text-fc-veilchen group-hover:underline decoration-fc-veilchen/30 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-veilchen focus-visible:ring-offset-2 focus-visible:ring-offset-fc-papier after:absolute after:inset-0"
          >
            {item.title}
          </a>
        </h3>
        {item.teaser ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-fc-schacht/70">{item.teaser}</p>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="relative z-10 text-[11px] font-medium text-fc-schacht/55">
            {item.publishedAt.toLocaleDateString('de-DE')}
            {item.source ? ` · ${item.source}` : ''}
          </span>
          <span
            aria-hidden="true"
            className="relative z-10 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-fc-veilchen transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-focus-within:translate-x-0.5 group-hover:underline motion-reduce:transition-none motion-reduce:transform-none"
          >
            Weiterlesen <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  )
}
