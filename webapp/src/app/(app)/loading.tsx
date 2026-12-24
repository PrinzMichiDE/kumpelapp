import { cn } from '@kumpelapp/utils'

function Bone({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-fc-shimmer bg-fc-surface/60 ring-1 ring-inset ring-fc-border/35 motion-reduce:animate-pulse',
        className
      )}
    />
  )
}

export default function AppLoading() {
  return (
    <div className="min-h-screen bg-fc-bg" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Inhalt wird geladen</span>

      <div className="border-b border-fc-erz/70 bg-fc-schacht/40">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <Bone className="h-3 w-28 bg-fc-veilchen/25" />
              <Bone className="mt-4 h-10 w-64 max-w-full sm:h-12 sm:w-80" />
              <Bone className="mt-4 h-4 w-full max-w-2xl" />
              <Bone className="mt-2 h-4 w-2/3 max-w-lg" />
            </div>
            <div
              aria-hidden="true"
              className="hidden h-11 w-11 shrink-0 items-center justify-center border border-fc-licht/30 bg-fc-veilchen/15 sm:flex"
            >
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-fc-licht/20 border-t-fc-licht motion-reduce:animate-none" />
            </div>
          </div>
        </div>
        <div className="fc-hairline" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-4" aria-hidden="true">
          <Bone className="h-3 w-24 bg-fc-veilchen/20" />
          <Bone className="h-3 w-20" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden border border-fc-erz/80 bg-fc-surface/35 p-5"
              aria-hidden="true"
            >
              <div className="mb-4 flex items-start gap-3">
                <Bone className="h-11 w-11 shrink-0 border border-fc-erz/50" />
                <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                  <Bone className="h-4 w-32 max-w-[70%]" />
                  <Bone className="h-3 w-20 max-w-[45%]" />
                </div>
              </div>
              <div className="space-y-2.5">
                <Bone className="h-3.5 w-full" />
                <Bone className="h-3.5 w-[92%]" />
                <Bone className="h-3.5 w-[76%]" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-fc-erz/60 pt-4">
                <Bone className="h-3 w-20" />
                <Bone className="h-8 w-24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
