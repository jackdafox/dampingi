# Phase 3 — Payment screen wireframe

**Status:** Low-fidelity structure for review. No frontend code or visual direction chosen.
**Viewport target:** Mobile-first; discovery reference is 390 × 844 px. Validate narrower and wider sizes in a later implementation phase.
**Data rule:** All bracketed values are placeholders, not approved product facts.

## Single-screen wireframe

```text
┌──────────────────────────────────────┐
│ ← Kembali ke ringkasan booking       │
│                                      │
│ 1 Pembayaran  ─────  2 Detail anak   │
│                                      │
│ Pembayaran                           │
│ Periksa jadwal dan total sebelum     │
│ melanjutkan.                         │
│                                      │
│ RINGKASAN SESI                       │
│ [nama psikolog]                      │
│ [layanan — jika telah dikonfirmasi]  │
│ [tanggal] · [waktu] [zona waktu]     │
│ [durasi — jika telah dikonfirmasi]   │
│                                      │
│ TOTAL PEMBAYARAN                     │
│ [total pembayaran]                  │
│ [rincian biaya — hanya jika disetujui]│
│                                      │
│ METODE PEMBAYARAN                    │
│ ○ [metode disetujui praktik]         │
│   [metode lain, hanya jika disetujui]│
│                                      │
│ [Simulasikan pembayaran · total]    │
│ Disabled until a method is selected. │
│                                      │
│ Ini simulasi. Tidak ada pembayaran   │
│ sungguhan yang diproses.             │
│ Setelah berhasil, Anda mengisi       │
│ detail anak.                         │
│                                      │
│ [Bantuan/kebijakan — approved copy]  │
└──────────────────────────────────────┘
```

The second method row is optional and appears only if the practice approves multiple methods. If no method is approved yet, retain a visibly labeled placeholder in the design artifact; do not present it as an enabled real option in a prototype.

## Content and interaction notes

- Keep psychologist and selected-slot context visible while choosing payment.
- Show a single prominent total before the main action. Never add an unapproved fee.
- Keep the action disabled until a valid demo method is chosen. Disabled state needs text/visual explanation, not color alone.
- The action must clearly say this is a simulation and must not collect card, bank, or wallet credentials.
- Back navigation returns to booking summary. Slot availability must be rechecked; do not state that a slot is held.
- After simulated success, continue to child details. Do not show meeting access or report content on this screen.
- Display only practice-approved cancellation, refund, and support text. Until approved, omit the copy rather than invent policy.

## Required states

| State | Screen response | Guardrail |
|---|---|---|
| Ready, no method selected | Summary and total visible; primary action disabled | No implied default provider/method |
| Ready, method selected | Primary action enabled and names total | Demo data only |
| Processing | Prevent repeat activation; announce processing | Do not claim success yet |
| Pending | State that payment is not confirmed; show status-check action | Exact timing and slot behavior are unresolved |
| Failed | Explain failure in plain Bahasa Indonesia; offer retry or another approved method | Revalidate slot before retry; do not promise retention |
| Simulated success | Confirm simulation; continue to child details | No real transaction, link, report, or clinical claim |

## Accessibility and responsive requirements

- Use semantic heading order and a labeled radio group for payment choices.
- Make the full option row keyboard-operable; show visible focus and selected states.
- Announce processing, pending, failure, and success as status updates for assistive technology.
- Preserve text labels and status icons; never rely on color alone.
- Keep the total and action visible without horizontal scrolling. Stack summary rows on narrow screens.
- Use readable Bahasa Indonesia labels and allow text to wrap without clipping.

## Not designed in this phase

No visual styling, production payment integration, real payment credentials, child-detail form, calendar, account flow, live meeting link, report screen, or frontend behavior implementation.
