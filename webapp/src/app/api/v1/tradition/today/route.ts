import { NextRequest, NextResponse } from 'next/server'
import { getDailyHighlight, getUpcomingDatedEvents } from '@/lib/aue-history'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const now = new Date()
    const limitParam = Number(request.nextUrl.searchParams.get('limit') ?? '5')
    const limit = Number.isFinite(limitParam) ? Math.min(10, Math.max(1, Math.floor(limitParam))) : 5
    const highlight = getDailyHighlight(now)
    const upcoming = getUpcomingDatedEvents(now, limit).map(({ event, next }) => ({
      year: event.year,
      month: event.month,
      day: event.day,
      title: event.title,
      description: event.description,
      category: event.category ?? 'sonstiges',
      nextDate: next.toISOString().slice(0, 10),
      shareText: `${String(next.getDate()).padStart(2, '0')}.${String(next.getMonth() + 1).padStart(2, '0')}. ${event.year}: ${event.title} – ${event.description}`,
    }))

    const highlightItems = highlight.events.map((event) => ({
      year: event.year,
      month: event.month ?? null,
      day: event.day ?? null,
      title: event.title,
      description: event.description,
      category: event.category ?? 'sonstiges',
      shareText: `${highlight.dateLabel} ${event.year}: ${event.title} – ${event.description}`,
    }))

    return NextResponse.json({
      ok: true,
      date: now.toISOString().slice(0, 10),
      dateLabel: highlight.dateLabel,
      kind: highlight.kind,
      highlight: highlightItems,
      upcoming,
      meta: {
        source: 'Kuratiertes Aue-Geschichtsarchiv (KumpelApp)',
        note: 'Tagesbezug basiert auf Europe/Berlin-nahem Kalendertag des Servers; Inhalte redaktionell gepflegt. Query: limit=1..10 (Default 5).',
      },
    })
  } catch (error) {
    console.error('Tradition today API error', error)
    return NextResponse.json({ ok: false, error: 'Traditionsdaten konnten nicht geladen werden.' }, { status: 503 })
  }
}
