# DAMPINGI product roadmap

**Planning draft · 31 December 2026 · No launch date set**

The first milestone is for a parent to find a relevant service, explain what it offers, and understand what happens next. Start with **Konsultasi Orang Tua** as the example to test with the psychologist.

**How to use this roadmap.** Each numbered item is a separate proposal. Implement only the item the user explicitly requests, then stop for review. Later milestones require separate scope approval. This plan does not change the project rules or authorize a commit, push, or deployment.

## Current position

The four-screen pilot already connects Beranda (HOME-02) to Layanan (SRV-02). Parents can search two fictional entries, explore sample dates in Jadwal (BKG-01), and edit a shared fictional parent in Profil (PRF-01) during local development. A selected date reserves nothing. The immediate gap is that a parent cannot yet compare the services.

## Milestone 1 · Help parents choose a service

Keep the four existing screens, warm visual direction, Oswald and Nunito typography, and labeled navigation. Use fictional data throughout.

| Order | Proposed task | A parent should be able to… |
| --- | --- | --- |
| 1.1 · Next | Add expandable examples to the searchable Layanan list. | Compare services by intended audience and purpose without leaving the list. |
| 1.2 | Explain how the demo works on Beranda, with a clear route to Layanan. | Understand where to start and which steps are simulated. |
| 1.3 | Add a clearly labeled fictional psychologist introduction within Layanan. Keep Profil for the parent. | Distinguish the provider from the parent account and see which provider details await confirmation. |
| 1.4 | After approval to make entries selectable, carry the chosen example into Jadwal as temporary display text. | See which example they chose, change it, or open Jadwal directly without a preselected service. |

### Task 1.1 · Ready to request

Replace the two generic placeholders with four clearly labeled examples for review. Use short Indonesian descriptions. Keep the unconfirmed-provider notice visible and omit prices, durations, online eligibility, and age cutoffs until confirmed.

| Example | Draft copy for Layanan |
| --- | --- |
| Konsultasi Orang Tua | Orang tua bisa berdiskusi dengan psikolog tentang tantangan sehari-hari dalam mendampingi anak. |
| Konseling Anak dan Remaja | Anak atau remaja bisa berbicara dengan psikolog tentang perasaan dan pengalaman mereka. |
| Skrining Tumbuh Kembang | Orang tua bisa membahas perkembangan anak dan hal yang mungkin perlu ditinjau lebih lanjut. |
| Tes IQ | Orang tua bisa mengenal tujuan pemeriksaan kemampuan berpikir dan apa yang perlu dipersiapkan. |

**Acceptance checks**

- [ ] Each entry expands and collapses in place by touch or keyboard. Search still handles matching, empty, and cleared queries.
- [ ] Opening details preserves the search query. No entry starts a booking, assessment, payment, or data collection.
- [ ] At 320, 390, and 1024 CSS px, expanded text stays readable above navigation with no horizontal overflow. Check focus and accessibility.
- [ ] Existing tests, type checking, build, and diff checks pass. Jadwal retains its disabled time action and Profil retains its development-only behavior.

**Suggested walkthrough.** Give a parent the fictional scenario “Saya ingin berdiskusi tentang cara mendampingi anak di rumah. Mulai dari mana?” Ask them to find an option, explain who attends, and say whether anything has been booked. If they confuse parent consultation with child counseling, revise the wording before adding booking controls.

## Milestone 2 · Simulate one complete booking

**Requires expanded scope.** Start with one service the psychologist approves for the demo. Keep all interactions fictional and local.

| Order | Proposed task | Completion check |
| --- | --- | --- |
| 2.1 | Show sample times for the chosen service and date, including a fully booked day. | Changing dates clears the old time. No slot is held. |
| 2.2 | Add a review step with service, provider, date, time, time zone, and an editable selection. | A parent can correct a choice before continuing. |
| 2.3 | Simulate payment success, failure, and retry, followed by a fictional confirmation. | Retry creates no duplicate confirmation. No money moves or live link appears. |
| 2.4 | Walk through the full flow with the psychologist and parents using fictional scenarios. | Participants can explain the appointment status and next step without prompting. |

## Decisions to settle with the psychologist

| When | Decision |
| --- | --- |
| Before presenting a real service | Choose the first service, who attends, eligible age groups, remote suitability, and approved provider identity, credentials, and portrait. |
| Before finalizing booking rules | Confirm session length, price, fees, time zone, payment methods, and who controls the calendar when offline appointments change. |
| Before taking payments | Decide when a slot is held or released, how failed payments are retried, and how cancellations, rescheduling, and refunds work. |
| Before collecting client information | Decide who registers, who consents, what information is needed and when, and what guardians, teens, and adults can access. |
| Before releasing results | Define which services include a summary or report, who approves it, who can view it, when it becomes available, and how follow-ups or referrals work. |

## Milestone 3 · Prepare a limited live pilot

**Separate production project.** Start only after the relevant decisions and a privacy, security, and clinical workflow review. The shared development profile must stay isolated from live accounts.

1. **Accounts and intake.** Introduce individual accounts, consent, and the minimum approved intake fields. Verify that one family cannot access another family’s records.
2. **Practice scheduling.** Connect the psychologist’s offline and online availability. Test two people choosing the same time and an offline appointment appearing during checkout.
3. **Payment and session access.** Test payment reconciliation, retries, cancellations, and private meeting access in a sandbox before a limited rollout.
4. **After the session.** Let the psychologist review and release an approved summary to the intended recipient. Add follow-up scheduling and referral instructions where appropriate.

**Pilot review.** Walk through one complete case with fictional data first. Agree who handles scheduling conflicts, failed payments, and access problems before inviting any real clients. Review the limited pilot before adding another service.

## Later possibilities

Revisit child profiles, developmental milestones, psychoeducation, memberships, and moderated communities after the core consultation journey works. Treat remote IQ testing and clinical assessments as separate decisions. An example in Layanan does not establish that a service can be delivered online.
