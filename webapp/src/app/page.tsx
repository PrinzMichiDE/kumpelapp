import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, History, Newspaper, Users } from 'lucide-react'
import { prisma } from '@kumpelapp/db'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { OfflineBanner } from '@/components/offline-banner'
import { ScoreHero } from '@/components/score-hero'
import { NewsCard, type NewsItem } from '@/components/news-card'
import { TodayInAueHistoryCard } from '@/components/today-in-aue-history'
import { getServerSession } from '@/lib/auth-server'
import { withOptionalSession } from '@/lib/optional-session'
import { capabilityTone, matchDataCapability, staleLabel } from '@/lib/data-freshness'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Startseite',
  description:
    'Deine Fan-App für den FC Erzgebirge Aue: Spieltag, Tabelle, Kader, News, Tickets, Tippspiel und Tradition.',
}

type Upcoming = {
  id: string
  kickoff: Date
  homeTeam: string
  awayTeam: string
  homeIsOwn: boolean
}

function short(value: { shortName: string | null; name: string }) {
  return value.shortName || value.name
}

export default async function HomePage() {
  const now = new Date()
  let heroMatch: Parameters<typeof ScoreHero>[0]['match'] = null
  let news: NewsItem[] = []
  let upcoming: Upcoming[] = []
  let standing: { position: number; points: number; played: number } | null = null
  let source: string | null = null
  let updatedAt: Date | null = null
  let heroStale = false
  let heroStaleLabel: string | undefined
  let heroManualLabel: string | null = null
  let heroCapabilityLabel: string | null = null
  let heroCapabilityTone: 'neutral' | 'good' | 'warn' | 'info' = 'neutral'
  let heroNote: string | null = null
  let isLoggedIn = false

  try {
    const session = await withOptionalSession(() => getServerSession())
    isLoggedIn = Boolean(session?.user?.id)

    const [next, newsRows, fixtures, aueRow, syncLog] = await Promise.all([
      prisma.match.findFirst({
        where: {
          kickoff: { gte: new Date(now.getTime() - 3 * 60 * 60 * 1000) },
          status: { in: ['SCHEDULED', 'LIVE', 'POSTPONED'] },
          OR: [{ homeTeam: { isOwn: true } }, { awayTeam: { isOwn: true } }],
        },
        select: {
          id: true,
          kickoff: true,
          status: true,
          matchday: true,
          source: true,
          editorNote: true,
          homeGoals: true,
          awayGoals: true,
          homeTeam: { select: { name: true, shortName: true, isOwn: true } },
          awayTeam: { select: { name: true, shortName: true, isOwn: true } },
          venue: { select: { name: true } },
          sales: { take: 1, orderBy: { saleStart: 'asc' }, select: { shopUrl: true } },
          streams: { take: 1, select: { url: true } },
          events: { select: { id: true }, take: 1 },
        },
        orderBy: { kickoff: 'asc' },
      }),
      prisma.newsItem.findMany({
        orderBy: { publishedAt: 'desc' },
        take: 4,
        select: { id: true, title: true, publishedAt: true, source: true, externalUrl: true },
      }),
      prisma.match.findMany({
        where: {
          kickoff: { gte: now },
          status: { in: ['SCHEDULED', 'POSTPONED'] },
          OR: [{ homeTeam: { isOwn: true } }, { awayTeam: { isOwn: true } }],
        },
        include: {
          homeTeam: { select: { name: true, shortName: true, isOwn: true } },
          awayTeam: { select: { name: true, shortName: true, isOwn: true } },
        },
        orderBy: { kickoff: 'asc' },
        take: 6,
      }),
      prisma.standing.findFirst({
        where: { team: { isOwn: true } },
        orderBy: [{ league: { season: { startYear: 'desc' } } }, { position: 'asc' }],
        select: { position: true, points: true, played: true },
      }),
      prisma.sourceSyncLog.findFirst({
        where: { source: 'openligadb' },
        orderBy: { createdAt: 'desc' },
        select: { createdAt: true, ok: true },
      }),
    ])

    if (next) {
      heroMatch = {
        id: next.id,
        kickoff: next.kickoff,
        status: next.status,
        homeTeam: short(next.homeTeam),
        awayTeam: short(next.awayTeam),
        homeShort: next.homeTeam.shortName,
        awayShort: next.awayTeam.shortName,
        homeGoals: next.homeGoals,
        awayGoals: next.awayGoals,
        homeIsOwn: next.homeTeam.isOwn,
        venue: next.venue?.name ?? null,
        matchday: next.matchday,
        ticketShopUrl: next.sales[0]?.shopUrl ?? null,
        streamUrl: next.streams[0]?.url ?? null,
        editorNote: next.editorNote,
      }
      source = next.source || 'OpenLigaDB'
      updatedAt = syncLog?.createdAt ?? null
      const capability = matchDataCapability({
        status: next.status,
        hasEvents: (next.events?.length ?? 0) > 0,
        hasScore: next.homeGoals !== null && next.awayGoals !== null,
        source: next.source,
        updatedAt,
        editorNote: next.editorNote,
      })
      heroStale = capability.stale
      heroStaleLabel = staleLabel(updatedAt, 'openligadb') ?? undefined
      heroManualLabel = next.editorNote ? 'Redaktioneller Hinweis/Korrektur aktiv' : (!syncLog?.ok ? 'Letzter Sync mit Fehler' : null)
      heroCapabilityLabel = capability.label
      heroCapabilityTone = capabilityTone(capability.key)
      heroNote = `${capability.detail} Bei kurzfristigen Änderungen offizielle Meldungen prüfen.`
    }

    news = newsRows.map((row) => ({
      id: row.id,
      title: row.title,
      publishedAt: row.publishedAt,
      source: row.source,
      externalUrl: row.externalUrl,
    }))

    upcoming = fixtures.map((match) => ({
      id: match.id,
      kickoff: match.kickoff,
      homeTeam: short(match.homeTeam),
      awayTeam: short(match.awayTeam),
      homeIsOwn: match.homeTeam.isOwn,
    }))

    if (aueRow) {
      standing = { position: aueRow.position, points: aueRow.points, played: aueRow.played }
    }
  } catch (error) {
    console.error('Home data load error', error)
  }

  const otherFixtures = upcoming.filter((match) => match.id !== heroMatch?.id).slice(0, 5)

  return (
    <>
      <OfflineBanner />
      <Header />
      <main id="main-content" className="flex-1">
        <ScoreHero
          match={heroMatch}
          now={now}
          source={source}
          updatedAt={updatedAt}
          stale={heroStale}
          staleLabel={heroStaleLabel}
          manualLabel={heroManualLabel}
          capabilityLabel={heroCapabilityLabel}
          capabilityTone={heroCapabilityTone}
          note={heroNote}
        />

        <section aria-labelledby="schacht-heading" className="border-b border-fc-erz/70 bg-fc-bg py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="fc-label text-fc-licht">Aus der Redaktion</p>
                <h2 id="schacht-heading" className="fc-display mt-2 text-3xl text-fc-fg sm:text-4xl">
                  Neues aus dem Schacht
                </h2>
              </div>
              <Link
                href="/news"
                className="inline-flex min-h-11 items-center gap-1.5 border border-fc-erz px-4 text-xs font-bold uppercase tracking-wide text-fc-fg transition-colors hover:border-fc-licht/50 hover:text-fc-licht"
              >
                Alle News <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {news.length > 0 ? (
                news.map((item) => <NewsCard key={item.id} item={item} />)
              ) : (
                <div className="col-span-full border border-fc-erz bg-fc-surface/50 p-6 text-sm text-fc-asche">
                  Aktuell keine News vorhanden. Schau später wieder vorbei oder besuche die{' '}
                  <Link href="/news" className="text-fc-licht hover:underline">offizielle Website</Link>.
                </div>
              )}
            </div>
          </div>
        </section>

        <section aria-label="Überblick" className="bg-fc-surface/40 py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div className="border border-fc-erz bg-fc-schacht/60 p-6 transition-[border-color,box-shadow] duration-200 hover:border-fc-licht/30 hover:shadow-[0_16px_32px_-24px_rgba(0,0,0,0.7)] focus-within:border-fc-licht/30">
              <p className="fc-label text-fc-licht">Tabelle</p>
              <p className="fc-score mt-4 text-4xl text-fc-fg">
                {standing ? `${standing.position}.` : '–'}
              </p>
              <p className="mt-1 text-sm text-fc-asche">
                {standing ? `${standing.points} Punkte aus ${standing.played} Spielen` : 'Noch keine Daten'}
              </p>
              <Link href="/tabelle" className="mt-5 inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-wide text-fc-licht transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht">
                Zur Tabelle <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="border border-fc-erz bg-fc-schacht/60 p-6 transition-[border-color,box-shadow] duration-200 hover:border-fc-licht/30 hover:shadow-[0_16px_32px_-24px_rgba(0,0,0,0.7)] focus-within:border-fc-licht/30">
              <p className="fc-label flex items-center gap-1.5 text-fc-licht">
                <Newspaper className="h-3.5 w-3.5" aria-hidden="true" /> Spielbegegnungen
              </p>
              {otherFixtures.length > 0 ? (
                <ul className="mt-4 divide-y divide-fc-erz/70">
                  {otherFixtures.map((match) => (
                    <li key={match.id}>
                      <Link href={`/spiel/${match.id}`} className="flex min-h-11 items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fc-licht">
                        <span className="min-w-0 truncate text-fc-fg">
                          {match.homeTeam} <span className="text-fc-asche/50">–</span> {match.awayTeam}
                        </span>
                        <span className="shrink-0 text-xs font-semibold text-fc-asche">
                          {match.kickoff.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-fc-asche">Keine weiteren Termine geladen.</p>
              )}
              <Link href="/spielplan" className="mt-3 inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-wide text-fc-licht transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht">
                Alle Termine <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <TodayInAueHistoryCard compact />
          </div>
        </section>

        <section aria-labelledby="verein-heading" className="border-y border-fc-erz bg-fc-veilchen/15 py-14">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Users className="mx-auto h-8 w-8 text-fc-licht" aria-hidden="true" />
            <p className="fc-label mt-4 text-fc-licht">Der Verein bist Du</p>
            <h2 id="verein-heading" className="fc-display mt-3 text-3xl text-fc-fg sm:text-5xl">
              Gemeinsam Veilchen.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-fc-asche sm:text-base">
              Mitglied werden, Kumpels finden, Tipps spielen – hier ist dein Platz in der
              Veilchen-Familie. Die App ist unabhängig und nicht offiziell mit dem Verein verbunden.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/verein/mitgliedschaft"
                className="inline-flex min-h-12 items-center bg-fc-veilchen px-6 text-sm font-bold text-white transition-colors hover:bg-fc-violet"
              >
                Mitglied werden
              </Link>
              <Link
                href={isLoggedIn ? '/kumpels' : '/register'}
                className="inline-flex min-h-12 items-center border border-fc-licht/50 px-6 text-sm font-bold text-fc-licht transition-colors hover:bg-fc-licht/10"
              >
                {isLoggedIn ? 'Zu den Kumpels' : 'Kostenlos registrieren'}
              </Link>
              <Link
                href="/auswaerts/checkliste"
                className="inline-flex min-h-12 items-center border border-fc-erz px-6 text-sm font-bold text-fc-fg transition-colors hover:border-fc-licht/50 hover:text-fc-licht"
              >
                Matchday-Checkliste
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="tradition-heading" className="bg-fc-bg py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="fc-label flex items-center gap-1.5 text-fc-licht">
                  <History className="h-3.5 w-3.5" aria-hidden="true" /> Wismut-Erbe
                </p>
                <h2 id="tradition-heading" className="fc-display mt-2 text-3xl text-fc-fg sm:text-4xl">
                  Drei Meister. Ein Herz.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fc-asche">
                  1956, 1957, 1959: Die Veilchen schrieben Geschichte. Entdecke die Chronik,
                  Legenden und das „Heute in der Aue-Geschichte“.
                </p>
              </div>
              <Link
                href="/tradition"
                className="inline-flex min-h-11 items-center gap-1.5 border border-fc-erz px-4 text-xs font-bold uppercase tracking-wide text-fc-fg transition-colors hover:border-fc-licht/50 hover:text-fc-licht"
              >
                Zur Chronik <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
