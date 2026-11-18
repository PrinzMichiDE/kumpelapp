import Link from 'next/link'
import { ArrowUpRight, Clock, MapPin, Ticket, Tv } from 'lucide-react'
import { cn } from '@kumpelapp/utils'
import { formatDate, formatKickoff } from '@kumpelapp/utils'
import { matchdayCountdown, formatScore } from '@/lib/matchday-presentation'
import { MatchStatusPill } from '@/components/match-status-badge'

type ScoreHeroMatch = {
  id: string
  kickoff: Date
  status: string
  homeTeam: string
  awayTeam: string
  homeShort?: string | null
  awayShort?: string | null
  homeGoals?: number | null
  awayGoals?: number | null
  homeIsOwn: boolean
  venue?: string | null
  matchday?: number | null
  league?: string | null
  season?: string | null
  ticketShopUrl?: string | null
  streamUrl?: string | null
}

function shortName(value: string, fallback: string | null | undefined) {
  return fallback || value.slice(0, 3).toUpperCase()
}

function Crest({ label, own }: { label: string; own: boolean }) {
  return (
    <span
      className={cn(
        'flex h-14 w-14 shrink-0 items-center justify-center border sm:h-16 sm:w-16',
        own
          ? 'border-fc-licht/50 bg-fc-veilchen/30 text-fc-licht'
          : 'border-fc-erz bg-fc-granit/80 text-fc-asche'
      )}
      aria-hidden="true"
    >
      <span className="fc-display text-lg sm:text-xl">{label}</span>
    </span>
  )
}

/**
 * Der zentrale Hero: die Begegnung – wie auf der Vereinsseite, nur als
 * Fan-App mit Status, Countdown, Aktionen und sichtbarer Quelle.
 */
export function ScoreHero({
  match,
  now = new Date(),
  source,
  updatedAt,
}: {
  match: ScoreHeroMatch | null
  now?: Date
  source?: string | null
  updatedAt?: Date | null
}) {
  const countdown = match ? matchdayCountdown(match.kickoff, now) : null

  return (
    <section
      aria-labelledby="score-hero-heading"
      className="fc-schacht-texture relative isolate overflow-hidden border-b border-fc-erz"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-fc-licht/50 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-7 text-center">
          <p className="fc-label text-fc-licht/90">
            {match?.league ?? 'Regionalliga Nordost'}
            {match?.season ? ` · ${match.season}` : ' · 2026/27'}
          </p>
          <h1 id="score-hero-heading" className="fc-display mt-2 text-3xl text-fc-fg sm:text-4xl">
            {match?.matchday ? `${match.matchday}. Spieltag` : 'Nächste Begegnung'}
          </h1>
        </div>

        {match ? (
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3 sm:gap-6">
              <Crest label={shortName(match.homeTeam, match.homeShort)} own={match.homeIsOwn} />
              <div className="min-w-0">
                <p className="fc-score text-5xl text-fc-fg sm:text-7xl">
                  {formatScore(match.homeGoals, match.awayGoals)}
                </p>
              </div>
              <Crest label={shortName(match.awayTeam, match.awayShort)} own={!match.homeIsOwn} />
            </div>

            <p className="fc-display mt-5 text-lg text-fc-fg sm:text-2xl">
              {match.homeTeam} <span className="text-fc-asche/60">–</span> {match.awayTeam}
            </p>

            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-fc-asche">
              <span className="inline-flex items-center gap-1.5 font-semibold text-fc-licht">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {formatDate(match.kickoff)} · {formatKickoff(match.kickoff)} Uhr
              </span>
              {match.venue ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {match.venue}
                </span>
              ) : null}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <MatchStatusPill status={match.status} />
              {countdown ? (
                <span
                  className={cn(
                    'border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]',
                    countdown.urgent
                      ? 'border-fc-licht/50 bg-fc-licht/10 text-fc-licht'
                      : 'border-fc-erz bg-fc-granit/80 text-fc-asche'
                  )}
                >
                  {countdown.label}
                </span>
              ) : null}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <Link
                href={`/spiel/${match.id}`}
                className="inline-flex min-h-11 items-center gap-2 bg-fc-veilchen px-5 text-sm font-bold text-white transition-[background-color,transform,box-shadow] duration-200 hover:bg-fc-violet hover:shadow-[0_0_0_1px_rgba(203,174,99,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:translate-y-px"
              >
                Match-Center <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/stadionmodus"
                className="inline-flex min-h-11 items-center gap-2 border border-fc-licht/50 px-5 text-sm font-bold text-fc-licht transition-[background-color,border-color,color,transform] duration-200 hover:border-fc-licht hover:bg-fc-licht/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:translate-y-px"
              >
                Stadionmodus
              </Link>
              {match.ticketShopUrl ? (
                <a
                  href={match.ticketShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-fc-erz px-4 text-sm font-semibold text-fc-fg transition-[border-color,background-color,color,transform] duration-200 hover:border-fc-licht/50 hover:bg-fc-granit/70 hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:translate-y-px"
                >
                  <Ticket className="h-4 w-4" aria-hidden="true" /> Tickets
                </a>
              ) : null}
              {match.streamUrl ? (
                <a
                  href={match.streamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-fc-erz px-4 text-sm font-semibold text-fc-fg transition-[border-color,background-color,color,transform] duration-200 hover:border-fc-licht/50 hover:bg-fc-granit/70 hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:translate-y-px"
                >
                  <Tv className="h-4 w-4" aria-hidden="true" /> Stream
                </a>
              ) : null}
            </div>

            {(source || updatedAt) && (
              <p className="mt-6 text-[11px] text-fc-asche/70">
                {source ? `Quelle: ${source}` : null}
                {source && updatedAt ? ' · ' : null}
                {updatedAt ? `Stand: ${updatedAt.toLocaleString('de-DE')}` : null}
              </p>
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl text-center">
            <p className="fc-display text-2xl text-fc-fg sm:text-3xl">Im Schacht brennt Licht.</p>
            <p className="mt-3 text-sm text-fc-asche">
              Deine Fan-App für den FC Erzgebirge Aue – Spieltag, Tabelle, Tradition und alles,
              was du als Veilchen brauchst.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/spielplan"
                className="inline-flex min-h-11 items-center bg-fc-veilchen px-6 text-sm font-bold text-white transition-[background-color,transform,box-shadow] duration-200 hover:bg-fc-violet hover:shadow-[0_0_0_1px_rgba(203,174,99,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:translate-y-px"
              >
                Zum Spielplan
              </Link>
              <Link
                href="/news"
                className="inline-flex min-h-11 items-center gap-2 border border-fc-erz px-5 text-sm font-semibold text-fc-fg transition-[border-color,background-color,color,transform] duration-200 hover:border-fc-licht/50 hover:bg-fc-granit/70 hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht active:translate-y-px"
              >
                Aktuelles lesen <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
