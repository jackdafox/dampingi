# DAMPINGI project status

**Current phase:** Phase 6 — interactive prototype in progress. User approved Phase 5 and authorized the prototype on 2026-12-29.
**Delivered:** Phases 1–5 review artifacts are preserved under `archive/`. The root app contains the Phase 6 prototype shell and the three approved pilot screens: HOME-02, SRV-02, and BKG-01.
**Approved decisions:** Direction A — Warm and nurturing; Oswald 600 headings; Nunito 500–700 UI; four labeled bottom-navigation items; fictional demo data only; archive project documents while keeping `AGENTS.md` and `PROJECT_STATUS.md` at repository root.
**Prototype behavior:** HOME-02 opens SRV-02. The Layanan tab opens SRV-02. The Jadwal tab opens BKG-01 for review. BKG-01 uses visibly fictional sample dates; selecting one creates no booking or slot hold. Eligibility and psychologist details remain unconfirmed, so the profile action stays disabled.
**Pending decisions:** Remote eligibility by service/age; guardian/teen/adult consent and access; prices, fees, durations, time zone, methods; offline/online slot synchronization; slot hold and payment retry; cancellation/refund; report access/timing; exact “Tumbuh Kembang” reference; approved psychologist identity and portrait.
**Active artifacts:** `src/`, `tests/`, root `package.json`, `index.html`, and this status file. Archived discovery, research, design-system, wireframe, and prior prototype files remain under `archive/`.
**Verification:** `npm test` passed 2 tests; `npm run build` passed. Browser checks covered HOME-02, SRV-02, BKG-01, sample-date selection, keyboard Enter, month changes, and 320/390/768 px widths with no horizontal overflow and visible bottom navigation. No automated axe scan ran.
**Next action:** Continue iterating on the root prototype. Keep scope limited to HOME-02, SRV-02, and BKG-01 until the user requests more screens.
**Scope guard:** Local prototype only. No production backend, patient data, real payment, live meeting links, assessment, clinical scoring, or screens beyond the three-screen pilot.
