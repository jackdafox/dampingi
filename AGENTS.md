# DAMPINGI project rules

Use the DAMPINGI playbook at `C:\Users\serve\Downloads\DAMPINGI.md` for product, privacy, and quality constraints. This file sets the active project workflow; archived planning documents are historical reference only.

## Workflow

- Work only in this repository. Preserve existing work; never push unrelated changes.
- Commit or push only when the user explicitly requests that action. Never force-push or bypass hooks.
- Use the designated DAMPINGI remote and branch. Never guess a remote, replace one, or publish publicly by default. If no remote exists, request the repository URL. Verify remote branch hash equals local `HEAD` after each push.
- Before an explicitly requested commit, inspect status and diff, stage only intended files, run applicable checks, run `git diff --cached --check`, and inspect staged content for secrets/private data. Push only when explicitly requested; then verify remote hash/status.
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
- Treat these as standing implementation preferences, not permission to add unrequested features or dependencies. Check current versions and official documentation before implementation. Follow the existing approved visual direction unless the user changes it.
- Keep the current static HTML/CSS wireframe dependency-free; do not retrofit React or the future component stack into it.

## Manual work control

- Follow the user's feature queue and execute only the task the user explicitly selects or describes. Do not infer a next item from archived plans or roadmaps.
- Do not create workflow stages, add screens, expand scope, or request extra approvals unless the user asks.
- Ask for clarification only when the current request is materially ambiguous or conflicts with product, privacy, or safety constraints. State low-risk assumptions and proceed.
- Keep `PROJECT_STATUS.md` focused on active scope, current behavior, open questions, and verification; do not maintain workflow gates.
- Record durable product decisions and rationale in `archive/07-review/decision-log.md`. Keep historical planning documents unchanged unless the user asks to revise them.

## Safety and quality

- Use public sources or authorized test accounts for research. Keep raw screenshots private; record sources, dates, observations, friction, and implications.
- For code, follow existing conventions and run applicable lint, type, test, and build checks plus rendered visual checks for UI changes.
- Never claim a check or push succeeded without tool evidence. Identify untested paths and limitations.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
