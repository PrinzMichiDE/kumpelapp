import { NextResponse } from 'next/server'
import { getDailyHighlight, getUpcomingDatedEvents } from '@/lib/aue-history'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const now = new Date()
    const highlight = getDailyHighlight(now)
    const upcoming = getUpcomingDatedEvents(now, 5).map(({ event, next }) => ({
      year: event.year,
      month: event.month,
      day: event.day,
      title: event.title,
      description: event.description,
      category: event.category ?? 'sonstiges',
      nextDate: next.toISOString().slice(0, 10),
    }))

    return NextResponse.json({
      ok: true,
      date: now.toISOString().slice(0, 10),
      dateLabel: highlight.dateLabel,
      kind: highlight.kind,
      highlight: highlight.events.map((event) => ({
        year: event.year,
        month: event.month ?? null,
        day: event.day ?? null,
        title: event.title,
        description: event.description,
        category: event.category ?? 'sonstiges',
      })),
      upcoming,
      meta: {
        source: 'Kuratiertes Aue-Geschichtsarchiv (KumpelApp)',
        note: 'Tagesbezug basiert auf Europe/Berlin-nahem Kalendertag des Servers; Inhalte redaktionell gepflegt.',
      },
    })
  } catch (error) {
    console.error('Tradition today API error', error)
    return NextResponse.json({ ok: false, error: 'Traditionsdaten konnten nicht geladen werden.' }, { status: 503 })
  }
}
