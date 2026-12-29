# Approved visual direction — A

**Status:** Direction A selected by user on 2026-12-29. Phase 5 pilot specifications are in review; tokens and screen details remain proposals until approved.
**Source:** `../05-ui/concepts/HOME-02-directions.md` (the concept document lives one directory up from `04-design-system`; use `../05-ui/...` from this file).

## Direction contract

- **Name:** Warm and nurturing; adult-facing, never childlike.
- **Purpose:** Help a parent feel accompanied while making the next appointment action easy to scan.
- **Palette:** ivory `#F7F6F0`, surface `#FFFDFA`, sage `#587668`, peach `#E9B59A`, charcoal `#27342E`.
- **Typography:** User-requested Oswald 600 headings and Nunito 500–700 UI text; self-hosted WOFF2 with a system sans fallback; tabular numerals for dates, times, and amounts.
- **Icons:** Lucide line icons, consistent stroke and size; pair with labels where meaning is not obvious.
- **Illustration:** Small, sparse botanical line detail only where it does not compete with booking information. No child mascot or clinical imagery.
- **Signature move:** A quiet botanical gesture may connect a greeting to the next action; never use it to signal status or replace a control.
- **Layout:** Familiar mobile-app shell, clear work areas, generous whitespace, restrained surface grouping, minimal borders and shadows.

## Guardrails

1. Appointment, availability, report, credential, price, eligibility, and policy copy must use approved facts or labeled placeholders.
2. Parent-facing UI uses Bahasa Indonesia. Technical specifications remain in English.
3. Keep primary actions explicit and secondary actions quieter or progressively disclosed.
4. Preserve readable contrast, visible keyboard focus, reduced-motion behavior, and text wrapping.
5. This direction does not approve service availability, clinical claims, consent, fees, or operational policies.

## Contrast spot-check

Ratios were calculated from the candidate hex pairs using WCAG relative luminance. The target follows WCAG 2.2 AA Success Criteria 1.4.3 and 1.4.11; these are pair checks, not a substitute for testing final rendered components.

| Theme | Foreground / surface | Ratio |
|---|---|---:|
| Light | `#27342E` / `#F7F6F0` | 12.00:1 |
| Light | `#56635D` / `#F7F6F0` | 5.81:1 |
| Light | `#FFFFFF` / `#587668` | 4.99:1 |
| Light | `#27342E` / `#E9B59A` | 7.14:1 |
| Light | `#285C3A` / `#E6F2E8` | 6.80:1 |
| Light | `#76521A` / `#FFF1CC` | 6.25:1 |
| Light | `#93352F` / `#FDE9E7` | 6.44:1 |
| Light | `#315E59` / `#DCE8E7` | 5.82:1 |
| Dark | `#F7F6F0` / `#18221E` | 15.08:1 |
| Dark | `#C1CCC4` / `#222E28` | 8.53:1 |
| Dark | `#A9C3B0` / `#222E28` | 7.47:1 |
| Dark | `#18221E` / `#A9C3B0` | 8.64:1 |
| Dark | `#27342E` / `#F0BFA5` | 7.85:1 |
| Dark | `#A9D4B1` / `#20382B` | 7.67:1 |
| Dark | `#F0C879` / `#40351F` | 7.58:1 |
| Dark | `#F4A39A` / `#452624` | 6.78:1 |
| Dark | `#A9CFCC` / `#203838` | 7.41:1 |

## Review gate

A is the selected visual direction. Review the Phase 5 token proposal and the HOME-02, SRV-02, and BKG-01 specifications together. Do not expand screen specifications beyond these three until that review is approved.
