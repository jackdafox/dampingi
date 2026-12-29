# DAMPINGI project rules

Follow the complete DAMPINGI playbook supplied at `C:\Users\serve\Downloads\DAMPINGI.md`. This file records its standing project rules; update it when the playbook receives approved changes.

## Workflow

- Work only in this repository. Preserve existing work; never push unrelated changes.
- Commit and push each major, verified change as soon as it passes checks. Phase review is separate from Git checkpoints. Never force-push or bypass hooks.
- Use the designated DAMPINGI remote and branch. Never guess a remote, replace one, or publish publicly by default. If no remote exists, request the repository URL. Verify remote branch hash equals local `HEAD` after each push.
- Before each checkpoint, inspect status and diff, stage only intended files, run applicable checks, `git diff --cached --check`, inspect staged content for secrets/private data, commit, push, and verify remote hash/status.
- If push fails, retain the local commit and report the exact blocker. Pause further major changes when input is needed.
- Do not commit secrets, local environment files, dependencies, build output, raw client correspondence, or private reference captures.

## Product and privacy boundaries

- Build a high-fidelity, mobile-first parent experience with Bahasa Indonesia UI and English technical documentation.
- Use fictional families and clearly labeled placeholders for prices, schedules, professional details, and sample reports. Never invent credentials, testimonials, or clinical findings.
- Simulate authentication, payment, meeting access, and report delivery locally. Do not use patient data, real payment processing, clinical scoring, assessment instruments, or live meeting links.
- Prototype booking only. Keep dashboards, production backend, integrations, memberships, child-profile management, community features, and other roadmap items out of MVP unless approved.
- Preserve payment-before-intake in the initial concept. Propose a minimal eligibility check before payment for restricted services and record it for review.
- Distinguish client requirements, design proposals, assumptions, open questions, and approved decisions in project documents. Keep original correspondence private.

## Future UI implementation preferences

- For future interactive UI, use React with Tailwind CSS. Centralize design tokens in CSS variables and define light and dark theme values.
- Use Radix UI for accessible interactive primitives, the current Framer Motion/Motion for React package for purposeful transitions, and a consistent SVG icon set. Verify the current package name and import path with official docs before each implementation.
- Default visual treatment: neutral palette, minimal borders and shadows, consistent spacing and typography, generous whitespace, subtle hover/transitions, and progressive disclosure for secondary actions.
- Treat these as standing implementation preferences, not permission to skip phase gates or add dependencies before the frontend phase. Check current versions and official documentation before implementation. Follow the visual direction approved in Phase 4; these principles constrain execution but do not replace direction selection.
- Keep the current static HTML/CSS wireframe dependency-free; do not retrofit React or the future component stack into it.

## Phase gates

- Phase 1: product discovery documents only; no frontend code. Include PRD, objectives, personas, needs, pain points, functional/non-functional requirements, MVP and future scope, assumptions, open questions, and traceability.
- Phase 2: competitor research. Phase 3: IA and wireframes. Phase 4: three visual directions. Phase 5: design system and screen specs. Phase 6: interactive frontend. Phase 7: visual/interaction review.
- At each phase boundary, report deliverables, open decisions, checks, and verified Git checkpoints. Request review and wait for approval before advancing. Do not expand scope silently.
- Keep `PROJECT_STATUS.md` current and record rationale in `07-review/decision-log.md`.

## Safety and quality

- Use public sources or authorized test accounts for research. Keep raw screenshots private; record sources, dates, observations, friction, and implications.
- For code, follow existing conventions and run applicable lint, type, test, and build checks plus rendered visual checks for UI changes.
- Never claim a check or push succeeded without tool evidence. Identify untested paths and limitations.
