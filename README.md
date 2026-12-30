# DAMPINGI interactive prototype

Responsive React and TypeScript prototype for HOME-02, SRV-02, BKG-01, and PRF-01.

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
3. Tap `Jadwal` to inspect BKG-01. January 2027 has seven fictional sample dates. Select one to see its full date; `Pilih waktu` stays disabled because no real schedule or time-selection screen exists.
4. Move to February to see the empty sample month. Use the back button to return to SRV-02 or `Beranda` to return home.
5. Tap `Profil` to view and edit the shared fictional parent name and email. In local development, the profile loads from and saves to Supabase; only `@example.test` emails are accepted.

## Reset the demo

Refresh the browser page to return to HOME-02 and clear the selected sample date. Profile edits persist in the Supabase demo row during local development.

## Database foundation

Drizzle schema and migration tooling use Supabase Postgres. The local-development-only `/api/profile` route reads and updates one shared fictional parent row server-side. The browser never receives database credentials. Profile and date examples live in `src/demo-data.ts`; all dates are fictional examples, not actual availability.

To prepare a database connection, copy `.env.example` to `.env` and set `DATABASE_URL` to the Supabase **Transaction pooler** URI from the project's Connect panel. Keep `.env` private. The server-only client disables prepared statements for transaction-pooler compatibility.

Generate and check a migration without connecting to Supabase:

```bash
npm run db:generate
npm run db:check
```

The current Supabase demo database contains three fictional parent placeholders, two psychologist placeholders, and seven fictional booking-date samples from `src/demo-data.ts`. Only the shared demo parent profile is connected to the app, and only in local development. Do not use these values as real client records or availability.

## Checks

```bash
npm test
npm run typecheck
npm run build
```

## Prototype limits

- All family, appointment, and calendar values are fictional examples.
- Calendar dates are not psychologist availability. Selecting a sample date does not reserve an appointment.
- Service eligibility and psychologist details remain unconfirmed; the psychologist profile action in SRV-02 stays disabled.
- No production backend, patient records, clinical scoring, real payment, or live meeting access.
- HOME-02, SRV-02, BKG-01, and PRF-01 are included. Other screens and booking steps remain out of scope.

## Stack

Next.js App Router, React, Tailwind CSS v4, Motion for React, CSS-variable design tokens, locally bundled Oswald/Nunito fonts, and inline SVG icons.
