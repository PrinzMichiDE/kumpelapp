import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Bus, Car, CloudSun, ExternalLink, MapPin, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@kumpelapp/ui'
import { AwayChecklist } from '@/components/away-checklist'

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

export default function AuswaertsChecklistePage() {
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
