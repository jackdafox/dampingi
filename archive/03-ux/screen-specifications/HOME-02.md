# HOME-02 — Returning parent

**Phase:** 5 pilot specification
**Status:** Proposal for user review
**Visual direction:** A — Warm and nurturing
**Static visual:** [`HOME-02.html`](../../05-ui/wireframes/phase5-pilot/HOME-02.html)
**Reference:** 390 × 844 CSS px; minimum test width 320 px
**Requirements:** REQ-06, REQ-07, REQ-09, REQ-10, REQ-12 in [`traceability.md`](../../01-discovery/traceability.md)

## Goal

A returning parent can understand the next appointment state immediately and find the next relevant action without mistaking a demo, pending item, or unavailable service for a confirmed one.

## Entry and navigation

- **Entry:** successful demo sign-in or return from another screen.
- **Primary action:** `Jadwalkan konsultasi` → SRV-01 service catalog. SRV-01 is outside this Phase 5 pilot.
- **Appointment:** appointment summary → APT-03 only when that destination and data state are implemented.
- **Report:** released report preview → RPT-02 only when the report exists and access is approved.
- **Navigation:** Beranda, Layanan, Jadwal, Profil. Show current destination with text and a programmatic selected state.

## Content order

| Priority | Content | Component | Rule |
|---|---|---|---|
| 1 | DAMPINGI wordmark and account/profile action | AppHeader | Use fictional profile only in demo; no real personal data. |
| 2 | Greeting | Greeting | Warm, short Bahasa Indonesia copy; no age, clinical, or family assumptions. |
| 3 | Next appointment | UpcomingAppointment | Show only known service, psychologist, date/time, and state. Mark synthetic demo content visibly. |
| 4 | Main next action | PrimaryButton | `Jadwalkan konsultasi`, or `Lengkapi detail anak` when a paid demo booking has incomplete intake. |
| 5 | Service and schedule navigation | BottomNavigation | Keep Layanan and Jadwal in the labeled navigation; omit duplicate shortcut rows from this compact preview. |
| 6 | Report state | ReportPreview / StatusNotice | Show a released report only with approved access; omit an empty panel from the static preview rather than imply availability. |
| Persistent | Main navigation | BottomNavigation | Keep labels visible; do not rely on icons alone. |

## States

- **Loading:** stable shell and labeled loading state; avoid a blank screen.
- **No appointment:** explain that no upcoming appointment is available in this account; show the service-browse action.
- **Upcoming appointment:** show the known appointment context and link to its details.
- **Incomplete intake:** replace the main action with `Lengkapi detail anak`; resume the unfinished step without losing the booking context.
- **Session approaching:** use only a practice-defined threshold and verified schedule state. No countdown or join action until access rules are approved.
- **New released report:** show a clear available state and link to RPT-02; do not expose report content in a preview without access approval.
- **No report / pending report:** distinguish an empty history from a pending item; do not promise a release date.
- **Network error:** preserve shell; explain retry and offer retry action.

## Acceptance checks

1. At 390 × 844, next appointment and primary action appear without scrolling, as required by `DAMPINGI.md` Phase 5.
2. At 320 px, no horizontal overflow; labels wrap without clipping.
3. Appointment service/provider/date/time are consistent with the detail destination when that flow exists.
4. A synthetic appointment is clearly labeled and never appears as actual psychologist availability.
5. Every navigation item has a text label, visible focus, and an accessible selected state.
6. Empty, pending, incomplete, and released report states are distinct and use text beyond color.

## Test cases

These are planned manual acceptance checks, not executed tests. Implement and run them during Phase 6.

| ID | Scenario | Expected result |
|---|---|---|
| HOME02-TC-01 | Load upcoming appointment at 390 × 844 | Appointment summary and primary action visible without scrolling. |
| HOME02-TC-02 | Open at 320 px | No horizontal overflow; all essential labels wrap visibly. |
| HOME02-TC-03 | Open with no appointment / incomplete intake / pending report | Each state has distinct text and correct next action; no false confirmation or release promise. |
| HOME02-TC-04 | Navigate with keyboard and screen reader | Focus is visible; navigation labels and current destination are announced. |
| HOME02-TC-05 | Load synthetic demo appointment | Demo label is visible; no real availability is implied. |

## Dependencies and unresolved decisions

Account/access model, appointment states, session-start rules, report availability/access, and real schedule integration remain unresolved. Do not invent these to complete this screen. APT-03 and RPT-02 are destination references, not part of the three-screen Phase 5 pilot.
