# KumpelApp

Die ultimative Fan-App für den FC Erzgebirge Aue.

## Features

- **Spieltag & Tabelle**: Live-Daten aus der Regionalliga Nordost (OpenLigaDB `rlno`)
- **Kader & News**: Aggregiert aus offiziellen Quellen (fc-erzgebirge.de, fussball.de)
- **Auswärts-Guide**: Alle 17 Stadien mit Anfahrt, Gästeblock, Parken & Wetter
- **Tradition & Quiz**: 3× DDR-Meister, FDGB-Pokal, Legenden, 80 Jahre Vereinsgeschichte
- **Tickets**: PDF-Import mit Parsing, QR-Erkennung, Apple/Google Wallet
- **Kumpels**: Gruppen, Tippspiel (3/2/1/0), Check-in, Mitfahrbörse
- **Push**: Anstoß, Tore, Ergebnisse, News – nur für Favoriten
- **Offline-First**: Funktioniert im Stadion ohne Netz

## Tech Stack

- **Monorepo**: Turborepo + pnpm Workspaces
- **Web**: Next.js 15 (App Router), React 19, TypeScript strict
- **UI**: Tailwind CSS v4, shadcn/ui (Radix UI), Dark-First Design
- **Mobile**: Flutter 3 (getrennt, gleiche Contracts)
- **Auth**: Better Auth (Email/Passwort + OAuth)
- **DB**: PostgreSQL + Prisma ORM
- **Cache**: Redis (Upstash)
- **Storage**: Vercel Blob
- **Push**: Firebase Cloud Messaging
- **Analytics**: Umami (cookiefrei)

## Quick Start

```bash
# Dependencies installieren
pnpm install

# Environment konfigurieren
cp .env.example .env
# .env bearbeiten

# Datenbank setup
pnpm db:generate
pnpm db:push
pnpm db:seed

# Development starten
pnpm dev
```

## Project Structure

```
wismut/
├── apps/
│   ├── webapp/          # Next.js 15 Web App
│   └── mobile/          # Flutter App (zukünftig)
├── packages/
│   ├── api-contracts/   # Zod Schemas (shared Web/Flutter)
│   ├── api-client/      # Typisierter API Client
│   ├── auth/            # Better Auth Config
│   ├── db/              # Prisma Schema & Client
│   ├── domain/          # Reine Fachlogik (Tipps, Tabelle, etc.)
│   ├── ingest/          # Fremdquellen-Adapter (OpenLigaDB, etc.)
│   ├── ticket-parser/   # PDF → Ticketdaten
│   ├── wallet-pass/     # Apple/Google Wallet Pässe
│   ├── ui/              # shadcn/ui Komponenten
│   ├── utils/           # Helpers (Datum, Strings, etc.)
│   ├── config/          # Shared Configs (TS, ESLint)
│   └── firebase-admin/  # Firebase Admin SDK Wrapper
├── tooling/
│   ├── scripts/         # Ingest-Scripts
│   └── seed-data/       # JSON Seeds (Stadien, Fanclubs, etc.)
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

## Kleiner Plan (Stand: Dezember 2026)

Der vollständige Plan mit nur offenen Arbeiten steht in [`plan.md`](plan.md). Die nächsten Schritte in Kurzform:

1. **Datenwahrheit & Betrieb (P0):** RLNO-Quellen 2026/27 real auditieren, Quelle/Stand/Prüfstatus auf allen Kernflächen, Sync-Observability, Admin-Overrides und Saison-Rollover.
2. **Matchday & Offline (P0/P1):** Stadionmodus 2.0 härten, ehrliche Live-Capability-UX, Offline-Kernflows verifizieren, Kalender (ICS) und Teilen verbessern.
3. **Auswärts, Tradition & Inhalte (P1):** Auswärts-Venues mit Prüfstatus verifizieren, Auswärtsfahrer-Tools, Wismut-/Veilchen-Timeline, Quiz-Faktencheck und News-Kuration.
4. **Community & Personalisierung (P1/P2):** Push-Präferenzen und Ruhezeiten, optionales Fan-Typ-Onboarding, Tippspiel-Autoauswertung, Moderation für Gruppen und Mitfahrten.
5. **Tickets, Sicherheit & Launch (P1/P2):** Ticket-Parser mit Golden-Files, realistischer Wallet-Scope, AuthZ/Rate-Limits/Datenminimierung, A11y/QA und Marken-/Lizenzfreigabe vor dem Launch.

**P0-Definition of Done vor breitem Launch:** A1–A4, B1–B3 und die Grundklärung zu E5 sind abgeschlossen; Kernseiten zeigen verlässliche Datenzustände inklusive Fallback.

## Commands

```bash
# Alle Pakete bauen
pnpm build

# Tests laufen
pnpm test

# Linting
pnpm lint

# Typecheck
pnpm typecheck

# Datenbank
pnpm db:generate
pnpm db:push
pnpm db:migrate
pnpm db:seed
pnpm db:studio

# Ingest Scripts
pnpm ingest:venues
pnpm ingest:away-info
pnpm ingest:traditions
pnpm ingest:quiz
```

## Deployment

- **Web**: Vercel Production (automatisch nach jedem Push auf main)
- **Mobile**: App Store / Play Store via Flutter Build

## Lizenzen & Quellen

- OpenLigaDB (CC0-ähnlich)
- fc-erzgebirge.de (Verlinkung, keine Volltextübernahme)
- fussball.de (Parsing, nur strukturierte Daten)
- Wikidata (CC0)
- OpenStreetMap (ODbL 1.0) – Attribution erforderlich
- Open-Meteo (CC BY 4.0)
- Wikipedia (CC BY-SA 4.0) – Attribution erforderlich

Siehe `/quellen` in der App für vollständige Liste.

## Markenrechte

„Kumpelverein“, „Kumpelclub“ und das Vereinswappen sind geschützte Marken des FC Erzgebirge Aue e.V. Vor produktivem Launch ist eine schriftliche Freigabe einzuholen oder ein neutraler Name/Icon zu verwenden.

## Contributing

1. Branch erstellen: `git checkout -b feature/mein-feature`
2. Änderungen committen (Conventional Commits)
3. Tests & Linting prüfen: `pnpm test && pnpm lint`
4. PR erstellen

## Roadmap

Siehe [`plan.md`](plan.md) für den detaillierten offenen Umsetzungsplan und die priorisierte Reihenfolge.