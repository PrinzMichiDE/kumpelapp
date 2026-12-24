import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Calendar, Home, Newspaper, Table2 } from 'lucide-react'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { OfflineBanner } from '@/components/offline-banner'

export const metadata: Metadata = {
  title: 'Seite nicht gefunden | KumpelApp',
  description: 'Die angeforderte Seite wurde nicht gefunden.',
  robots: { index: false, follow: false },
}

const actions = [
  {
    href: '/',
    label: 'Zur Startseite',
    description: 'Überblick, nächstes Spiel und News',
    icon: Home,
  },
  {
    href: '/spielplan',
    label: 'Zum Spielplan',
    description: 'Alle Begegnungen der Saison',
    icon: Calendar,
  },
  {
    href: '/tabelle',
    label: 'Zur Tabelle',
    description: 'Platzierung und Punkte im Blick',
    icon: Table2,
  },
  {
    href: '/news',
    label: 'Zu den News',
    description: 'Aktuelles rund um die Veilchen',
    icon: Newspaper,
  },
] as const

export default function NotFound() {
  return (
    <>
      <OfflineBanner />
      <Header />
      <main
        id="main-content"
        className="relative flex flex-1 items-center overflow-hidden border-b border-fc-erz bg-fc-schacht px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="fc-schacht-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fc-licht/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[min(44rem,100vw)] -translate-x-1/2 rounded-full bg-fc-veilchen/20 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-12">
            <div>
              <p className="fc-label text-fc-licht/90">Fehler 404</p>
              <p
                aria-hidden="true"
                className="fc-display mt-3 text-[clamp(4.5rem,16vw,9rem)] leading-[0.82] text-fc-veilchen/25"
              >
                404
              </p>
              <h1 className="fc-display -mt-3 max-w-2xl text-4xl text-fc-fg sm:text-5xl lg:text-6xl">
                Dieser Weg führt ins Leere.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fc-asche sm:text-lg">
                Die Seite gibt es nicht, wurde verschoben oder der Link stimmt nicht mehr.
                Kein Grund zur Sorge — hier findest du schnell zurück ins Spiel.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex min-h-12 items-center gap-2 bg-fc-veilchen px-6 text-sm font-bold text-white transition-colors hover:bg-fc-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht"
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                  Zur Startseite
                </Link>
                <Link
                  href="/spielplan"
                  className="inline-flex min-h-12 items-center gap-2 border border-fc-licht/45 px-6 text-sm font-bold text-fc-licht transition-colors hover:bg-fc-licht/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht"
                >
                  Zum Spielplan
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="border border-fc-erz/80 bg-fc-granit/20 p-5 backdrop-blur-sm sm:p-6">
              <p className="fc-label text-fc-licht/90">Schnell weiter</p>
              <ul className="mt-4 divide-y divide-fc-erz/70 border-y border-fc-erz/70">
                {actions.map((action) => {
                  const Icon = action.icon
                  return (
                    <li key={action.href}>
                      <Link
                        href={action.href}
                        className="group flex min-h-14 items-start gap-4 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fc-licht"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-fc-erz bg-fc-schacht/70 text-fc-licht transition-[border-color,background-color,color] duration-200 group-hover:border-fc-licht/40 group-hover:bg-fc-veilchen/20">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 text-sm font-semibold text-fc-fg transition-colors group-hover:text-fc-licht">
                            {action.label}
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-fc-asche/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fc-licht motion-reduce:transform-none"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-fc-asche">
                            {action.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-fc-asche/75">
                Tipp: Wenn du einem alten Lesezeichen gefolgt bist, findest du den Inhalt meist über Startseite oder Spielplan.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
