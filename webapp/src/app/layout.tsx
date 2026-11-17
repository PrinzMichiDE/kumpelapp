import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Inter, Manrope } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from '@kumpelapp/ui'
import { ServiceWorkerRegister } from '@/components/sw-register'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
  weight: ['600', '700', '800'],
})

const appUrl = (
  process.env['NEXT_PUBLIC_APP_URL'] ||
  process.env['BETTER_AUTH_URL'] ||
  'https://wismut.vercel.app'
).replace(/\/$/, '')

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'KumpelApp - FC Erzgebirge Aue',
    template: '%s | KumpelApp',
  },
  description: 'Die ultimative Fan-App für den FC Erzgebirge Aue - Spieltag, Tabelle, Kader, News, Tickets, Tippspiel und mehr.',
  keywords: ['FC Erzgebirge Aue', 'Regionalliga Nordost', 'Fußball', 'Fan-App', 'Kumpelverein'],
  authors: [{ name: 'KumpelApp' }],
  creator: 'KumpelApp',
  publisher: 'KumpelApp',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: appUrl,
    siteName: 'KumpelApp',
    title: 'KumpelApp - FC Erzgebirge Aue',
    description: 'Die ultimative Fan-App für den FC Erzgebirge Aue',
    images: [
      {
        url: '/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KumpelApp - FC Erzgebirge Aue',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KumpelApp - FC Erzgebirge Aue',
    description: 'Die ultimative Fan-App für den FC Erzgebirge Aue',
    images: ['/brand/og-image.png'],
  },
  icons: {
    icon: '/brand/favicon.ico',
    shortcut: '/brand/favicon-16x16.png',
    apple: '/brand/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  themeColor: '#52388B',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${manrope.variable} ${barlowCondensed.variable} h-full antialiased`}
      data-theme="dark"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a href="#main-content" className="skip-link">
          Zum Hauptinhalt springen
        </a>
        <Providers>{children}</Providers>
        <MobileBottomNav />
        <Toaster />
        <ServiceWorkerRegister />
      </body>
    </html>
  )
}