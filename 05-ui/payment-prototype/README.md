# DAMPINGI UI previews

Local React/Tailwind previews for the payment screen and Phase 4 HOME-02 visual-direction comparison.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL for the payment screen. Add `?home-directions` to compare the three HOME-02 concepts. Build check:

```bash
npm run build
```

## Prototype limits

- Payment screen values remain placeholders. Method choice and payment action are disabled; no payment is processed.
- HOME-02 cards are non-interactive visual concepts. Their appointment data is fictional and labeled; no service availability is implied.
- No patient data, backend, or payment credentials.

## Stack

React, Tailwind CSS v4, CSS-variable design tokens, Radix UI Radio Group, Motion for React, and inline SVG icons. The payment preview supports light/dark themes. Motion for React is the current package successor to Framer Motion; import with `motion/react`.
