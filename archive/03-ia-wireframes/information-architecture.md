# Phase 3 — Information architecture

**Status:** Phase 3 proposal for review; not a production specification.
**Language:** Parent-facing labels in Bahasa Indonesia; documentation in English.
**Scope:** One payment screen only. The full booking journey remains the product direction.

## Confirmed journey

`Psikolog → jadwal psikolog → pilih slot → booking → pembayaran → detail anak → tautan sesi → laporan`

The user confirmed this shared sequence across services. Which services are remotely eligible, and who may book them, remain open. This map records the intended order; it does not claim every listed service is available online.

## IA position

```text
Booking
├── Psikolog terpilih
├── Slot terpilih
├── Ringkasan booking
└── Pembayaran  ← current deliverable
    └── After simulated payment: Detail anak
        └── Later journey, not designed here: Tautan sesi → Laporan
```

The payment screen is a step within the booking path, not a standalone payment product or the whole MVP.

## Payment screen hierarchy

1. **Progress:** show Pembayaran as current and Detail anak as next. Do not suggest the link or report is immediately available.
2. **Appointment context:** selected psychologist, service label if verified, selected date/time and time zone if known. Use explicit placeholders for unknown values.
3. **Amount due:** show one clear total. Add a fee breakdown only when the practice approves the amounts and labels.
4. **Payment method:** show only methods selected by the practice. Until then, show one clearly marked method placeholder; do not name real providers or imply availability.
5. **Primary action:** disabled until a method is selected; label action as a local simulation and include the total.
6. **Help and policy:** reserve space for approved support, cancellation, and refund wording. Do not fabricate policy text.
7. **Next step:** explain that child details follow after the simulated payment succeeds.

## Navigation and boundaries

- Entry: user arrives after choosing a psychologist, selecting that psychologist’s slot, and reviewing/booking the appointment.
- Back: provide a route to the prior booking summary. Do not promise that a slot remains held when the user leaves; hold duration and revalidation rules are unresolved.
- Success: move to child details only after the simulated success state.
- Pending or failure: keep the user on payment, state that payment is not confirmed, and offer a clear status check or retry. Slot retention/revalidation remains a policy decision.
- Out of scope: psychologist discovery, calendar, intake fields, meeting access, and report content/screens.

## Unresolved content shown as placeholders

| Content | Wireframe treatment | Decision owner |
|---|---|---|
| Psychologist and service | `[nama psikolog]`, `[layanan]`; use approved information only | Practice |
| Date, time, duration, time zone | `[tanggal]`, `[waktu]`, `[durasi]`, `[zona waktu]` | Practice |
| Currency, fee, fee breakdown | `[total pembayaran]`; no invented charge | Practice |
| Payment methods/provider | `[metode yang disetujui praktik]` | Practice |
| Refund/cancellation/support copy | Omit until approved; reserve a placement | Practice |
| Slot hold, pending timing, retry behavior | Describe as unresolved; make no guarantee | Practice |

See `../01-discovery/open-questions.md` questions 5–10 for source decisions.
