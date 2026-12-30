# DAMPINGI interactive prototype

Responsive React and TypeScript prototype for the approved HOME-02, SRV-02, and BKG-01 screens.

Requires Node.js 20.19 or newer and npm.

## Install and run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. On Windows, double-click `run.bat` after installing dependencies; keep its console window open while using the app.

## Phone walkthrough

1. Open the app at about 390 CSS px wide. HOME-02 shows the fictional upcoming appointment.
2. Tap `Jadwalkan konsultasi` to open SRV-02. Online eligibility and psychologist details are unconfirmed, so `Lihat psikolog` stays disabled.
3. Tap `Jadwal` to inspect BKG-01. January 2027 has three fictional sample dates. Select one to see its full date; `Pilih waktu` stays disabled because no real schedule or time-selection screen exists.
4. Move to February to see the empty sample month. Use the back button to return to SRV-02 or `Beranda` to return home.

## Reset the demo

Refresh the browser page to return to HOME-02 and clear the selected sample date. Prototype state exists only in React memory; the app does not persist it between page loads.

## Database foundation

Drizzle schema and migration tooling are ready for Supabase Postgres. The browser prototype does not connect to the database. Profile and date examples live in `src/demo-data.ts`; all dates are fictional examples, not actual availability.

To prepare a database connection, copy `.env.example` to `.env` and set `DATABASE_URL` to the Supabase **Transaction pooler** URI from the project's Connect panel. Keep `.env` private. The server-only client disables prepared statements for transaction-pooler compatibility.

Generate and check a migration without connecting to Supabase:

```bash
npm run db:generate
npm run db:check
```

No migration was applied and no database was seeded. Do not use fictional profile/date values as real client records or availability.

## Checks

```bash
npm test
npm run typecheck
npm run build
```

## Prototype limits

- All family, appointment, and calendar values are fictional examples.
- Calendar dates are not psychologist availability. Selecting a sample date does not reserve an appointment.
- Service eligibility and psychologist details remain unconfirmed; the profile action stays disabled.
- No production backend, patient records, clinical scoring, real payment, or live meeting access.
- Only HOME-02, SRV-02, and BKG-01 are included. Other screens and booking steps remain out of scope.

## Stack

Next.js App Router, React, Tailwind CSS v4, Motion for React, CSS-variable design tokens, locally bundled Oswald/Nunito fonts, and inline SVG icons.
