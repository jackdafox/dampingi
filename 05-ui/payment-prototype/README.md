# DAMPINGI payment prototype

React/Tailwind recreation of the single BKG-01 payment screen.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build check:

```bash
npm run build
```

## Prototype limits

- One payment screen only; full booking flow remains product direction.
- Psychologist, service, slot, fee, and method values are placeholders.
- Method choice and payment action are disabled. No payment is processed.
- Theme toggle and policy disclosure are local preview interactions only.
- No patient data, backend, or payment credentials.

## Stack

React, Tailwind CSS v4, CSS variable light/dark tokens, Radix UI Radio Group, Motion for React, and inline SVG icons. Motion is the current package successor to Framer Motion; import with `motion/react`.
