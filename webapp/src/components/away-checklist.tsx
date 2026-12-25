'use client'

import { useMemo, useState, useSyncExternalStore } from 'react'
import { Check, CheckCircle2, Circle, Copy, Home, ListChecks, MapPin, Printer, RotateCcw, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@kumpelapp/ui'
import { cn } from '@kumpelapp/utils'

type ChecklistItem = {
  id: string
  label: string
  hint?: string
}

type Mode = 'away' | 'home'

const AWAY_ITEMS: ChecklistItem[] = [
  { id: 'ticket', label: 'Ticket / QR-Code', hint: 'Digital oder ausgedruckt – plus Ausweis falls personalisiert.' },
  { id: 'money', label: 'Bargeld & Karte', hint: 'Nicht jeder Gästebereich akzeptiert Karte.' },
  { id: 'phone', label: 'Handy geladen + Powerbank', hint: 'Für Ticket, Route, Wetter und Rückfahrt.' },
  { id: 'weather', label: 'Wetterfest packen', hint: 'Regenjacke, Sonnencreme oder warme Schicht je nach Prognose.' },
  { id: 'travel', label: 'Anfahrt & Rückfahrt geprüft', hint: 'Route, Abfahrtzeiten, Parkplatz oder ÖPNV-Plan.' },
  { id: 'entry', label: 'Gästeblock & Einlass gecheckt', hint: 'Einlasszeit, erlaubte Gegenstände, Block-Infos.' },
  { id: 'fan', label: 'Schal / Fan-Utensilien', hint: 'Veilchen raus – aber nur stadionkonforme Sachen.' },
  { id: 'personal', label: 'Medikamente & Persönliches', hint: 'Was du unterwegs wirklich brauchst.' },
]

const HOME_ITEMS: ChecklistItem[] = [
  { id: 'ticket', label: 'Dauerkarte / Ticket / QR-Code', hint: 'Digital oder ausgedruckt – rechtzeitig öffnen.' },
  { id: 'money', label: 'Bargeld & Karte', hint: 'Für Essen, Getränke oder Fanartikel im Stadion.' },
  { id: 'phone', label: 'Handy geladen', hint: 'Ticket, Stadionmodus, Fotos und Abstimmungen.' },
  { id: 'weather', label: 'Wetterfest anziehen', hint: 'Erzgebirgswetter: lieber eine Schicht mehr.' },
  { id: 'arrival', label: 'Anreise & Einlasszeit geplant', hint: 'Parkplatz, Bahn oder Fußweg vorher kurz checken.' },
  { id: 'entry', label: 'Block / Einlass-Infos gecheckt', hint: 'Einlasszeit, Stadionregeln und Treffpunkt mit Kumpels.' },
  { id: 'fan', label: 'Schal / Trikot / Fan-Utensilien', hint: 'Veilchen-Look für den Erzgebirgsstadion-Tag.' },
  { id: 'personal', label: 'Medikamente & Persönliches', hint: 'Was du im Stadion brauchst.' },
]

const STORAGE_KEY = 'kumpelapp:away-checklist:v2'
const LEGACY_KEY = 'kumpelapp:away-checklist:v1'

type StoredState = {
  mode: Mode
  checkedByMode: Record<Mode, Record<string, boolean>>
}

function defaultState(): StoredState {
  return { mode: 'away', checkedByMode: { away: {}, home: {} } }
}

function parseState(raw: string | null): StoredState {
  if (!raw) return defaultState()
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return defaultState()
    const obj = parsed as Record<string, unknown>

    // v2 shape
    if (obj.mode === 'away' || obj.mode === 'home') {
      const checkedByMode = (obj.checkedByMode && typeof obj.checkedByMode === 'object' ? obj.checkedByMode : {}) as Record<string, unknown>
      const readMode = (m: Mode) => {
        const v = checkedByMode[m]
        if (!v || typeof v !== 'object') return {}
        return Object.fromEntries(Object.entries(v as Record<string, unknown>).filter(([, val]) => typeof val === 'boolean')) as Record<string, boolean>
      }
      return { mode: obj.mode, checkedByMode: { away: readMode('away'), home: readMode('home') } }
    }

    // legacy v1 shape: flat boolean map (away checklist)
    const legacy = Object.fromEntries(Object.entries(obj).filter(([, val]) => typeof val === 'boolean')) as Record<string, boolean>
    return { mode: 'away', checkedByMode: { away: legacy, home: {} } }
  } catch {
    return defaultState()
  }
}

function readRaw(): string | null {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_KEY)
}

function subscribeStorage(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  const handler = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY || e.key === LEGACY_KEY) onStoreChange()
  }
  window.addEventListener('storage', handler)
  return () => window.removeEventListener('storage', handler)
}

function getSnapshot(): string {
  return readRaw() ?? '{}'
}

function getServerSnapshot(): string {
  return '{}'
}

function itemsForMode(mode: Mode): ChecklistItem[] {
  return mode === 'home' ? HOME_ITEMS : AWAY_ITEMS
}

export function AwayChecklist({
  title,
  subtitle,
  compact = false,
}: {
  title?: string
  subtitle?: string
  compact?: boolean
}) {
  const stored = useSyncExternalStore(subscribeStorage, getSnapshot, getServerSnapshot)
  const state = useMemo(() => parseState(stored), [stored])
  const mode = state.mode
  const items = itemsForMode(mode)
  const checked = useMemo(() => state.checkedByMode[mode] || {}, [state.checkedByMode, mode])

  function persist(next: StoredState) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }))
    } catch {
      // localStorage kann im Privatmodus/bei Quota fehlschlagen – UI bleibt nutzbar.
    }
  }

  const doneCount = useMemo(() => items.filter((item) => checked[item.id]).length, [items, checked])
  const progress = Math.round((doneCount / items.length) * 100)
  const allDone = doneCount === items.length

  function toggle(id: string) {
    persist({
      ...state,
      checkedByMode: {
        ...state.checkedByMode,
        [mode]: { ...checked, [id]: !checked[id] },
      },
    })
  }

  function reset() {
    persist({
      ...state,
      checkedByMode: { ...state.checkedByMode, [mode]: {} },
    })
  }

  function setMode(nextMode: Mode) {
    persist({ ...state, mode: nextMode })
  }

  const [copied, setCopied] = useState(false)
  const [showOpenOnly, setShowOpenOnly] = useState(false)

  async function copySummary() {
    const done = items.filter((i) => checked[i.id]).map((i) => `✅ ${i.label}`)
    const open = items.filter((i) => !checked[i.id]).map((i) => `⬜ ${i.label}`)
    const heading = mode === 'home' ? 'Heimspiel-Checkliste (FC Erzgebirge Aue)' : 'Auswärts-Checkliste (FC Erzgebirge Aue)'
    const text = [`${heading}`, `${doneCount}/${items.length} erledigt`, '', ...done, ...(done.length && open.length ? [''] : []), ...open].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard kann blockiert sein – kein harter Fehler.
    }
  }

  const resolvedTitle = title ?? (mode === 'home' ? 'Heimspiel-Checkliste' : 'Auswärts-Checkliste')
  const resolvedSubtitle =
    subtitle ??
    (mode === 'home'
      ? 'Packliste für den Heimspieltag im Erzgebirgsstadion – lokal auf deinem Gerät gespeichert.'
      : 'Packliste für den Auswärts-Spieltag – lokal auf deinem Gerät gespeichert.')

  return (
    <Card className={cn('border-fc-border/80', allDone && 'border-fc-win/30 bg-fc-win/[0.04]')}>
      <CardHeader className={cn('pb-3', compact && 'p-4 pb-2')}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className={cn('inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-inset', allDone ? 'bg-fc-win/12 text-fc-win ring-fc-win/25' : 'bg-fc-violet/12 text-fc-violet ring-fc-violet/25')}>
                <ListChecks className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              {resolvedTitle}
            </CardTitle>
            <p className="mt-2 text-sm leading-relaxed text-fc-fg/70">{resolvedSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-3 py-2 text-xs font-medium text-fc-fg/75 transition-[border-color,background-color,color] duration-200 hover:border-fc-violet/35 hover:bg-fc-violet/10 hover:text-fc-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
              aria-label="Checkliste kopieren"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-fc-win" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? 'Kopiert' : 'Kopieren'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-fc-border bg-fc-bg/40 px-3 py-2 text-xs font-medium text-fc-fg/75 transition-[border-color,background-color,color] duration-200 hover:border-fc-violet/35 hover:bg-fc-violet/10 hover:text-fc-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg"
              aria-label="Checkliste drucken"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Drucken
            </button>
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
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Checklisten-Modus">
          <button
            type="button"
            onClick={() => setMode('away')}
            aria-pressed={mode === 'away'}
            className={cn(
              'inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg',
              mode === 'away' ? 'bg-fc-violet text-white shadow-sm' : 'border border-fc-border bg-fc-bg/30 text-fc-fg/75 hover:border-fc-violet/35 hover:bg-fc-violet/10',
            )}
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Auswärts
          </button>
          <button
            type="button"
            onClick={() => setMode('home')}
            aria-pressed={mode === 'home'}
            className={cn(
              'inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-violet focus-visible:ring-offset-2 focus-visible:ring-offset-fc-bg',
              mode === 'home' ? 'bg-fc-violet text-white shadow-sm' : 'border border-fc-border bg-fc-bg/30 text-fc-fg/75 hover:border-fc-violet/35 hover:bg-fc-violet/10',
            )}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Heimspiel
          </button>
          <label className="ml-auto inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-fc-border bg-fc-bg/30 px-3 py-2 text-sm text-fc-fg/75 transition-colors hover:border-fc-violet/35 hover:bg-fc-violet/10">
            <input
              type="checkbox"
              checked={showOpenOnly}
              onChange={(e) => setShowOpenOnly(e.target.checked)}
              className="h-4 w-4 rounded border-fc-border bg-fc-bg text-fc-violet focus:ring-fc-violet"
            />
            Nur offene
          </label>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs font-medium">
            <span className={cn(allDone ? 'text-fc-win' : 'text-fc-fg/65')}>
              {allDone ? (
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {mode === 'home' ? 'Alles bereit – viel Spaß im Erzgebirgsstadion!' : 'Alles gepackt – gute Fahrt!'}
                </span>
              ) : (
                `${doneCount} von ${items.length} erledigt`
              )}
            </span>
            <span className="tabular-nums text-fc-fg/55">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-fc-bg/70 ring-1 ring-inset ring-fc-border/60" role="progressbar" aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={items.length} aria-label="Checklisten-Fortschritt">
            <div
              className={cn('h-full rounded-full transition-[width,background-color] duration-300', allDone ? 'bg-fc-win' : 'bg-fc-violet')}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className={cn('pt-0', compact && 'p-4 pt-0')}>
        <ul className="space-y-2">
          {items.filter((item) => !showOpenOnly || !checked[item.id]).map((item) => {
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
                    aria-describedby={`${mode}-${item.id}-hint`}
                  />
                  <span className={cn('mt-0.5 shrink-0', isDone ? 'text-fc-win' : 'text-fc-fg/35')} aria-hidden="true">
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </span>
                  <span className="min-w-0">
                    <span className={cn('block text-sm font-medium', isDone ? 'text-fc-fg/70 line-through decoration-fc-fg/25' : 'text-fc-fg')}>
                      {item.label}
                    </span>
                    {item.hint ? (
                      <span id={`${mode}-${item.id}-hint`} className={cn('mt-0.5 block text-xs leading-relaxed', isDone ? 'text-fc-fg/45' : 'text-fc-fg/60')}>
                        {item.hint}
                      </span>
                    ) : null}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
        {showOpenOnly && doneCount === items.length ? (
          <p className="mt-3 rounded-lg border border-fc-win/20 bg-fc-win/[0.05] px-3 py-2 text-sm text-fc-win">
            Alle Punkte erledigt. Du kannst den Filter ausschalten, um die Liste komplett zu sehen.
          </p>
        ) : null}
        <p className="mt-4 text-xs leading-relaxed text-fc-fg/45">
          Lokal gespeichert (nur auf diesem Gerät). Kein Konto, kein Tracking.
        </p>
      </CardContent>
    </Card>
  )
}
