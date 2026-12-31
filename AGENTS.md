# DAMPINGI project rules


Use `C:\Users\serve\Downloads\DAMPINGI.md` as the active playbook for product,
privacy, and quality constraints. Archived planning documents are historical
reference only.

Use `DAMPINGI_ROADMAP.md` as a planning reference only. Implement roadmap items
only when the user explicitly selects them; the roadmap does not override these
rules or authorize broader scope.

## Scope and workflow

- Work only in this repository and preserve existing work.
- Follow the user's feature queue. Implement only the task explicitly selected
  or described; do not infer work from archived plans or roadmaps.
- Do not create workflow stages, add screens, expand scope, or request extra
  approvals unless the user asks.
- Ask for clarification only when a request is materially ambiguous or
  conflicts with product, privacy, or safety constraints. State low-risk
  assumptions and proceed.
- Read only files relevant to the task. Exclude `archive/` from searches unless
  historical context is needed. Consult `PROJECT_STATUS.md` when useful.
- Reuse existing components and conventions. Stop when the requested task is
  complete.

## Product and privacy

- Build a high-fidelity, mobile-first parent experience with Bahasa Indonesia UI
  and English technical documentation.
- Use fictional families and clearly labeled placeholders for prices, schedules,
  professional details, and sample reports. Never invent credentials,
  testimonials, or clinical findings.
- Simulate authentication, payment, meeting access, and report delivery locally.
  Do not use patient data, real payment processing, clinical scoring, assessment
  instruments, or live meeting links.
- The MVP supports prototype booking only. Keep dashboards, production backend,
  integrations, memberships, child-profile management, community features, and
  other roadmap items out of scope unless approved.
- Preserve payment-before-intake in the initial concept. Propose a minimal
  eligibility check before payment for restricted services and record it for
  review.
- Distinguish client requirements, design proposals, assumptions, open questions,
  and approved decisions in project documents.
- Keep original client correspondence and raw reference captures private. Do not
  commit them, secrets, local environment files, dependencies, or build output.

## Git

- Commit or push only when the user explicitly requests that action. Never
  force-push, bypass hooks, or include unrelated changes.
- Use the designated DAMPINGI remote and branch. Never guess or replace a remote
  or publish publicly by default. If no remote exists, request the repository URL.
- Before an explicitly requested commit:
  1. Inspect status and diff, then stage only intended files.
  2. Run applicable checks and `git diff --cached --check`.
  3. Inspect staged content for secrets and private data.
- After an explicitly requested push, verify that the remote branch hash equals
  local `HEAD` and check status.
- If a push fails, retain the local commit and report the exact blocker. Pause
  further major changes when input is needed.

## UI implementation

- For future interactive UI, use React with Tailwind CSS. Centralize design
  tokens in CSS variables and define light and dark theme values.
- Use Radix UI for accessible interactive primitives, Motion for React for
  purposeful transitions, and a consistent SVG icon set. Before implementation,
  verify current package versions, the Motion package name and import path, and
  relevant official documentation.
- Default visual treatment: neutral palette, minimal borders and shadows,
  consistent spacing and typography, generous whitespace, subtle hover effects
  and transitions, and progressive disclosure for secondary actions.
- These are standing preferences, not permission to add unrequested features or
  dependencies. Follow the approved visual direction unless the user changes it.
- Keep the existing static HTML/CSS wireframe dependency-free; do not retrofit
  React or the future component stack into it.

## Documentation, research, and verification

- Keep `PROJECT_STATUS.md` focused on active scope, current behavior, open
  questions, and verification; do not maintain workflow gates.
- Record durable product decisions and their rationale in
  `archive/07-review/decision-log.md`. Otherwise, leave historical planning
  documents unchanged unless asked. Avoid unnecessary documentation updates.
- For research, use public sources or authorized test accounts. Record sources,
  dates, observations, friction, and implications; keep raw screenshots private.
- Run verification proportional to the change. For code, run applicable lint,
  type, test, and build checks; for UI changes, also perform rendered visual
  checks.
- Never claim a check or push succeeded without tool evidence. Report untested
  paths and limitations.

## Repository navigation

- `app/` — Next.js routes and API endpoints.
- `src/` — UI, application logic, and styles.
- `db/` — Database schema and connection.
- `drizzle/` — Database migrations.
- `tests/` — Automated tests.
- `archive/` — Historical documentation and prototypes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->