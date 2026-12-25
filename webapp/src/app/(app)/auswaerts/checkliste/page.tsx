import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Bus, CalendarClock, Car, CloudSun, ExternalLink, MapPin, ShieldCheck, Ticket } from 'lucide-react'
import { prisma } from '@kumpelapp/db'
import { formatDate, formatKickoff } from '@kumpelapp/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@kumpelapp/ui'
import { AwayChecklist } from '@/components/away-checklist'
import { ShareAction } from '@/components/share-action'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Matchday-Checkliste',
  description:
    'Packliste für Aue-Auswärtsfahrten und Heimspiele: Ticket, Anfahrt, Wetter, Einlass und Fan-Utensilien – lokal auf deinem Gerät gespeichert.',
}

const quickTips = [
  {
    icon: TicketIcon,
    title: 'Ticket & Einlass',
    text: 'QR-Code testen, Ausweis bereithalten und Einlassregeln des Gästeblocks vorab prüfen.',
  },
  {
    icon: Car,
    title: 'Anfahrt planen',
    text: 'Stau, Parkplatz oder ÖPNV-Umstieg einplanen – besonders bei Abendspielen.',
  },
  {
    icon: CloudSun,
    title: 'Wetter checken',
    text: 'Gästeblöcke sind oft unüberdacht. Regen- oder Sonnenschutz rechtzeitig einpacken.',
  },
  {
    icon: ShieldCheck,
    title: 'Sicher & respektvoll',
    text: 'Nur erlaubte Fan-Utensilien mitnehmen und offizielle Hinweise vor Ort beachten.',
  },
] as const

function TicketIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </svg>
  )
}

type NextMatch = {
  id: string
  kickoff: Date
  homeTeam: string
  awayTeam: string
  isHome: boolean
  venue: string | null
  city: string | null
}

export default async function AuswaertsChecklistePage() {
  let nextMatch: NextMatch | null = null

  try {
    const now = new Date()
    const row = await prisma.match.findFirst({
      where: {
        kickoff: { gte: new Date(now.getTime() - 2 * 60 * 60 * 1000) },
        status: { in: ['SCHEDULED', 'LIVE', 'POSTPONED'] },
        OR: [{ homeTeam: { isOwn: true } }, { awayTeam: { isOwn: true } }],
      },
      include: {
        homeTeam: { select: { name: true, shortName: true, isOwn: true } },
        awayTeam: { select: { name: true, shortName: true, isOwn: true } },
        venue: { select: { name: true, city: true } },
      },
      orderBy: { kickoff: 'asc' },
    })

    if (row) {
      nextMatch = {
        id: row.id,
        kickoff: row.kickoff,
        homeTeam: row.homeTeam.shortName || row.homeTeam.name,
        awayTeam: row.awayTeam.shortName || row.awayTeam.name,
        isHome: row.homeTeam.isOwn,
        venue: row.venue?.name ?? null,
        city: row.venue?.city ?? null,
      }
    }
  } catch (error) {
    console.error('Checklist next match load error', error)
  }

  return (
    <div className="min-h-screen bg-fc-bg">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/auswaerts"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-medium text-fc-fg/70 transition-colors hover:text-fc-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Zurück zur Auswärts-Übersicht
          </Link>
        </div>

        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fc-violet-light/80">Matchday-Tool</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-fc-fg md:text-4xl">Matchday-Checkliste</h1>
          <p className="mt-3 text-base leading-relaxed text-fc-fg/72">
            Alles Wichtige für Auswärtsfahrt oder Heimspiel – von Ticket bis Rückfahrt. Hake Punkte ab, damit am Spieltag nichts fehlt.
          </p>
        </div>

        {nextMatch ? (
          <Card className="mb-6 border-fc-violet/20 bg-fc-violet/[0.05]">
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-fc-violet-light/85">Nächstes Spiel</p>
                <p className="mt-1 text-lg font-bold text-fc-fg">
                  {nextMatch.homeTeam} <span className="text-fc-fg/45">–</span> {nextMatch.awayTeam}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fc-fg/70">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarClock className="h-4 w-4 text-fc-fg/45" aria-hidden="true" />
                    {formatDate(nextMatch.kickoff)} · {formatKickoff(nextMatch.kickoff)} Uhr
                  </span>
                  {nextMatch.venue ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-fc-fg/45" aria-hidden="true" />
                      {[nextMatch.venue, nextMatch.city].filter(Boolean).join(', ')}
                    </span>
                  ) : null}
                  <span className={nextMatch.isHome ? 'font-medium text-fc-win' : 'font-medium text-fc-violet-light'}>
                    {nextMatch.isHome ? 'Heimspiel' : 'Auswärtsfahrt'}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:shrink-0">
                <ShareAction
                  title={`${nextMatch.homeTeam} vs ${nextMatch.awayTeam}`}
                  text={`${nextMatch.homeTeam} – ${nextMatch.awayTeam} · ${formatDate(nextMatch.kickoff)} ${formatKickoff(nextMatch.kickoff)} Uhr${nextMatch.venue ? ` · ${[nextMatch.venue, nextMatch.city].filter(Boolean).join(', ')}` : ''}`}
                  url={`/spiel/${nextMatch.id}`}
                  label="Teilen"
                  compact
                  className="min-h-10"
                />
                <a
                  href={`/api/v1/calendar/match/${nextMatch.id}`}
                  download
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-4 py-2 text-sm font-medium text-fc-fg transition-colors hover:border-fc-violet/35 hover:bg-fc-violet/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
                >
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  .ics
                </a>
                <Link
                  href={`/spiel/${nextMatch.id}`}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-fc-violet/30 bg-fc-violet/10 px-4 py-2 text-sm font-semibold text-fc-fg transition-colors hover:bg-fc-violet/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
                >
                  Zum Spiel
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <AwayChecklist />

          <div className="space-y-6">
            <Card className="border-fc-border/80">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Kurz-Tipps für unterwegs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickTips.map((tip) => (
                  <div key={tip.title} className="flex gap-3 rounded-xl border border-fc-border/60 bg-fc-bg/20 p-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-fc-violet/12 text-fc-violet ring-1 ring-inset ring-fc-violet/20">
                      <tip.icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-fc-fg">{tip.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-fc-fg/68">{tip.text}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-fc-violet/20 bg-fc-violet/[0.05]">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-fc-violet" aria-hidden="true" />
                  Nützliche nächste Schritte
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-fc-fg/75">
                <p>Prüfe vor der Abfahrt die Stadionseite deines Ziels: Gästeblock, Parken, ÖPNV und Hinweise können sich ändern.</p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/auswaerts"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-3 py-2 font-medium text-fc-fg transition-colors hover:border-fc-violet/35 hover:bg-fc-violet/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
                  >
                    <Bus className="h-4 w-4" aria-hidden="true" />
                    Stadion-Guides
                  </Link>
                  <Link
                    href="/stadionmodus"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-3 py-2 font-medium text-fc-fg transition-colors hover:border-fc-violet/35 hover:bg-fc-violet/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
                  >
                    <Ticket className="h-4 w-4" aria-hidden="true" />
                    Stadionmodus
                  </Link>
                  <Link
                    href="/spielplan"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-3 py-2 font-medium text-fc-fg transition-colors hover:border-fc-violet/35 hover:bg-fc-violet/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Spielplan
                  </Link>
                </div>
                <p className="text-xs leading-relaxed text-fc-fg/50">
                  Hinweis: Die Checkliste ist eine praktische Hilfe und ersetzt keine offiziellen Stadion-, Sicherheits- oder Ticketinformationen.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
