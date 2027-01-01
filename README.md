# DAMPINGI interactive prototype

Responsive React and TypeScript prototype for HOME-02, SRV-02, BKG-01, and PRF-01.

Requires Node.js 22.18 or newer on the 22.x line, or Node.js 24 or newer, and npm.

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

Generate and check a migration without connecting to Supabase. Apply generated migrations with `npm run db:migrate`:

```bash
npm run db:generate
npm run db:check
```

Run `npm run db:migrate` before `npm run db:seed:psychologist` to store ten clearly labeled fictional psychologist profiles. Their credential field says credentials are unverified and not real; it makes no qualification claims. The repeatable seed updates only matching demo names or exact legacy placeholders. The app does not yet display psychologist records. Only the shared demo parent profile is connected to the app, and only in local development. Do not use demo values as real client records or availability.

## Checks

```bash
npm run lint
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

## Repository structure

```text
.
├── .serena/
│   └── .gitignore
├── app/
│   ├── api/profile/route.ts
│   ├── layout.tsx
│   └── page.tsx
├── archive/
│   ├── 01-discovery/
│   │   ├── assumptions.md
│   │   ├── client-brief.md
│   │   ├── feature-scope.md
│   │   ├── open-questions.md
│   │   ├── product-requirements.md
│   │   ├── target-audience.md
│   │   └── traceability.md
│   ├── 02-research/
│   │   ├── competitor-analysis.md
│   │   ├── design-recommendations.md
│   │   └── ui-patterns.md
│   ├── 03-ia-wireframes/
│   │   ├── information-architecture.md
│   │   └── payment-screen-wireframe.md
│   ├── 03-ux/screen-specifications/
│   │   ├── BKG-01.md
│   │   ├── HOME-02.md
│   │   └── SRV-02.md
│   ├── 04-design-system/
│   │   ├── components.md
│   │   ├── design-principles.md
│   │   ├── tokens.json
│   │   ├── typography.md
│   │   └── visual-direction.md
│   ├── 05-ui/
│   │   ├── concepts/HOME-02-directions.md
│   │   ├── payment-prototype/
│   │   │   ├── src/
│   │   │   │   ├── App.jsx
│   │   │   │   ├── Home02Directions.jsx
│   │   │   │   ├── main.jsx
│   │   │   │   └── styles.css
│   │   │   ├── README.md
│   │   │   ├── index.html
│   │   │   ├── package-lock.json
│   │   │   ├── package.json
│   │   │   └── vite.config.js
│   │   └── wireframes/
│   │       ├── phase5-pilot/
│   │       │   ├── assets/
│   │       │   │   ├── fonts/
│   │       │   │   │   ├── FONT-LICENSES.txt
│   │       │   │   │   ├── nunito-500-700-latin-ext.woff2
│   │       │   │   │   ├── nunito-500-700-latin.woff2
│   │       │   │   │   ├── oswald-600-latin-ext.woff2
│   │       │   │   │   └── oswald-600-latin.woff2
│   │       │   │   └── icons/LICENSE.txt
│   │       │   ├── BKG-01.html
│   │       │   ├── HOME-02.html
│   │       │   ├── SRV-02.html
│   │       │   ├── fonts.css
│   │       │   └── index.html
│   │       ├── screens/BKG-01.html
│   │       ├── screenshots/BKG-01.png
│   │       ├── index.html
│   │       └── styles.css
│   ├── 07-review/
│   │   ├── decision-log.md
│   │   └── visual-audit.md
│   ├── PRODUCT.md
│   └── README.md
├── db/
│   ├── client.ts
│   └── schema.ts
├── drizzle/
│   ├── meta/
│   │   ├── 0000_snapshot.json
│   │   └── _journal.json
│   └── 0000_watery_hiroim.sql
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   │   ├── FONT-LICENSES.txt
│   │   │   ├── nunito-500-700-latin-ext.woff2
│   │   │   ├── nunito-500-700-latin.woff2
│   │   │   ├── oswald-600-latin-ext.woff2
│   │   │   └── oswald-600-latin.woff2
│   │   └── icons/LICENSE.txt
│   ├── App.tsx
│   ├── calendar-model.ts
│   ├── demo-data.ts
│   ├── profile-client.ts
│   ├── profile-validation.ts
│   ├── service-catalog.ts
│   ├── styles.css
│   └── use-demo-profile.ts
├── tests/
│   ├── calendar-model.test.ts
│   ├── demo-data.test.ts
│   ├── navigation-icons.test.ts
│   ├── profile-client.test.ts
│   ├── profile-validation.test.ts
│   └── service-catalog.test.ts
├── .env.example
├── .gitignore
├── AGENTS.md
├── PROJECT_STATUS.md
├── README.md
├── drizzle.config.ts
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── run.bat
└── tsconfig.json
```

### Folder guide

- `app/` — Next.js pages, layout, and profile API route.
- `archive/` — Earlier research, product docs, designs, and prototypes.
- `db/` — Database client and schema.
- `drizzle/` — SQL migrations and migration metadata.
- `src/` — App UI, shared logic, demo data, and assets.
- `tests/` — Automated tests.
- `.serena/` — Serena project configuration support.
- `/caveman` — Not part of this repository. The Caveman reply-style skill lives in the Hermes profile, outside the project.

Tree lists tracked repository files. It excludes local secrets, installed dependencies, and generated build output.
