'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, LogOut, Menu, Settings, Ticket, User, X } from 'lucide-react'
import { authClient } from '@kumpelapp/auth'
import { cn } from '@kumpelapp/utils'
import { Button } from '@kumpelapp/ui'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@kumpelapp/ui'
import { BrandMark } from '@/components/brand-mark'

type NavGroup = {
  label: string
  href: string
  items?: { name: string; href: string }[]
}

const navigation: NavGroup[] = [
  {
    label: 'Spieltag',
    href: '/spielplan',
    items: [
      { name: 'Spielplan', href: '/spielplan' },
      { name: 'Tabelle', href: '/tabelle' },
      { name: 'Saison', href: '/saison' },
      { name: 'Bilanz', href: '/gegner' },
    ],
  },
  {
    label: 'Verein',
    href: '/verein',
    items: [
      { name: 'Kader', href: '/kader' },
      { name: 'News', href: '/news' },
      { name: 'Verein', href: '/verein' },
      { name: 'Tradition', href: '/tradition' },
      { name: 'Quiz', href: '/quiz' },
    ],
  },
  {
    label: 'Fans',
    href: '/kumpels',
    items: [
      { name: 'Kumpels & Gruppen', href: '/kumpels' },
      { name: 'Tippspiel', href: '/tippspiel' },
      { name: 'Check-ins', href: '/checkins' },
      { name: 'Sammler', href: '/sammler' },
    ],
  },
  { label: 'Auswärts', href: '/auswaerts' },
  {
    label: 'Mehr',
    href: '/quellen',
    items: [
      { name: 'Kalender', href: '/kalender' },
      { name: 'Tickets', href: '/tickets' },
      { name: 'Quellen & Stand', href: '/quellen' },
      { name: 'Barrierefreiheit', href: '/barrierefreiheit' },
    ],
  },
]

const utilityLinks = [
  { name: 'Mitglied werden', href: '/verein/mitgliedschaft' },
  {
    name: 'Tickets',
    href: 'https://customer59.ticketing.cloud.sap/shop?shopid=103',
    external: true,
  },
  { name: 'Fanshop', href: 'https://www.fc-erzgebirge.shop', external: true },
]

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function groupIsActive(pathname: string, group: NavGroup) {
  if (isActivePath(pathname, group.href)) return true
  return group.items?.some((item) => isActivePath(pathname, item.href)) ?? false
}

function AccountMenu() {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return <div className="h-9 w-9 animate-pulse border border-fc-erz bg-fc-granit" aria-hidden="true" />
  }

  if (!session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login">
          <Button variant="ghost" size="sm" className="text-fc-asche hover:text-fc-fg">
            Anmelden
          </Button>
        </Link>
        <Link href="/register">
          <Button size="sm" className="bg-fc-veilchen hover:bg-fc-violet">Registrieren</Button>
        </Link>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 border border-fc-erz px-2.5 text-fc-fg hover:border-fc-violet/50"
          aria-label="Benutzermenü öffnen"
        >
          <User className="h-4 w-4" aria-hidden="true" />
          <span className="hidden max-w-28 truncate text-xs xl:block">
            {session.user.name || session.user.email}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 border-fc-erz bg-fc-granit">
        <DropdownMenuLabel className="truncate text-fc-fg">
          {session.user.name || session.user.email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-fc-erz" />
        <DropdownMenuItem asChild>
          <Link href="/profil" className="text-fc-fg focus:text-fc-licht">
            <User className="mr-2 h-4 w-4" aria-hidden="true" /> Profil
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/profil/einstellungen" className="text-fc-fg focus:text-fc-licht">
            <Settings className="mr-2 h-4 w-4" aria-hidden="true" /> Einstellungen
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/kumpels" className="text-fc-fg focus:text-fc-licht">
            <Ticket className="mr-2 h-4 w-4" aria-hidden="true" /> Kumpels & Tippspiel
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-fc-erz" />
        <DropdownMenuItem
          onClick={() => {
            void authClient.signOut({ callbackURL: '/' })
          }}
          className="text-fc-loss focus:text-fc-loss"
        >
          <LogOut className="mr-2 h-4 w-4" aria-hidden="true" /> Abmelden
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [prevPathname, setPrevPathname] = useState(pathname)
  const desktopNavRef = useRef<HTMLUListElement | null>(null)

  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setMobileMenuOpen(false)
    setOpenGroup(null)
  }

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!openGroup) return

    const onPointerDown = (event: PointerEvent) => {
      if (!desktopNavRef.current?.contains(event.target as Node)) {
        setOpenGroup(null)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openGroup])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-fc-erz bg-fc-schacht/95 backdrop-blur-md supports-[backdrop-filter]:bg-fc-schacht/85">
      <div className="border-b border-fc-erz/70 bg-fc-veilchen/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-4 sm:gap-6">
            {utilityLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-fc-fg/80 transition-colors hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht sm:text-[11px]"
                >
                  {link.name === 'Tickets' ? <Ticket className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden sm:block lg:hidden">
            <AccountMenu />
          </div>
        </div>
      </div>

      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Hauptnavigation"
      >
        <BrandMark />

        <ul ref={desktopNavRef} className="hidden items-center gap-1 lg:flex">
          {navigation.map((group) => {
            const active = groupIsActive(pathname, group)
            const hasItems = Boolean(group.items?.length)
            const isOpen = openGroup === group.label
            const menuId = `desktop-menu-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
            return (
              <li
                key={group.label}
                className="relative"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setOpenGroup((current) => (current === group.label ? null : current))
                  }
                }}
              >
                <div className="flex items-center">
                  <Link
                    href={group.href}
                    onClick={() => setOpenGroup(null)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-10 items-center px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht',
                      active ? 'text-fc-licht' : 'text-fc-fg/80 hover:text-fc-fg'
                    )}
                  >
                    {group.label}
                  </Link>
                  {hasItems ? (
                    <button
                      type="button"
                      aria-label={`${group.label} Untermenü ${isOpen ? 'schließen' : 'öffnen'}`}
                      aria-expanded={isOpen}
                      aria-controls={menuId}
                      aria-haspopup="menu"
                      onClick={() => setOpenGroup((current) => (current === group.label ? null : group.label))}
                      className="inline-flex h-10 w-6 items-center justify-center text-fc-asche hover:text-fc-licht focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fc-licht"
                    >
                      <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', isOpen && 'rotate-180')} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                {hasItems ? (
                  <ul
                    id={menuId}
                    role="menu"
                    aria-label={`${group.label} Untermenü`}
                    aria-hidden={!isOpen}
                    className={cn(
                      'absolute left-0 top-full z-50 min-w-52 border border-fc-erz bg-fc-granit py-2 shadow-xl shadow-black/40 transition-[opacity,transform] duration-150 ease-out',
                      isOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-1 opacity-0'
                    )}
                  >
                    {group.items?.map((item) => (
                      <li key={item.href} role="none">
                        <Link
                          href={item.href}
                          role="menuitem"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => setOpenGroup(null)}
                          className={cn(
                            'block px-4 py-2 text-sm transition-colors hover:bg-fc-veilchen/25 focus-visible:bg-fc-veilchen/25 focus-visible:outline-none',
                            isActivePath(pathname, item.href) ? 'text-fc-licht' : 'text-fc-fg/85'
                          )}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            )
          })}
        </ul>

        <div className="hidden lg:block">
          <AccountMenu />
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-fc-erz text-fc-fg transition-colors hover:border-fc-licht/50 lg:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-200 ease-out lg:hidden',
          mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="overflow-hidden border-t border-fc-erz bg-fc-schacht">
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-4 sm:px-6">
            <nav aria-label="Mobile Navigation">
              <ul className="divide-y divide-fc-erz/70">
                {navigation.map((group) => (
                  <li key={group.label}>
                    <Link
                      href={group.href}
                      onClick={() => setMobileMenuOpen(false)}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      className={cn(
                        'flex min-h-12 items-center px-1 text-sm font-bold uppercase tracking-[0.08em]',
                        groupIsActive(pathname, group) ? 'text-fc-licht' : 'text-fc-fg'
                      )}
                    >
                      {group.label}
                    </Link>
                    {group.items?.length ? (
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 pb-3 pl-1">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              tabIndex={mobileMenuOpen ? 0 : -1}
                              className="text-sm text-fc-asche hover:text-fc-fg"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap gap-2 border-t border-fc-erz pt-3">
              {utilityLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="border border-fc-erz px-3 py-2 text-xs font-semibold text-fc-fg"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="sm:hidden">
              <AccountMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
