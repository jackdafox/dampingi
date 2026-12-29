# SRV-02 — Service details

**Phase:** 5 pilot specification
**Status:** Proposal for user review
**Visual direction:** A — Warm and nurturing
**Static visual:** [`SRV-02.html`](../../05-ui/wireframes/phase5-pilot/SRV-02.html)
**Reference:** 390 × 844 CSS px; minimum test width 320 px
**Requirements:** REQ-01, REQ-02, REQ-12 in [`traceability.md`](../../01-discovery/traceability.md)

## Goal

A parent can understand one service’s approved purpose and determine whether online booking is confirmed for them before selecting a psychologist. This screen must not imply that every in-person service is remotely available.

## Entry and navigation

- **Entry:** service card from SRV-01; SRV-01 is outside this Phase 5 pilot.
- **Back:** return to SRV-01 without losing browsing context.
- **Psychologist:** `Lihat psikolog` → PSY-01 only when an approved psychologist profile applies. PSY-01 is outside this pilot.
- **Schedule:** never bypass psychologist selection. After PSY-01, the confirmed route continues to BKG-01.
- **Booking:** do not reserve a date or imply a slot hold on this screen.

## Content order

| Priority | Content | Component | Rule |
|---|---|---|---|
| 1 | Back action and service title | AppHeader | Use an H1 and a descriptive back label. |
| 2 | Short service explanation | ServiceSummary | Use approved Bahasa Indonesia copy; omit from the preview until confirmed. |
| 3 | What the service includes / format | ContentSection | Show approved copy only; omit this content from the preview until confirmed. Never invent session length, deliverables, diagnostic value, or clinical outcome. |
| 4 | Online eligibility | EligibilityNotice | Show confirmed eligible, confirmed unavailable, or awaiting practice confirmation. Never infer eligibility from the fact an in-person service exists. |
| 5 | Psychologist information | AppointmentContext or profile preview | Show verified identity/background only. Do not invent credentials, specialization, reviews, or availability. |
| 6 | Fee and duration | DetailRow | Include only when approved; otherwise use the concise “Detail menunggu konfirmasi praktik” note in the review prototype. |
| 7 | Primary action | PrimaryButton | Enable `Lihat psikolog` only after service eligibility and relevant profile are confirmed. |

## States

- **Content loading:** labeled skeleton or loading message; preserve back navigation.
- **Ready, eligible:** show only approved details and an enabled `Lihat psikolog` action.
- **Eligibility not confirmed:** show `Ketersediaan sesi online belum dikonfirmasi`; disable booking action and explain that the practice must confirm it.
- **Not available online:** state this plainly and do not show a booking CTA.
- **Missing optional details:** omit unapproved price/duration/provider copy; do not substitute invented values.
- **Content error:** show a retry action and preserve the service context.

## Acceptance checks

1. The parent can distinguish service description from confirmed online eligibility.
2. Booking remains unavailable while eligibility or required psychologist information is unresolved.
3. No unverified fee, duration, credential, testimonial, assessment claim, or service availability appears.
4. The route preserves the client-confirmed sequence: service → view psychologist → psychologist-specific schedule → book → payment → child details → link → report.
5. At 320 px, no horizontal overflow; long Bahasa Indonesia labels wrap.
6. Back action, CTA state, and eligibility status are keyboard-accessible and announced meaningfully.

## Test cases

These are planned manual acceptance checks, not executed tests. Implement and run them during Phase 6.

| ID | Scenario | Expected result |
|---|---|---|
| SRV02-TC-01 | Open service with eligibility unconfirmed | Show clear pending-confirmation notice; booking action is unavailable. |
| SRV02-TC-02 | Open confirmed eligible service | Show approved details and profile action; profile precedes schedule selection. |
| SRV02-TC-03 | Inspect all displayed professional and fee details | Every value is approved or explicitly marked unconfirmed; no invented claims appear. |
| SRV02-TC-04 | Navigate at 320 px and by keyboard | No horizontal overflow; back, links, status, and CTA states are accessible. |

## Dependencies and unresolved decisions

Practice must confirm service-specific remote eligibility, age/audience rules, approved service description, provider profile, duration, fee, and deliverables. A minimal pre-payment eligibility notice remains a proposal, not an approved clinical screen. BKG-01 is designed to receive a psychologist selection; it is not a direct destination from this screen.
