export default function RootLoading() {
  return (
    <div
      className="relative flex min-h-[100dvh] flex-1 items-center justify-center overflow-hidden bg-fc-schacht px-4 py-10 sm:py-12"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="fc-schacht-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fc-licht/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(42rem,100vw)] -translate-x-1/2 rounded-full bg-fc-veilchen/20 blur-3xl"
      />

      <span className="sr-only">Seite wird geladen</span>

      <div className="relative w-full max-w-md">
        <div className="border border-fc-erz/80 bg-fc-schacht/70 p-6 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:p-8">
          <p className="fc-label text-center text-fc-licht/90">KumpelApp</p>

          <div className="mt-5 flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className="relative mb-5 flex h-14 w-14 items-center justify-center border border-fc-licht/35 bg-fc-veilchen/20"
            >
              <span className="absolute inset-[3px] border border-fc-licht/15" />
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-fc-licht/20 border-t-fc-licht motion-reduce:animate-none" />
            </div>

            <p className="fc-display text-2xl text-fc-fg sm:text-3xl">Einen Moment</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-fc-asche">
              Wir holen die neuesten Veilchen-Inhalte für dich.
            </p>
          </div>

          <div className="mt-7 space-y-4" aria-hidden="true">
            <div className="h-1 w-full overflow-hidden bg-fc-erz/60">
              <div className="animate-fc-shimmer h-full w-1/2 bg-fc-licht/35 motion-reduce:w-1/3 motion-reduce:animate-pulse" />
            </div>

            <div className="space-y-3 border border-fc-erz/60 bg-fc-granit/20 p-4">
              <div className="animate-fc-shimmer h-2.5 w-24 bg-fc-veilchen/30 motion-reduce:animate-pulse" />
              <div className="animate-fc-shimmer h-4 w-4/5 bg-fc-surface/80 ring-1 ring-inset ring-fc-border/30 motion-reduce:animate-pulse" />
              <div className="animate-fc-shimmer h-3 w-full bg-fc-surface/60 ring-1 ring-inset ring-fc-border/25 motion-reduce:animate-pulse" />
              <div className="animate-fc-shimmer h-3 w-2/3 bg-fc-surface/50 ring-1 ring-inset ring-fc-border/25 motion-reduce:animate-pulse" />
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] tracking-[0.04em] text-fc-asche/70">
            FC Erzgebirge Aue · KumpelApp
          </p>
        </div>
      </div>
    </div>
  )
}
