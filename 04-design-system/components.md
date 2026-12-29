# Component guidance — Phase 5 proposal

**Status:** Component contracts for HOME-02, SRV-02, and BKG-01 only. This is not a component implementation or dependency approval.
**Future stack preference:** React, Tailwind CSS, CSS-variable light/dark tokens, Radix UI where an accessible primitive fits, Motion for React for restrained transitions, and consistent SVG icons. Keep the static HTML/CSS wireframe unchanged. Confirm current package choices and documentation in Phase 6 before installing dependencies.

## Shared state contract

Interactive components must define relevant states before implementation: default, hover, keyboard focus, pressed/selected, disabled, loading, empty, and error. Do not invent states that do not apply. State must remain understandable without color or motion. Use concise Bahasa Indonesia user-facing messages; technical notes and source names remain in English.

## Component contracts

| Component | Use and behavior | Required states / accessibility |
|---|---|---|
| `AppHeader` | Screen title, explicit back action in the booking flow, optional profile shortcut on HOME-02. | Back button has a descriptive accessible name and 44 px target; do not make the whole header a control. |
| `BottomNavigation` | Four destinations: Beranda, Layanan, Jadwal, Profil. Persistent on HOME-02; hidden during focused booking steps unless later research supports another pattern. | Use a navigation landmark, text labels, selected state such as `aria-current="page"`, visible focus, and 44 px targets. |
| `PrimaryButton` | One main action per screen; text names the action, not only “Lanjut”. | Default, hover, focus, pressed, disabled, loading. Disabled reason is visible in text nearby; loading prevents duplicate activation and announces progress. |
| `TextLink` | Secondary navigation or detail disclosure. | Descriptive label, visible focus, adequate contrast, not color-only. |
| `StatusNotice` | Eligibility, availability, report, network, or payment state. | Status icon plus text; use `role="status"` for nonurgent updates and `role="alert"` only for urgent errors. Provide light/dark semantic pairs from tokens. |
| `UpcomingAppointment` | HOME-02 session summary: only approved service/provider/date/time data. | Loading, upcoming, incomplete intake, no appointment, and unavailable/error. The whole summary may link to APT-03 only when the destination exists; keep other actions separate. |
| `ServiceSummary` | SRV-02 title, approved description, format, and practice-confirmed eligibility/fee/duration. | Clearly separate unknown or pending approval from available/bookable. Do not show an enabled booking CTA until online eligibility and required content are approved. |
| `EligibilityNotice` | State whether the service may be booked online for the relevant audience, using practice-approved rules. | Confirmed eligible, confirmed ineligible, or not yet confirmed. No diagnosis, screening, or clinical decision is made by this UI. |
| `CalendarGrid` | BKG-01 date selection for the chosen psychologist and service. | Loading, dates available, no dates, unavailable range, selected date, and error. Keyboard-operable grid, localized date labels, visible focus, unavailable state announced, and no color-only availability cue. |
| `DateCell` | One date in `CalendarGrid`. | 44 px target where practical; accessible full-date label; selected state exposed; unavailable dates cannot be selected. |
| `AppointmentContext` | Compact selected psychologist/service summary at SRV-02/BKG-01 transitions where known. | Unknown values remain explicit placeholders; don't present fictional data as live availability. |
| `ReportPreview` | HOME-02 may show a released or pending state only if the product later confirms report behavior. | Available, pending, none, or error. Never imply a report exists or has a release date without approved data. |
| `InlineValidation` | Field-level feedback if later screens add a form. | Programmatically associated with its field; explain both problem and recovery; retain entered demo values when safe. Not used to collect child data in this phase. |

## Layout and behavior notes

- Use CSS variables from `tokens.json` as the source of color and theme values; Tailwind utilities consume those tokens rather than duplicate hex values.
- Group related content with spacing and headings first. Use a border or subtle surface only when it clarifies a boundary.
- Use Radix primitives only for matching interactive needs; compose labels, descriptions, and error relationships explicitly.
- Use Lucide SVG icons at consistent optical size and stroke. Decorative botanical art is not an icon and must not convey status.
- Motion is optional, short, and nonessential. Respect `prefers-reduced-motion`; never animate availability or success in a way that implies a real booking or payment.
- Verify light and dark contrast for each real component pairing. The candidate ratios are documented in `tokens.json` companion notes in `visual-direction.md`; test final rendered combinations during Phase 6.
