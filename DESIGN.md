---
name: DAMPINGI
description: Warm, parent-facing visual system for the DAMPINGI booking prototype.
colors:
  canvas: "#F7F6F0"
  surface: "#FFFDFA"
  surface-soft: "#E7EFE9"
  surface-sage: "#DDE9E1"
  ink: "#27342E"
  muted: "#56635D"
  sage: "#587668"
  sage-deep: "#365B4D"
  peach: "#F3E5DA"
  line: "#D8E1D9"
  focus: "#315E59"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Oswald, ui-sans-serif, system-ui, sans-serif"
    fontSize: "42px"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  sm: "8px"
  md: "15px"
  lg: "20px"
  xl: "24px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "22px"
  xl: "30px"
components:
  button-primary:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "54px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "12px"
    padding: "10px 13px"
    height: "50px"
  appointment-card:
    backgroundColor: "{colors.surface-sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "23px 22px 20px"
  nav-active:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.sage-deep}"
    rounded: "19px"
    height: "64px"
---
# Design System: DAMPINGI

## Overview
**Creative North Star: “Pendampingan yang Hangat”**

The interface should feel like steady support for a parent: gentle, grounded, and reassuring without making the child the visual center of an adult-facing task. Warm ivory and quiet sage surfaces keep attention on the next useful action. Oswald headings bring clear structure; Nunito keeps interface copy approachable and readable.

Build depth with tonal contrast, fine borders, and softly rounded forms rather than prominent shadows. Keep the interface composed and legible; the visual language supports the booking task instead of competing with it. No specific visual anti-reference is established.

**Key Characteristics:**
- Gentle, grounded, and reassuring.
- Parent-facing and task-focused.
- Soft sage and ivory, with restrained peach accents.
- Quietly layered; no prominent shadows.

## Colors
A warm, low-chroma palette uses sage for action and emphasis, ivory for the canvas, and charcoal-green for readable text.

### Primary
- **Sage action** (#587668): Primary actions and compact emphasis.
- **Deep sage** (#365B4D): Stronger labels, icon emphasis, and active navigation text.

### Neutral
- **Warm canvas** (#F7F6F0): App background and page canvas.
- **Soft ivory** (#FFFDFA): Main surfaces, inputs, and navigation.
- **Pale sage** (#E7EFE9): Supporting panels, selected navigation, and low-emphasis notices.
- **Sage wash** (#DDE9E1): Appointment summary surface.
- **Charcoal green** (#27342E): Primary text.
- **Muted green-gray** (#56635D): Supporting text and labels.
- **Quiet peach** (#F3E5DA): Avatar surfaces and small warm accents.
- **Sage line** (#D8E1D9): Dividers and fine borders.
- **Focus teal** (#315E59): Visible keyboard focus outline.

**The Sage Action Rule.** Reserve solid sage for the action or selected state that needs attention; use pale sage for supporting surfaces.

## Typography
**Display / Body / Label Fonts:** Oswald, ui-sans-serif, system-ui, sans-serif / Nunito, ui-sans-serif, system-ui, sans-serif / Nunito, ui-sans-serif, system-ui, sans-serif. Oswald provides compact, decisive headings; Nunito carries readable interface text. Both are locally bundled and rendered with swap behavior.

### Hierarchy
- **Display** (Oswald 600, 34–42px, 1.12 line-height, -0.02em tracking): Screen titles; size clamps with viewport width.
- **Headline** (Oswald 600, 21–25px, 1.22–1.3 line-height): Panel and section titles.
- **Body** (Nunito 500, 16px, 1.5 line-height): Default interface copy.
- **Supporting** (Nunito 500–700, 13–15px, 1.4–1.55 line-height): Descriptions, metadata, and helper copy.
- **Label** (Nunito 700–800, 10–13px, 1.2–1.5 line-height): Navigation, badges, counts, and field labels.

## Layout
The mobile shell is capped at 390px and centered. At widths below 768px, the app fills the viewport and scroll stays within the screen pane. At 768px and above, desktop preview uses a 1280px maximum shell with a 238px sidebar and a flexible content column. A narrow-width adjustment applies at 360px and below. Main content uses 22px horizontal padding on mobile, reduced to 17px at 360px and below; desktop content uses 32px minimum side padding with a responsive increase. Common section gaps are 20–30px. Calendar columns remain equal-width across seven days.

## Elevation & Depth
There are no box shadows in the current stylesheet. Surfaces separate through warm/cool tonal shifts and fine borders. Keep depth quiet; do not add prominent shadow layers to existing surfaces.

## Shapes
Controls and panels use gently rounded corners, generally 12–24px, while pills and avatars use full rounding. Fine sage-gray borders define input and panel edges. The bottom navigation is a single rounded capsule; active state fills its item with a pale sage tone. Avoid decorative clipping that reduces content clarity.

## Components
- **Primary action:** A full-width, 54px-tall sage button with 15px corners, white bold text, and 12px 16px padding. Hover deepens the sage. Disabled state uses a pale gray-green background and muted text.
- **Text input and search:** Ivory surface, thin sage-gray border, 12–16px corners, and a minimum 50px control height. Focus uses a 3px teal outline with a 2px offset; search also outlines its wrapper when focused within.
- **Appointment panel:** Sage-wash surface with a fine border, 24px corners, and generous 23px 22px 20px padding. A thin divider separates provider and date details.
- **Calendar:** Ivory panel with a thin border and 20px corners. Day cells are at least 42px high on mobile and 48px in desktop preview. Sample dates use pale sage; selection uses solid sage with white text. Disabled dates remain muted.
- **Availability note:** Pale sage panel with 18px corners and a small outlined information mark. Keep its unconfirmed-service notice visible and readable.
- **Bottom navigation:** Four equal mobile items inside a rounded ivory capsule. Active item uses pale sage fill and deep-sage icon and label. Desktop preview changes it to a vertical sidebar with left-aligned items.
- **Profile surface:** Ivory panel with a fine border and 20px corners. Form actions use equal-width columns; fields retain visible focus and validation states.

## Do's and Don'ts
### Do:
- **Do** use Oswald 600 for headings and Nunito 500–800 for interface text.
- **Do** use `#587668` for primary actions and `#365B4D` for stronger supporting emphasis.
- **Do** preserve the 3px `#315E59` focus outline and 2px offset.
- **Do** keep the mobile shell at 390px maximum and retain the 768px desktop-preview breakpoint.
- **Do** preserve visible fictional-data and unconfirmed-service notices in the interface.

### Don't:
- **Don't** add prominent shadows; the current system builds depth through tonal layering and fine borders.
- **Don't** use solid sage on every surface; reserve it for primary and selected states.
- **Don't** remove the labeled bottom-navigation items or collapse their accessible names.
- **Don't** style fictional services, dates, or professional details as confirmed real offerings.
