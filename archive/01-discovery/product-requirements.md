# Product requirements — Phase 1

**Status:** Discovery draft; not client-approved.
**Product:** DAMPINGI online-service booking prototype.

## Product purpose

Help a parent understand whether an online service may fit their family, book a suitable appointment, complete the requested intake, and understand what happens next. The prototype demonstrates a gradual transition from the practice’s in-person service to online sessions.

## Product objectives

1. Make service suitability, professional information, booking choices, and next steps understandable before a parent commits.
2. Let a parent complete a simulated booking and resume an interrupted payment or intake step without losing selections.
3. Clearly distinguish confirmed, pending, failed, and completed appointment/report states.
4. Keep the experience trustworthy by using explicit placeholders and fictional examples, and by avoiding unsupported clinical or professional claims.
5. Support a mobile-first, Bahasa Indonesia parent journey while keeping technical documentation in English.

These are product objectives, not validated performance targets. Quantitative success thresholds require client input and usability testing.

## User groups and personas

All personas below are provisional assumptions, not research-validated profiles. See `target-audience.md`.

- **Primary — Parent or guardian booking for a child:** needs to understand services, compare appointment options, pay in the demo, provide relevant information, and know what follows.
- **Secondary — Teen client:** may participate in a session or assessment; age-appropriate participation, consent, privacy, and guardian involvement require clarification.
- **Secondary — Adult client or former child client:** may seek services independently; self-booking, account ownership, and report access require clarification.
- **Operational stakeholder — Psychologist/practice:** needs accurate service availability and manageable online scheduling; no dashboard or operational integration is in prototype scope.

## User needs and pain points

### Needs

- Understand what a service includes and whether it is online, before choosing it.
- See professional background without relying on invented credentials.
- Choose a real-feeling but clearly simulated date/time with an explicit time zone.
- Review service, slot, fee placeholder, and next steps together before simulated payment.
- Know why information is requested, who provides it, and what happens if they stop midway.
- Resume an unfinished booking or intake and understand payment/report status.
- Access meeting instructions and any released sample report through the appointment record.
- Find a clear follow-up or referral path when appropriate.

### Pain points inferred from the requested journey; validate with users

- Unclear remote-service eligibility may lead to unsuitable bookings.
- Fees, durations, schedules, time zones, cancellation rules, and payment options are unspecified.
- Payment before intake may create uncertainty about suitability, consent, and recovery after interruption.
- Parents may not know who can consent or receive a child’s information and report.
- Offline and online schedules may conflict unless availability is coordinated.
- Waiting for report release may leave families unsure whether an appointment or result is complete.
- Adults and teens may not fit a parent-only account model.

## Functional requirements

| ID | Requirement | Status |
|---|---|---|
| FR-01 | Explain how the service works and distinguish online services from in-person services. | Required outcome; exact wording and service availability open. |
| FR-02 | Let a user explore services and review suitability, duration, fee placeholder, deliverables, and limitations. | Required concept; values are placeholders until confirmed. |
| FR-03 | Present psychologist background using only approved, verified details or labeled placeholders. | Required. |
| FR-04 | Let a parent view a psychologist, choose one of that psychologist’s available time slots, and review the booking before payment. | Client-confirmed sequence; service-selection placement remains open. |
| FR-05 | Simulate payment success, pending, failure, and retry without processing real payment. | Prototype boundary. |
| FR-06 | After simulated payment, collect fictional child details, consultation goals, and a demo consent step. | Client-requested sequence; fields and consent policy open. |
| FR-07 | Preserve booking selections during back navigation, payment retry, and interrupted intake. | Proposed product behavior; validate. |
| FR-08 | Show appointment confirmation and next steps; allow a returning user to reopen appointment details. | Required journey outcome. |
| FR-09 | Make meeting access a selectable local demo state; never join a live call. | Prototype boundary. |
| FR-10 | Distinguish pending and released report states and show only fictional sample content. | Required journey concept; service/report mapping open. |
| FR-11 | Provide a follow-up or referral path from a released sample report. | Required concept; referral content needs approval. |
| FR-12 | Keep the user informed when appointment, intake, payment, or report state changes. | Proposed; exact notifications and channels open. |
| FR-13 | Support account recovery as a local demo flow if registration/login is included in the approved prototype. | Scope detail to settle during UX planning. |

## Non-functional requirements

These are prototype quality requirements, not claims of production compliance.

- **Responsive:** mobile-first, usable at the playbook’s 390 × 844 reference size and narrower/wider mobile sizes; no horizontal overflow.
- **Accessibility:** readable contrast, labels, keyboard focus, clear errors, reduced-motion support, and status cues not conveyed by color alone.
- **Privacy by design:** fictional data only; collect/display only fields approved for the demo; no secrets, patient data, or raw correspondence in Git.
- **Safety and trust:** no fabricated credentials, testimonials, clinical findings, diagnostic claims, live meeting links, or actual payment processing.
- **Consistency:** service, date, time zone, placeholder fee, and demo identity stay consistent across booking, payment, appointment, and report states.
- **Recoverability:** back navigation and demo retry preserve appropriate state; provide an obvious demo reset before handoff.
- **Language:** parent-facing interface in Bahasa Indonesia; technical documentation in English. Translation and terminology require review.
- **Performance/reliability:** local prototype should start and complete demo flows predictably; production service-level targets are out of scope.

## MVP boundary

The MVP is a local booking-path prototype: onboarding/explanation, service discovery, approved psychologist profile content or placeholders, date/time selection, summary, simulated payment, post-payment intake and consent demo, appointment confirmation/details, simulated meeting access, pending/released sample report, and follow-up/referral or rebooking path.

No frontend implementation begins during Phase 1. Confirm service, consent, scheduling, and report policies before finalizing affected flows.

## Acceptance checks for discovery handoff

- Requirements distinguish client requests from proposals and assumptions.
- Every in-scope requirement maps to an acceptance check and a provisional screen area in `traceability.md`.
- All named service, payment, consent, scheduling, and report unknowns appear in `open-questions.md`.
- MVP and future roadmap are separated; no production or clinical capability is implied.
- Phase 1 contains documents only, not frontend code.
