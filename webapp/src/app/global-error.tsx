'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, Home, RefreshCw, RotateCcw } from 'lucide-react'
import './globals.css'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="de" className="h-full antialiased" data-theme="dark">
      <body className="min-h-full bg-fc-bg text-fc-fg antialiased">
        <main
          id="main-content"
          className="relative flex min-h-screen items-center justify-center overflow-hidden bg-fc-schacht px-4 py-14 sm:px-6"
        >
          <div className="fc-schacht-texture pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fc-loss/45 to-transparent"
          />

          <div
            role="alert"
            aria-live="assertive"
            className="relative w-full max-w-xl border border-fc-erz/80 bg-fc-granit/25 p-6 text-center backdrop-blur-sm sm:p-8"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border border-fc-loss/35 bg-fc-loss/10">
              <AlertTriangle className="h-7 w-7 text-fc-loss" aria-hidden="true" />
            </div>
            <p className="fc-label text-fc-loss/90">Kritischer Fehler</p>
            <h1 className="fc-display mt-3 text-3xl text-fc-fg sm:text-4xl">
              Die App konnte nicht geladen werden.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-fc-asche sm:text-base">
              Ein unerwartetes Problem hat den Ladevorgang unterbrochen. Du kannst es erneut versuchen, die Seite neu laden oder zur Startseite zurückkehren.
            </p>
            {error.digest ? (
              <p className="mt-4 text-xs text-fc-asche/70">
                Fehlercode: <span className="font-mono tabular-nums text-fc-asche">{error.digest}</span>
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-fc-veilchen px-6 text-sm font-bold text-white transition-colors hover:bg-fc-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Erneut versuchen
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-fc-erz px-6 text-sm font-bold text-fc-fg transition-colors hover:border-fc-licht/40 hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Seite neu laden
              </button>
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-fc-licht/45 px-6 text-sm font-bold text-fc-licht transition-colors hover:bg-fc-licht/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-offset-2 focus-visible:ring-offset-fc-schacht"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Zur Startseite
              </Link>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-fc-asche/70">
              Wenn das Problem anhält, prüfe deine Verbindung oder versuche es in einigen Minuten erneut.
            </p>
          </div>
        </main>
      </body>
    </html>
  )
}
