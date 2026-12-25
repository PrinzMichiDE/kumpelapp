'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { CheckCircle2, Circle, ListChecks, RotateCcw, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@kumpelapp/ui'
import { cn } from '@kumpelapp/utils'

type ChecklistItem = {
  id: string
  label: string
  hint?: string
}

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: 'ticket', label: 'Ticket / QR-Code', hint: 'Digital oder ausgedruckt – plus Ausweis falls personalisiert.' },
  { id: 'money', label: 'Bargeld & Karte', hint: 'Nicht jeder Gästebereich akzeptiert Karte.' },
  { id: 'phone', label: 'Handy geladen + Powerbank', hint: 'Für Ticket, Route, Wetter und Rückfahrt.' },
  { id: 'weather', label: 'Wetterfest packen', hint: 'Regenjacke, Sonnencreme oder warme Schicht je nach Prognose.' },
  { id: 'travel', label: 'Anfahrt & Rückfahrt geprüft', hint: 'Route, Abfahrtzeiten, Parkplatz oder ÖPNV-Plan.' },
  { id: 'entry', label: 'Gästeblock & Einlass gecheckt', hint: 'Einlasszeit, erlaubte Gegenstände, Block-Infos.' },
  { id: 'fan', label: 'Schal / Fan-Utensilien', hint: 'Veilchen raus – aber nur stadionkonforme Sachen.' },
  { id: 'personal', label: 'Medikamente & Persönliches', hint: 'Was du unterwegs wirklich brauchst.' },
]

const STORAGE_KEY = 'kumpelapp:away-checklist:v1'

function subscribeStorage(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  const handler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onStoreChange()
  }
  window.addEventListener('storage', handler)
  return () => window.removeEventListener('storage', handler)
}

function getSnapshot(): string {
  if (typeof window === 'undefined') return '{}'
  return window.localStorage.getItem(STORAGE_KEY) ?? '{}'
}

function getServerSnapshot(): string {
  return '{}'
}

export function AwayChecklist({
  title = 'Auswärts-Checkliste',
  subtitle = 'Packliste für den Spieltag – wird lokal auf deinem Gerät gespeichert.',
  compact = false,
}: {
  title?: string
  subtitle?: string
  compact?: boolean
}) {
  const stored = useSyncExternalStore(subscribeStorage, getSnapshot, getServerSnapshot)
  const checked = useMemo(() => {
    try {
      const parsed = JSON.parse(stored) as unknown
      if (!parsed || typeof parsed !== 'object') return {}
      return Object.fromEntries(Object.entries(parsed as Record<string, unknown>).filter(([, v]) => typeof v === 'boolean')) as Record<string, boolean>
    } catch {
      return {}
    }
  }, [stored])
  function persist(next: Record<string, boolean>) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }))
    } catch {
      // localStorage kann im Privatmodus/bei Quota fehlschlagen – UI bleibt nutzbar.
    }
  }

  const doneCount = useMemo(() => DEFAULT_ITEMS.filter((item) => checked[item.id]).length, [checked])
  const progress = Math.round((doneCount / DEFAULT_ITEMS.length) * 100)
  const allDone = doneCount === DEFAULT_ITEMS.length

  function toggle(id: string) {
    persist({ ...checked, [id]: !checked[id] })
  }

  function reset() {
    persist({})
  }

  return (
    <Card className={cn('border-fc-border/80', allDone && 'border-fc-win/30 bg-fc-win/[0.04]')}>
      <CardHeader className={cn('pb-3', compact && 'p-4 pb-2')}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className={cn('inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-inset', allDone ? 'bg-fc-win/12 text-fc-win ring-fc-win/25' : 'bg-fc-violet/12 text-fc-violet ring-fc-violet/25')}>
                <ListChecks className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              {title}
            </CardTitle>
            <p className="mt-2 text-sm leading-relaxed text-fc-fg/70">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-3 py-2 text-xs font-medium text-fc-fg/75 transition-[border-color,background-color,color] duration-200 hover:border-fc-violet/35 hover:bg-fc-violet/10 hover:text-fc-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
            aria-label="Checkliste zurücksetzen"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Zurücksetzen
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs font-medium">
            <span className={cn(allDone ? 'text-fc-win' : 'text-fc-fg/65')}>
              {allDone ? (
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Alles gepackt – gute Fahrt!
                </span>
              ) : (
                `${doneCount} von ${DEFAULT_ITEMS.length} erledigt`
              )}
            </span>
            <span className="tabular-nums text-fc-fg/55">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-fc-bg/70 ring-1 ring-inset ring-fc-border/60" role="progressbar" aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={DEFAULT_ITEMS.length} aria-label="Checklisten-Fortschritt">
            <div
              className={cn('h-full rounded-full transition-[width,background-color] duration-300', allDone ? 'bg-fc-win' : 'bg-fc-violet')}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className={cn('pt-0', compact && 'p-4 pt-0')}>
        <ul className="space-y-2">
          {DEFAULT_ITEMS.map((item) => {
            const isDone = Boolean(checked[item.id])
            return (
              <li key={item.id}>
                <label
                  className={cn(
                    'flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 transition-[border-color,background-color,box-shadow] duration-200',
                    'focus-within:outline-none focus-within:ring-2 focus-within:ring-fc-violet focus-within:ring-offset-2 focus-within:ring-offset-fc-surface',
                    isDone
                      ? 'border-fc-win/25 bg-fc-win/[0.06]'
                      : 'border-fc-border/60 bg-fc-bg/20 hover:border-fc-violet/30 hover:bg-fc-bg/35',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggle(item.id)}
                    className="sr-only"
                    aria-describedby={`${item.id}-hint`}
                  />
                  <span className={cn('mt-0.5 shrink-0', isDone ? 'text-fc-win' : 'text-fc-fg/35')} aria-hidden="true">
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </span>
                  <span className="min-w-0">
                    <span className={cn('block text-sm font-medium', isDone ? 'text-fc-fg/70 line-through decoration-fc-fg/25' : 'text-fc-fg')}>
                      {item.label}
                    </span>
                    {item.hint ? (
                      <span id={`${item.id}-hint`} className={cn('mt-0.5 block text-xs leading-relaxed', isDone ? 'text-fc-fg/45' : 'text-fc-fg/60')}>
                        {item.hint}
                      </span>
                    ) : null}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-fc-fg/45">
          Lokal gespeichert (nur auf diesem Gerät). Keine Kontodaten, kein Tracking.
        </p>
      </CardContent>
    </Card>
  )
}
