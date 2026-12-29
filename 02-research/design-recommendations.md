# Payment-only UI — design recommendations

**Status:** Research recommendation; not a final visual design or approved screen specification. No frontend code was created.

Mindset’s public booking pages keep psychologist and slot selection in the path before payment; Halodoc’s public flows vary and may collect patient information earlier.[31][37][43] DAMPINGI should follow the user-confirmed order rather than treat any competitor’s sequence as policy.

Mindset publishes local method examples, but DAMPINGI’s supported methods and fees are still undecided.[32][49]

Alodokter documents reservation and confirmation conditions.[8][9] Subscription services describe recurring billing that does not match a one-time appointment.[44]

## Goal

Help a parent verify the selected psychologist appointment, choose an approved payment method, and understand that child details come next. The rest of the booking flow remains part of the confirmed product journey; whether the whole MVP should be reduced to one screen is still open in `01-discovery/open-questions.md`.

## Proposed information hierarchy

1. **Step heading:** “Pembayaran” with a short progress cue showing the next step is child details.
2. **Appointment summary:** psychologist name/photo or clearly labeled placeholder; service only if confirmed; date, time, time zone, and duration only if confirmed.
3. **Amount due:** session fee and any approved fee lines, then one prominent total. Do not invent prices or add hidden charges.
4. **Payment method:** a simple single-select list of only practice-supported options. Competitor examples include transfer, e-wallet, QRIS, and card; none are approved for DAMPINGI yet.[32][49]
5. **Primary action:** state the action and amount clearly. In the prototype, label it as a simulation and never process real payment.
6. **Policy/help:** show cancellation, refund, and payment-support details only after the practice supplies approved wording.

## Required demo states

| State | Screen behavior |
|---|---|
| Ready | Selected psychologist, slot, price placeholder, and payment choices are visible. Payment action remains disabled until a method is selected. |
| Processing | Prevent duplicate taps and show that the demo is processing; do not imply payment succeeded yet. |
| Pending | State that confirmation is not complete and show an explicit next action. Exact real-world timing is not defined. |
| Failed | Explain failure in plain Bahasa Indonesia; offer retry or another method while preserving psychologist and slot. Whether the slot remains available must be confirmed first. |
| Successful | Confirm simulated payment and route to child details. Do not expose a live meeting link at this step. |

## Research-backed decisions

- Keep psychologist and selected-slot context visible through payment; Mindset and Halodoc publish profile-to-schedule booking paths.[31][37][43]
- Riliv’s public scheduling material also supports keeping a selected session’s context available when the user returns to manage it.[41]
- Put the total before the primary action and avoid assuming a payment provider or method list; competitor methods are examples only.[32][49]
- Preserve the user-confirmed order: payment → child details → link → report. Some competitors collect patient/concern details earlier, so DAMPINGI should make its own order explicit rather than copy them.[1][37]
- Keep subscription-renewal language out of the appointment screen; Calm and Headspace describe subscription billing.[44][46]
- Flo also describes a Premium subscription, a different purchase model from a one-time appointment.[48]

## Decisions needed before wireframes

1. Which payment methods and payment provider may appear?
2. What price, fees, duration, currency, and any tax wording are approved?
3. Is a selected slot held while payment is pending? If yes, for how long and what happens on failure?
4. What are approved cancellation, rescheduling, and refund rules?
5. What should a user see if payment succeeds but child details are not completed?
6. Is payment-only the next screen to design, or the entire MVP scope?
7. Which brief-named “Tumbuh Kembang” product should be used as a competitor reference, if any?

## Handoff

Use this recommendation to shape the payment screen only after the open decisions are answered. Keep the full journey context in supporting navigation, but do not design psychologist discovery, calendar, intake, meeting, or report screens in this payment-only UI deliverable.

Direct booking sources place psychologist/slot selection before payment, though the detail forms vary.[31][37][43]

Competitor payment-method lists are examples, not DAMPINGI commitments; the practice must choose supported methods.[32][49]

Halodoc sometimes collects patient information before payment; DAMPINGI keeps child details after payment per the user’s instruction.[1][43]

Calm, Headspace, and Flo describe subscription billing, so omit recurring billing language from a one-time appointment checkout.[44][46][48]

## Sources

[1] https://www.halodoc.com/faq/questions/how-do-i-book-an-offline-appointment-on-halodoc — Halodoc — Book an offline appointment
[8] https://www.alodokter.com/syarat-dan-ketentuan — Alodokter — Terms and conditions
[9] https://www.alodokter.com/reservasi-dokter/sukses — Alodokter — Reservation confirmation
[31] https://mindsetpsychology.co.id/psikolog-online — Mindset Psychology — Online psychologist booking
[32] https://mindsetpsychology.co.id/faq — Mindset Psychology — FAQ
[37] https://mindsetpsychology.co.id/layanan/konseling-online — Mindset Psychology — Online counseling
[41] https://riliv.tawk.help/article/penjadwalan-konseling — Riliv — Session scheduling help
[43] https://www.halodoc.com/faq/questions/bagaimana-cara-menjadwalkan-konsultasi-online — Halodoc — Schedule an online consultation
[44] https://support.calm.com/hc/en-us/articles/115002587948-How-Calm-Subscriptions-Are-Billed-Renewed — Calm — Subscription billing
[46] https://help.headspace.com/hc/en-us/articles/25083963868315-Interested-in-Signing-Up-for-Headspace-Therapy — Headspace — Therapy subscription
[48] https://help.flo.health/hc/en-us/articles/4407228743956-Trying-Flo-Premium — Flo — Premium subscription
[49] https://apps.apple.com/be/app/mindset-psychology/id6831165387 — Mindset Psychology — App Store listing
