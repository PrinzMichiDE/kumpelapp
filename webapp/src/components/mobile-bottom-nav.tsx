'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDays, Radio, Trophy, UserRound } from 'lucide-react'
import { cn } from '@kumpelapp/utils'

const items = [
  { name: 'Spieltag', href: '/spielplan', icon: CalendarDays },
  { name: 'Stadion', href: '/stadionmodus', icon: Radio },
  { name: 'Tipps', href: '/tippspiel', icon: Trophy },
  { name: 'Profil', href: '/profil', icon: UserRound },
]

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Schnellnavigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-fc-erz bg-fc-schacht/95 shadow-[0_-8px_24px_-18px_rgba(0,0,0,0.85)] backdrop-blur-md supports-[backdrop-filter]:bg-fc-schacht/85 lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-md px-2 py-1.5 text-[11px] font-semibold transition-[color,background-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht focus-visible:ring-inset active:scale-[0.98]',
                  active
                    ? 'bg-fc-veilchen/15 text-fc-licht'
                    : 'text-fc-asche hover:bg-fc-granit/70 hover:text-fc-fg'
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 top-0 h-0.5 rounded-b-full bg-fc-licht transition-opacity duration-200',
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
                  )}
                />
                <item.icon
                  className={cn(
                    'h-5 w-5 transition-transform duration-200',
                    active ? 'scale-100' : 'group-hover:scale-[1.04]'
                  )}
                  aria-hidden="true"
                />
                <span className="leading-none">{item.name}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
