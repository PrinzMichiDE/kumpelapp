import { AlertCircle, CheckCircle2, Clock, Radio } from 'lucide-react'
import { cn } from '@kumpelapp/utils'
import {
  matchStatusBadge,
  capabilityBadge,
  type StatusBadgeData,
  type StatusTone,
} from '@/lib/matchday-presentation'

const toneClasses: Record<StatusTone, string> = {
  live: 'border-fc-loss/50 bg-fc-loss/15 text-fc-loss',
  warn: 'border-fc-licht/40 bg-fc-licht/10 text-fc-licht',
  good: 'border-fc-win/40 bg-fc-win/10 text-fc-win',
  neutral: 'border-fc-erz bg-fc-granit/80 text-fc-asche',
  info: 'border-fc-violet/40 bg-fc-violet/10 text-fc-violet-light',
}

const toneIcons: Record<StatusTone, typeof Radio> = {
  live: Radio,
  warn: Clock,
  good: CheckCircle2,
  neutral: Clock,
  info: AlertCircle,
}

export function StatusPill({
  data,
  className,
  liveAnnounce = false,
}: {
  data: StatusBadgeData
  className?: string
  liveAnnounce?: boolean
}) {
  const Icon = toneIcons[data.tone]
  const isLive = data.tone === 'live'

  return (
    <span
      role={isLive || liveAnnounce ? 'status' : undefined}
      aria-live={isLive || liveAnnounce ? 'polite' : undefined}
      aria-atomic={isLive || liveAnnounce ? true : undefined}
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1 text-[11px] font-bold uppercase leading-none tracking-[0.08em]',
        toneClasses[data.tone],
        className
      )}
    >
      {isLive ? (
        <span
          className="fc-licht-puls h-1.5 w-1.5 shrink-0 rounded-full bg-current motion-reduce:animate-none motion-reduce:opacity-100"
          aria-hidden="true"
        />
      ) : (
        <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      <span>{data.label}</span>
    </span>
  )
}

export function MatchStatusPill({
  status,
  className,
}: {
  status: string
  className?: string
}) {
  return <StatusPill data={matchStatusBadge(status)} className={className} liveAnnounce={status === 'LIVE'} />
}

export function CapabilityPill({
  status,
  hasEvents,
  stale = false,
  className,
}: {
  status: string
  hasEvents: boolean
  stale?: boolean
  className?: string
}) {
  return (
    <StatusPill
      data={capabilityBadge({ status, hasEvents, stale })}
      className={className}
      liveAnnounce={status === 'LIVE' || stale}
    />
  )
}
