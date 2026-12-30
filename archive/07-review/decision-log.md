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
| D-011 | Superseded | Use Fredoka 600 for headings and Nunito 500–700 for UI text in the Phase 5 pilot. | D-013 replaces the heading font. |
| D-012 | Review approved | Trim redundant UI copy and use Lucide icon geometry in the Phase 5 static HTML previews. | Keep static previews dependency-free; use inline SVG rather than adding a React runtime, and bundle the upstream icon license. Psychologist name and portrait remain placeholders until approved details/assets are supplied. |
| D-013 | Review approved | Use Oswald 600 for headings; keep Nunito 500–700 for UI text in the Phase 5 pilot. | Pilot uses locally bundled WOFF2 assets; the user approved the Phase 5 pilot on 2026-12-29. |
| D-014 | Review approved | Phase 5 approved; proceed directly to a root-level interactive prototype containing HOME-02, SRV-02, and BKG-01 only. | User authorized Phase 6 prototype work on 2026-12-29 and requested no additional screens. |
| D-015 | User-requested | Move project documents and prior prototype artifacts under `archive/`; keep `AGENTS.md` and `PROJECT_STATUS.md` at repository root. | Preserve prior phase work while making the three-screen prototype the active root project. |
| D-016 | Phase 7 review fix | Keep BKG-01’s `Pilih waktu` action disabled for fictional sample dates. | No real schedule is connected and BKG-02 is outside the pilot; enabling the action implied a time-selection step that does not exist. Keep the selected sample date visibly labeled. |
| D-017 | User-approved | Phase 7 visual/interaction review is accepted; prepare handoff for the three-screen pilot only. | User authorized moving to the next step on 2026-12-29. No Phase 8 or additional screen scope is defined by the project plan. |
| D-018 | User-requested | Replace active phase-based workflow with a user-directed feature queue. | Follow only the user's explicit next task. Keep old phase documents as historical reference; do not infer future work from them. |
| D-019 | User-requested | Add Drizzle ORM/Postgres schema groundwork and fictional local parent, psychologist, and booking-date data. | Keep credentials private. Do not apply migrations or seed data without explicit request. D-021 later authorizes only dev-only shared profile persistence. |
| D-020 | Superseded | Add PRF-01 with fictional parent name/email editing in local React session state only. | Replaced by D-021 after the user requested Supabase persistence; child-profile management stays out of scope. |
| D-021 | User-requested | Persist the shared fictional PRF-01 profile to Supabase through a local-development-only server route. | Accept only `@example.test` emails; keep database credentials server-side; do not enable the route in production or add authentication, patient data, or child-profile management. |
| D-022 | User-approved | On 2026-12-30, reshape the existing Layanan screen to follow the supplied catalog-style visual reference, including rounded mobile navigation with solid icons, visible labels, and an animated selected state. | Use clearly fictional placeholder service cards and local search only; do not imply real service availability, psychologist details, eligibility, or booking. This changes the existing screen's visual role without adding a screen or product workflow. |

No service availability, clinical policy, fee, credential, or consent decision is approved by this log. Add rationale and date when a product decision is confirmed.
