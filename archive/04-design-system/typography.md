# Typography — Phase 5 proposal

**Status:** User-requested for the Phase 5 static previews; design-system proposal remains under review.

## Typeface

- **Headings:** Oswald, weight 600.
- **UI:** Nunito, weights 500–700.
- **Fallback:** `ui-sans-serif, system-ui, sans-serif`.
- **Implementation note:** The Phase 5 HTML previews self-host WOFF2 subsets in `../05-ui/wireframes/phase5-pilot/assets/fonts/`; bundled SIL Open Font License notices are in that folder. Keep production UI self-hosted too; do not require a third-party font request at runtime.
- **Numerals:** Use tabular numerals for appointment dates, times, prices, and durations so values align and remain easy to compare.

## Scale

| Token | Size / line height | Use |
|---|---:|---|
| Caption | 12 / 16 px | Nonessential metadata only; never the sole way to understand an action or status |
| Body small | 14 / 21 px | Supporting copy, helper text, dense calendar labels |
| Body | 16 / 24 px | Default paragraphs and controls |
| Label | 14 / 20 px, 500–700 weight | Form labels and compact navigation labels |
| Title small | 18 / 24 px, Oswald 600 | Section headings |
| Title | 24 / 30 px, Oswald 600 | Screen title |
| Display | 32 / 38 px, Oswald 600 | Greeting or one major summary value; use sparingly |

Use sentence case. Keep paragraph measure around 60–75 characters on wide screens. Let Bahasa Indonesia labels wrap; do not truncate essential copy. Avoid all-caps for long labels.

## Hierarchy and accessibility

- Use one H1 per screen and a logical heading order.
- Distinguish title, body, and metadata through size and weight, not color alone.
- Keep essential text at 14 px or larger in the app UI. Reserve 12 px for secondary metadata with adequate contrast.
- Use 1.5 line-height for body copy and at least 1.2 for headings.
- Verify actual font metrics, wrapping, and contrast at 320 px, 390 px, and the wider breakpoint after the font is loaded.
