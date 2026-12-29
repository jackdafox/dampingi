# UI patterns — psychologist booking and payment

**Scope:** Patterns that can inform a DAMPINGI payment-only screen. These are derived from public product/help text and store listings, not a visual inspection of authenticated checkout screens.

Mindset’s public pages place psychologist and available-time selection before payment.[31][37] Its app listing names local payment methods, but does not expose the authenticated checkout screen itself.[49]

Halodoc describes provider scheduling, and at least one appointment route collects patient details before payment.[1][43]

Riliv’s public help material describes scheduling and payment support without showing the complete checkout UI.[36][41]

Alodokter documents reservation and confirmation conditions, not a current checkout layout.[8][9]

Child/family services such as Calthera, Kupompong, and Tentang Anak provide adjacent context, but their public pages do not establish a matching psychologist checkout.[17][26][28]

Calm, Headspace, and Flo describe subscriptions rather than one-time appointments.[44][46][48]

DAMPINGI’s user-confirmed sequence places child details after payment, so preserve that order even where competitor flows request information earlier.[1][37]

## Observed patterns

| Pattern | Public evidence | Design implication |
|---|---|---|
| **Psychologist profile → available slot → pay** | Mindset’s public psychologist/online-counseling descriptions and app listing connect provider selection, availability, and payment.[31][37][49] | Keep the selected psychologist and time visible in the payment summary; do not make the parent reconstruct the booking. |
| **Provider-specific schedules** | Halodoc’s scheduled-consultation guidance describes viewing a provider’s available consultation schedule; Riliv describes session scheduling and rescheduling.[41][43] | Show the chosen slot with date, time, and time zone. Do not promise the slot is held unless the practice confirms its reservation rule. |
| **Different data can be requested before charge** | Halodoc’s offline booking guidance includes patient details before payment; Mindset’s online counseling page describes a brief concern step before payment.[1][37] | Competitor order varies. Keep DAMPINGI’s confirmed child-details-after-payment order; decide separately whether a minimal pre-payment eligibility notice is needed. |
| **Local payment methods are presented as a choice** | Mindset’s published app/service information lists bank transfer, e-wallet, QRIS, and card options; Riliv documents payment methods in its help material.[7][32][49] | Use a clear single-select list, but include only methods approved for DAMPINGI. Treat competitor methods as examples, not a product decision. |
| **Booking and payment states continue after checkout** | Alodokter terms describe paid reservations and confirmation conditions.[8][9] Halodoc and Riliv help material describe scheduled-session follow-through.[40][43] | Separate pending, failed, and paid states; after payment, direct the parent to child details as DAMPINGI’s next step. |
| **Child/parent context is not the same as checkout** | Tentang Anak, Calthera, and Kupompong publicly describe parent or child-development services, but reviewed material does not document a matching psychologist checkout screen.[17][26][28] | Use these as context references only. Do not infer consent, guardian, or payment behavior from their marketing pages. |
| **Subscription billing is a different model** | Calm and Headspace describe subscription purchases and billing.[44][46] Flo also publishes a Premium subscription offer.[48] | Do not bring renewal, trial, or membership language into DAMPINGI’s appointment checkout unless the product later adds subscriptions. |

## Payment-only screen pattern to prototype later

1. **Orientation:** Title the step as payment; show where it sits in the appointment journey.
2. **Booking summary:** Psychologist, selected service if applicable, selected date/time, time zone, and duration only when confirmed.
3. **Price summary:** Approved session fee and any approved additional charge; show the total before the payment action.
4. **Payment methods:** One selectable method at a time; method names/logos only after the practice confirms support.
5. **Primary action:** Clear button with the amount or an explicit demo label; no ambiguous “Continue” if it triggers payment.
6. **State feedback:** Pending, failed, and successful states must be distinct. A successful demo payment should lead to child details, not imply that a meeting link is already active.

## Do not copy without a decision

- A payment countdown or slot-hold timer: reservation duration and slot-lock behavior are unknown.
- Refund, cancellation, or rescheduling promises: the practice’s policies are unknown.
- Competitor-specific processor names, bank/e-wallet logos, price points, ratings, or credentials.
- A child-data form before payment: it conflicts with the user-confirmed sequence.
- Subscription renewals or free-trial language: not part of the confirmed appointment model.

## Confidence and limitations

The strongest evidence concerns high-level sequence and stated payment methods. Public marketing/help pages do not prove the current in-app layout, state behavior, accessibility, or exact checkout implementation. Validate these patterns with the practice and parent users before visual design approval.

Alodokter’s terms and confirmation help describe reservation conditions, but do not establish its current checkout layout.[8][9]

Mindset and Riliv publish payment-method examples; DAMPINGI still needs its own approved method list.[7][32][49]

The direct app listings show booking concepts, not verified screen hierarchy or accessibility behavior.[1][43][49]

Keep DAMPINGI’s user-confirmed order—payment, child details, link, report—even where a comparator asks for information earlier.[1][37]

## Sources

[1] https://www.halodoc.com/faq/questions/how-do-i-book-an-offline-appointment-on-halodoc — Halodoc — Book an offline appointment
[7] https://beta.riliv.co/help/individual/payment/payment-methods — Riliv — Payment methods
[8] https://www.alodokter.com/syarat-dan-ketentuan — Alodokter — Terms and conditions
[9] https://www.alodokter.com/reservasi-dokter/sukses — Alodokter — Reservation confirmation
[17] https://www.calthera.id — Calthera — Service booking
[26] https://kupompong.com — Kupompong — Family portal
[28] https://tentanganak.com/tentang-kami — Tentang Anak — About
[31] https://mindsetpsychology.co.id/psikolog-online — Mindset Psychology — Online psychologist booking
[32] https://mindsetpsychology.co.id/faq — Mindset Psychology — FAQ
[36] https://beta.riliv.co/help/individual/payment — Riliv — Payment help
[37] https://mindsetpsychology.co.id/layanan/konseling-online — Mindset Psychology — Online counseling
[40] https://riliv.tawk.help/article/riliv-konseling — Riliv — Counseling help
[41] https://riliv.tawk.help/article/penjadwalan-konseling — Riliv — Session scheduling help
[43] https://www.halodoc.com/faq/questions/bagaimana-cara-menjadwalkan-konsultasi-online — Halodoc — Schedule an online consultation
[44] https://support.calm.com/hc/en-us/articles/115002587948-How-Calm-Subscriptions-Are-Billed-Renewed — Calm — Subscription billing
[46] https://help.headspace.com/hc/en-us/articles/25083963868315-Interested-in-Signing-Up-for-Headspace-Therapy — Headspace — Therapy subscription
[48] https://help.flo.health/hc/en-us/articles/4407228743956-Trying-Flo-Premium — Flo — Premium subscription
[49] https://apps.apple.com/be/app/mindset-psychology/id6831165387 — Mindset Psychology — App Store listing
