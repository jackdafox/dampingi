# Design principles — DAMPINGI

**Status:** Phase 5 proposal based on selected visual direction A. Apply to HOME-02, SRV-02, and BKG-01 pilot specifications; review before expanding screens.

1. **Orient before asking for action.** Keep the chosen service, psychologist, date, or appointment context visible at each step where it matters.
2. **Make next step unmistakable.** Use one clear primary action per screen. Keep edit, help, and secondary routes available without competing for attention.
3. **Earn trust with honest states.** Separate confirmed, pending, unavailable, and fictional demo information. Never imply an unconfirmed online service, booked slot, payment, report, or live link.
4. **Support the parent without infantilizing.** Use a warm adult-facing voice, quiet botanical details, and spacious layouts. Do not use child mascots or clinical imagery as decoration.
5. **Make progress and recovery legible.** Explain what happens next and preserve context through back navigation, errors, and incomplete steps where the future flow permits it.
6. **Accessible by default.** Use semantic controls, visible focus, clear labels, status text beyond color, reduced motion, readable contrast, and layouts that reflow without horizontal scrolling.

## Shared interaction rules

- Use Bahasa Indonesia for product UI; use English in product and implementation documentation.
- Use mobile-first layout. Reference width is 390 px; also verify 320 px and a wider mobile/tablet width during implementation.
- Keep common touch targets at least 44 × 44 CSS px where layout allows. Do not make essential controls hover-only.
- Use persistent bottom navigation on HOME-02. For the booking path, the proposed default is focused step navigation with an explicit back action, not persistent tabs that can discard progress; validate in later flow review.
- Keep transition motion subtle and short. Respect `prefers-reduced-motion`; do not animate clinical, payment, or availability status in a way that changes meaning.
- Do not add a decorative shadow or border where spacing and typography already establish hierarchy.
