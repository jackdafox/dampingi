# BKG-01 — Choose a date

**Phase:** 5 pilot specification
**Status:** Proposal for user review
**Visual direction:** A — Warm and nurturing
**Static visual:** [`BKG-01.html`](../../05-ui/wireframes/phase5-pilot/BKG-01.html)
**Reference:** 390 × 844 CSS px; minimum test width 320 px
**Requirements:** REQ-03, REQ-11, REQ-12 in [`traceability.md`](../../01-discovery/traceability.md)

## Goal

A parent selects a date that the chosen psychologist has supplied as available, then continues to time selection. Choosing a date does not book or hold an appointment.

## Preconditions and route

- **Entry:** after viewing the chosen psychologist’s profile (PSY-01); that profile is outside this pilot specification.
- A service and psychologist are selected and remain visible as context.
- The calendar receives dates from the psychologist’s availability source. How online slots stay synchronized with in-person appointments is unresolved.
- **Next:** selected date → BKG-02 time selection (outside this pilot), then BKG-03 booking summary.
- **Back:** return to the selected psychologist/profile without claiming the date remains reserved.

## Content order

| Priority | Content | Component | Rule |
|---|---|---|---|
| 1 | Back action and “Pilih tanggal” title | AppHeader | Clear step context; no false progress completion. |
| 2 | Selected service and psychologist | AppointmentContext | Use verified labels; keep visible while browsing dates. |
| 3 | Month and year controls | CalendarGrid header | Localize Indonesian month names; previous/next controls have descriptive labels. |
| 4 | Weekday labels and date cells | CalendarGrid / DateCell | Mark available, unavailable, today, and selected states with text/semantics as well as color. |
| 5 | Availability explanation | StatusNotice | This preview labels dates as examples and not bookable; the interactive flow must explain schedule-sourced availability. No hold guarantee. |
| 6 | Continue action | PrimaryButton | `Pilih waktu`; disabled in this static preview and until a currently valid date is selected in the interactive flow. |

## States

- **Loading:** announce schedule loading and prevent selecting stale dates.
- **Dates available:** only source-provided dates are selectable; no default date is preselected.
- **Selected date:** the static preview marks a sample date and keeps `Pilih waktu` disabled, so it omits a duplicate summary. The interactive flow must show the full localized date before continuing.
- **No dates in displayed range:** explain that no dates are available in this range; offer month navigation. Do not imply the psychologist has no future availability.
- **Unavailable schedule:** state that the schedule cannot be loaded; offer retry and preserve service/provider context.
- **Date became unavailable:** revalidate before continuing, clear stale selection, explain what changed, and let the parent select another date.
- **Demo fixture:** synthetic dates must have a visible demo label and must not appear bookable as real availability.

## Interaction and accessibility

- Use an accessible calendar grid with keyboard navigation, visible focus, localized full-date labels, and programmatic selected/unavailable states.
- Provide a non-color availability cue (for example, disabled dates plus a short legend). Do not use color alone to encode availability.
- Ensure month navigation and date controls have at least 44 × 44 px targets where layout allows.
- Announce schedule loading, errors, and changed availability as status updates. Do not move focus unexpectedly after a refresh.
- Do not show a countdown, slot lock, payment timer, or guarantee. Hold duration and revalidation behavior are open product decisions.

## Acceptance checks

1. Only dates supplied by the selected psychologist’s schedule can be selected.
2. Selecting a date does not create or reserve an appointment.
3. `Pilih waktu` becomes available only after a valid date is selected and revalidated.
4. Service and psychologist context remain consistent through BKG-02 and BKG-03 in the eventual flow.
5. Calendar is operable by keyboard and assistive technology; availability is not conveyed by color alone.
6. At 320 px, no horizontal overflow; localized date labels remain readable.

## Test cases

These are planned manual acceptance checks, not executed tests. Implement and run them during Phase 6.

| ID | Scenario | Expected result |
|---|---|---|
| BKG01-TC-01 | Load schedule with supplied available dates | Only source-provided dates are selectable; none is preselected. |
| BKG01-TC-02 | Select date and continue | Date is revalidated; continue leads to BKG-02 without claiming a booking or hold. |
| BKG01-TC-03 | Selected date becomes unavailable | Stale date is cleared; parent receives an explanation and can choose another. |
| BKG01-TC-04 | Navigate calendar by keyboard and assistive technology | Month/date controls expose names and states; focus is visible; status is not color-only. |
| BKG01-TC-05 | Open at 320 px or with loading/error state | No horizontal overflow; status and retry are understandable. |

## Dependencies and unresolved decisions

Availability source, in-person conflict prevention, time zone, booking horizon, refresh/revalidation behavior, slot hold, and cancellation rules remain unresolved. BKG-02 must display the approved time zone before a time is confirmed. Do not expand beyond HOME-02, SRV-02, and BKG-01 until the user reviews this pilot set.
