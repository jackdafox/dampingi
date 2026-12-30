# DAMPINGI project status

**Workflow:** User-directed feature queue. Execute only the next task the user explicitly requests.
**Active scope:** Three-screen local prototype: HOME-02, SRV-02, and BKG-01. Archived plans and reviews are historical references, not an execution queue.
**Delivered:** BKG-01 keeps fictional dates from enabling the out-of-scope time-selection action. `README.md` documents install, run, reset, checks, and phone walkthrough. See `archive/07-review/visual-audit.md` for review evidence.
**Approved decisions:** Direction A — Warm and nurturing; Oswald 600 headings; Nunito 500–700 UI; four labeled bottom-navigation items; fictional demo data only; archive project documents while keeping `AGENTS.md` and `PROJECT_STATUS.md` at repository root.
**Prototype behavior:** HOME-02 opens SRV-02. The Layanan tab opens SRV-02. The Jadwal tab opens BKG-01 for review. BKG-01 uses visibly fictional sample dates; selecting one creates no booking or slot hold. Eligibility and psychologist details remain unconfirmed, so the profile action stays disabled.
**Pending decisions:** Remote eligibility by service/age; guardian/teen/adult consent and access; prices, fees, durations, time zone, methods; offline/online slot synchronization; slot hold and payment retry; cancellation/refund; report access/timing; exact “Tumbuh Kembang” reference; approved psychologist identity and portrait.
**Active artifacts:** `src/`, `tests/`, root `README.md`, `run.bat`, `package.json`, `index.html`, and this status file. Review notes and historical discovery, research, design-system, wireframe, and prior prototype files are under `archive/`.
**Verification:** `npm test` passed 2 tests; `npm run build` passed. Browser review exercised HOME-02, SRV-02, and BKG-01 at 320, 333, 360, 361, 390, and 768 px. No horizontal overflow; bottom navigation remained visible. Verified keyboard date selection, disabled time action for sample dates, month-change reset, back navigation, and zero captured console errors. No automated axe scan ran.
**Next action:** Await the user's next feature-queue instruction.
**Scope guard:** Local prototype only. No production backend, patient data, real payment, live meeting links, assessment, clinical scoring, or screens beyond the three-screen pilot.
