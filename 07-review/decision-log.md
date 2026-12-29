# Decision log

## Decisions and proposals

| ID | Status | Decision or proposal | Rationale / impact |
|---|---|---|---|
| D-001 | Resolved | Designated remote is `https://github.com/jackdafox/dampingi`; use `origin/main`. | Supplied by user. Existing remote `main` contained one initial README commit; local setup was rebased onto it and pushed without force. |
| D-002 | Pending review | Add a minimal eligibility check before payment for restricted services. | Could reduce unsuitable bookings while preserving the requested payment-before-intake sequence. Practice must define rules and approve affected flow. |
| D-003 | Client-confirmed | Keep payment before child details and goals. | User confirmed this sequence; any early suitability or consent notice remains open. |
| D-004 | Scope constraint | Phase 1 is documentation-only; prototype uses fictional data and local simulations. | Prevents implying live clinical, payment, meeting, or production capability. |
| D-005 | Client-confirmed | Shared service flow: view psychologist → see that psychologist’s available slots → book → pay → enter child details → receive link → receive report. | Apply same sequence across services; remote eligibility by service/age and slot synchronization remain open. |
| D-006 | Resolved | The next design deliverable is one payment-only screen; the full booking journey remains the product direction. | User clarified the payment focus is not a reduction of the end-to-end product scope. |
| D-007 | Pending | Confirm which exact “Tumbuh Kembang” product the brief references. | The name is ambiguous in public results; do not treat similarly named apps/clinics as the same competitor. |
| D-008 | User-authorized exception | Build one static React/Tailwind payment-screen preview before Phases 4–5 review; no real payment or broader screen scope. | User explicitly approved this single-screen frontend exception to visualize the payment wireframe. Remaining phase gates still apply. |
| D-009 | Review approved | User approved the Phase 3 payment-screen prototype on 2026-12-29; proceed with Phase 4 visual directions only. | Approval cleared the Phase 3 review gate for Phase 4. Phase 5 remained gated until a visual direction was selected. |
| D-010 | Review approved | User selected Phase 4 direction A (Warm and nurturing) on 2026-12-29. | Opens Phase 5 design-system proposals and the HOME-02, SRV-02, BKG-01 pilot specifications only. Review these together before expanding other screens. |

No service availability, clinical policy, fee, credential, or consent decision is approved by this log. Add rationale and date when a product decision is confirmed.
