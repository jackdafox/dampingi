# DAMPINGI interactive prototype

Mobile-first React prototype for the approved Phase 5 pilot: HOME-02, SRV-02, and BKG-01.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The app starts at HOME-02. Its primary action opens SRV-02 directly because SRV-01 is outside this pilot. Use the bottom navigation to inspect Layanan and the BKG-01 calendar demo.

## Checks

```bash
npm test
npm run build
```

## Prototype limits

- All family, appointment, and calendar values are fictional examples.
- Calendar dates are not psychologist availability. Selecting a sample date does not reserve an appointment.
- Service eligibility and psychologist details remain unconfirmed; the profile action stays disabled.
- No production backend, patient records, clinical scoring, real payment, or live meeting access.
- Only HOME-02, SRV-02, and BKG-01 are included. Other screens and booking steps remain out of scope.

## Stack

React, Vite, Tailwind CSS v4, Motion for React, CSS-variable design tokens, locally bundled Oswald/Nunito fonts, and inline SVG icons.
