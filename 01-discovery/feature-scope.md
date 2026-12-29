# Feature scope

## MVP: local booking-path prototype

The user confirmed the shared sequence: psychologist profile → that psychologist’s available slots → book slot → payment → child details → link → report. The immediate UI focus is payment only. Treat this as the next UI artifact, not as a confirmed reduction of the broader product journey, until question 24 in `open-questions.md` is answered.

### In scope

- Parent-facing onboarding/explanation of how online services work.
- Service catalog and details, subject to confirmation of remote eligibility; use visibly labeled placeholders for unknown facts.
- Psychologist introduction using verified, approved details or placeholders.
- Select service, date, and time; show time zone; review a booking summary.
- Simulated payment methods and selectable success, pending, failure, and retry states. No real processor or financial data.
- Post-payment fictional child details, consultation goals, and a demo consent step.
- Appointment confirmation, appointment list/details, and resumable incomplete intake.
- Simulated meeting access and report delivery states; no live link or real clinical content.
- Pending/released fictional sample report, with an approved follow-up/referral or rebooking path.
- Demo reset and state preservation across back navigation/retries.

### Conditional or unresolved within MVP

- Login, registration, and account recovery: requested initial journey mentions registration; exact demo depth is not yet approved.
- Service eligibility gate before payment: proposed for restricted services; practice must define rules and approve placement.
- Parent versus guardian, teen, and adult account/consent/report-access handling: requirements must be resolved before affected flows are finalized.
- Fees, durations, schedules, time zones, cancellation/refund behavior, payment methods, and report release timing: use labeled placeholders until approved.

## Explicitly out of scope

- Real patient or family information.
- Production authentication, backend, scheduling, payment, chat, notifications, video, or report integrations.
- Real payment processing, live meeting links, clinical scoring, diagnostic recommendations, or assessment instruments.
- Psychologist dashboard and operational tools.
- Memberships, multiple child profiles, milestones/development reports, communities/chat rooms, content library, or multiple psychologists unless separately approved.
- Competitor research, sitemap, user flows, screen inventory/wireframes, visual directions, component system, and frontend implementation in Phase 1. These belong to later gated phases.

## Future roadmap candidates — not commitments

1. Research and define online service eligibility and scheduling operations.
2. Adult/teen account and consent model; guardian roles and report access.
3. Memberships and multiple child profiles.
4. Milestone/development reports and psychoeducation content.
5. Community/chat features, only after separate privacy and moderation review.
6. Additional psychologists, subject to founder approval.

Roadmap order and feasibility are unapproved. The Phase 1 prototype demonstrates booking only and must not imply these capabilities already exist.
