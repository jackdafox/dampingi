# Competitor analysis — booking and payment UX

**Research date:** 2026-12-29
**Focus:** Psychologist-specific availability, appointment booking, and a payment-only screen.
**Evidence:** Public product pages, app-store listings, and official help/terms pages. No login, purchase, or app screen capture was performed. Treat observed flows as published descriptions, not a pixel-level audit.

## Summary

- **Closest flow match: Mindset Psychology.** Its public flow centers on viewing psychologists and available times, then paying; its published payment options include local methods such as bank transfer, e-wallets, QRIS, and cards. That supports DAMPINGI’s psychologist → slot → payment path, but its site requests a brief concern before payment, unlike DAMPINGI’s confirmed child-details-after-payment sequence.[37][32][49]
- **Halodoc demonstrates a different order.** Its published appointment instructions include patient information before payment in at least one booking path. This is a useful counterexample, not a reason to change DAMPINGI’s confirmed sequence.[1][43]
- **Riliv offers a useful counseling/scheduling comparison.** Its public pages describe counselor selection and session scheduling, but not a complete current checkout screen.[5][6][41]
- **Alodokter offers a local doctor-reservation comparison.** Its public terms and confirmation guidance describe reservation/payment conditions, not a complete current checkout layout.[8][9]
- **Child/family products are adjacent, not direct payment-screen comparators.** Tentang Anak, Calthera, and Kupompong describe parent/child services or professional access, but the reviewed public material does not establish a matching checkout pattern.[17][26][28]
- **“Tumbuh Kembang” is not a unique product name in the reviewed results.** Publicly surfaced Tumbuh products do not establish which reference the brief intended.[18][42]
- **Headspace, Calm, and Flo primarily describe subscriptions, not a one-time appointment payment.** Their billing guidance is not directly transferable to psychologist-slot checkout.[44][46][48]
- **Calm and Headspace publish payment-method or renewal details for those subscription products.** Use those only as general payment clarity references, not as DAMPINGI appointment rules.[45][47]

## Comparison matrix

| Product | Relevance | Observed flow/pattern | Strength | Friction / evidence gap | DAMPINGI implication |
|---|---|---|---|---|---|
| **Mindset Psychology** | Direct mental-health booking/payment comparator. | Psychologist/profile and available-time selection lead into booking/payment; public materials list local methods.[37][49] | Closest published match to psychologist → slot → payment. | Public checkout screens were not accessible; one page describes a concern note before payment.[32] | Keep psychologist and slot in payment summary; use only practice-approved methods. |
| **Halodoc** | Indonesian healthcare booking and payment comparator. | Scheduled-consultation and offline-booking help describe appointment steps; one route collects patient details before payment.[1][43] | Clear appointment scheduling and post-booking context. | The sequence varies by service channel; avoid generalizing. | Preserve DAMPINGI’s confirmed payment-before-child-details order. |
| **Riliv** | Indonesian counseling discovery/scheduling comparator. | Public pages describe counselor choice, session scheduling, and payment support.[5][6][41] | Service-specific counselor and session path. | No complete current checkout screen was reviewed. | Keep chosen psychologist and slot together; retain context on return. |
| **Alodokter** | Indonesian doctor discovery/reservation comparator. | Terms and reservation guidance describe payment and confirmation conditions.[8][9] | Public transaction/confirmation expectations are documented. | Current checkout layout and complete method list were not verified. | State clearly whether payment and appointment are pending or confirmed. |
| **Calthera** | Child/adolescent psychology service comparator. | Public service information describes psychology services and app/WhatsApp booking routes.[17] | Child/teen service context is closer to DAMPINGI than general wellness subscriptions. | No public payment screen or exact method list was verified. | Keep route and next step obvious; confirm real service policy before showing availability. |
| **Kupompong** | Family/child-development service comparator. | Public material describes a parent-facing portal, appointments, and child-related reports.[26] | Connects family appointments and follow-up information. | Public checkout sequence and payment UI were not verified. | Keep appointment and report access linked in the larger journey. |
| **Tentang Anak** | Parent and child-development experience reference. | Public material emphasizes child-development information and expert access.[10][28] | Relevant parent-facing context and trust cues. | No psychologist-slot checkout was documented. | Use for parent context, not for copying a payment sequence. |
| **Tumbuh / “Tumbuh Kembang”** | Name in the original brief is ambiguous. | Public results include distinct Tumbuh and Tumbuh Plus products; no unique match was established.[18][42] | Child-development context may be relevant once the intended product is identified. | Exact product and comparable checkout remain unknown. | Ask which exact product the client means before treating it as a competitor. |
| **BetterHelp Teen** | Teen therapy/onboarding reference. | Public information describes a teen-focused therapy path.[12] | Useful reminder that teen workflows may need distinct treatment. | Not an Indonesian per-appointment checkout comparator. | Keep teen/guardian policy separate from payment-screen assumptions. |
| **Headspace, Calm, Flo** | Wellness billing references only. | Public support material describes subscriptions and billing methods.[44][45][48] | Billing guidance can inform clarity about charges. | Recurring subscription differs from a one-time psychologist appointment. | Do not copy renewal, trial, or membership language. |

## Patterns worth testing for DAMPINGI

1. **Carry appointment context into payment.** Keep psychologist, service, date, time, and time zone together so parent can confirm what they are paying for. This follows the direct psychologist-booking pattern published by Mindset and the scheduled-appointment pattern described by Halodoc.[31][37][43]
2. **Show the total before the payment action.** Mindset publishes local payment options and fee information; DAMPINGI should show only practice-approved prices, fees, and methods. Do not copy a competitor’s price or assume the same processor.[32][38][49]
3. **Make the next step explicit.** DAMPINGI’s confirmed next step after payment is child details—not a live meeting link. Show that sequence in the payment confirmation state (Decision D-005).
4. **Distinguish pending, failed, and paid.** Appointment and payment states must not collapse into a generic success message. Provide retry/switch-method behavior only after the practice confirms what happens to the selected slot during payment.[8][9]
5. **Keep family-specific data out of payment UI.** The user confirmed child details follow payment. Do not add child intake fields to the payment screen unless the user revises that sequence.
6. **Treat payment method examples as research, not a decision.** Bank transfer, e-wallet, QRIS, and cards appear in competitor material; DAMPINGI’s actual methods and provider remain open.[32][49]

## Research limitations

- Public product descriptions and help pages were available; authenticated checkout screens and live transactions were not inspected.
- Store listings and marketing pages describe intended features, not necessarily the current in-app implementation.
- Several products use different service or payment models; comparison does not imply equivalent clinical services or policies.
- “Tumbuh Kembang” needs an exact product name before a reliable competitor comparison.

## Sources

[1] https://www.halodoc.com/faq/questions/how-do-i-book-an-offline-appointment-on-halodoc — Halodoc — Book an offline appointment
[5] https://beta.riliv.co/programs/individual — Riliv — Individual counseling
[6] https://beta.riliv.co/help/individual/session/choose-counselor-psychologist — Riliv — Choose a counselor
[8] https://www.alodokter.com/syarat-dan-ketentuan — Alodokter — Terms and conditions
[9] https://www.alodokter.com/reservasi-dokter/sukses — Alodokter — Reservation confirmation
[10] https://play.google.com/store/apps/details?id=com.criyos.tentanganak&hl=id — Tentang Anak — Google Play listing
[12] https://www.betterhelp.com/teen-therapy — BetterHelp — Teen therapy
[17] https://www.calthera.id — Calthera — Service booking
[18] https://tumbuhapp.id/id/faq — Tumbuh — Parent FAQ
[26] https://kupompong.com — Kupompong — Family portal
[28] https://tentanganak.com/tentang-kami — Tentang Anak — About
[31] https://mindsetpsychology.co.id/psikolog-online — Mindset Psychology — Online psychologist booking
[32] https://mindsetpsychology.co.id/faq — Mindset Psychology — FAQ
[37] https://mindsetpsychology.co.id/layanan/konseling-online — Mindset Psychology — Online counseling
[38] https://mindsetpsychology.co.id/biaya — Mindset Psychology — Fees
[41] https://riliv.tawk.help/article/penjadwalan-konseling — Riliv — Session scheduling help
[42] https://tumbuhplus.com/layanan — Tumbuh Plus — Services
[43] https://www.halodoc.com/faq/questions/bagaimana-cara-menjadwalkan-konsultasi-online — Halodoc — Schedule an online consultation
[44] https://support.calm.com/hc/en-us/articles/115002587948-How-Calm-Subscriptions-Are-Billed-Renewed — Calm — Subscription billing
[45] https://support.calm.com/hc/en-us/articles/360002286733-Which-Payment-Methods-Does-Calm-Accept — Calm — Payment methods
[46] https://help.headspace.com/hc/en-us/articles/25083963868315-Interested-in-Signing-Up-for-Headspace-Therapy — Headspace — Therapy subscription
[47] https://help.headspace.com/hc/en-us/articles/24292983551131-How-much-does-the-mental-health-coaching-subscription-cost-and-when-will-I-be-charged — Headspace — Coaching billing
[48] https://help.flo.health/hc/en-us/articles/4407228743956-Trying-Flo-Premium — Flo — Premium subscription
[49] https://apps.apple.com/be/app/mindset-psychology/id6831165387 — Mindset Psychology — App Store listing
