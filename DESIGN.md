---
name: Live Poll
description: A restrained light interface for classroom participation and projected results.
colors:
  canvas: "#f7f7f5"
  surface: "#ffffff"
  ink: "#1d1d1f"
  muted: "#6b6b70"
  border: "#e2e2e0"
  accent: "#3b5bdb"
  accent-soft: "#e7ecff"
  danger: "#c92a2a"
  result-track: "#ececea"
  cloud-teal: "#0c8599"
  cloud-orange: "#e8590c"
  cloud-purple: "#9c36b5"
  cloud-green: "#2b8a3e"
typography:
  display:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "clamp(2rem, 7vw, 3rem)"
    fontWeight: 700
  title:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "16px"
    fontWeight: 400
  audience-answer:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "18px"
    fontWeight: 400
  result-label:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "22px"
    fontWeight: 400
  response-card:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "20px"
    fontWeight: 400
  label:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "14px"
    fontWeight: 400
  code-entry:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "32px"
    letterSpacing: "8px"
  editor:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontSize: "15px"
    lineHeight: 1.5
rounded:
  inline: "6px"
  result: "8px"
  control: "10px"
  card: "12px"
spacing:
  "6": "6px"
  "8": "8px"
  "10": "10px"
  "12": "12px"
  "14": "14px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "28": "28px"
  "48": "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  audience-choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.audience-answer}"
    rounded: "{rounded.control}"
    padding: "16px"
    width: "100%"
  audience-choice-picked:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "16px"
    width: "100%"
  audience-text:
    typography: "{typography.audience-answer}"
    rounded: "{rounded.control}"
    padding: "12px"
    width: "100%"
  code-entry:
    typography: "{typography.code-entry}"
    rounded: "{rounded.control}"
    padding: "10px"
    width: "200px"
  response-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.response-card}"
    rounded: "{rounded.card}"
    padding: "16px 40px 16px 16px"
  notice:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
---

# Design System: Live Poll

## Overview

**Creative North Star: "A Clear Classroom Screen"**

This descriptive name records the supplied guide's incumbent visual direction: a pale canvas, white surfaces, blue actions and system sans-serif text. The label describes the implemented interface. Phone participation uses a narrow, direct reading path; the presenter view gives questions and results enough space to read across a room.

The system is restrained and functional. Borders define controls and response cards; generous type makes results prominent. It uses no decorative raster assets, display fonts or ornamental elevation. The source of truth for this scan is the embedded CSS and component construction in `index.html`.

**Key Characteristics:**

- Pale neutral canvas with white, lightly bordered controls and cards.
- Blue actions, selection and visible keyboard focus.
- Compact phone forms and spacious projected questions and results.
- Wrapping text and controls that accommodate narrow screens and long answers.

## Colors

The palette uses warm pale neutrals, dark text and a clear blue action accent. Exact canonical values live in the frontmatter and correspond to the implementation.

### Primary

- **Classroom Blue** (`accent`): primary buttons, links, focus outlines, room codes, result bars and the first word-cloud color.
- **Pale Blue** (`accent-soft`): selected choices, notices, text selection and inline presenter identifiers.

### Secondary

- **Teal, Orange, Purple and Green** (`cloud-teal`, `cloud-orange`, `cloud-purple`, `cloud-green`): the word cloud cycles these with Classroom Blue. They distinguish words; they do not encode survey-option meaning.

### Neutral

- **Pale Canvas** (`canvas`): the page background.
- **White Surface** (`surface`): controls, response cards, presenter header and control strip.
- **Near Black** (`ink`): primary text and standard toast background.
- **Muted Grey** (`muted`): status, counts, supporting text and the response removal control.
- **Soft Border** (`border`): control outlines and presenter strip dividers.
- **Result Track** (`result-track`): unfilled survey bars.

### Semantic

- **Error Red** (`danger`): error-toast background, with white text.

**The Action Color Rule.** Use Classroom Blue for actions and selected state; retain the separate multicolor vocabulary within word-cloud results.

## Typography

System sans-serif is the shared interface face, with the platform and browser fallbacks in the frontmatter. The question editor alone uses the monospace stack. Body text follows the browser's normal line height; the implementation does not impose a universal leading value.

- **Display:** presenter questions; switches to a smaller question size at the narrow-screen breakpoint.
- **Headline:** the fluid join-page heading.
- **Title:** the audience's current question.
- **Audience answer:** survey options and open-text input, comfortably larger than supporting text.
- **Result label:** survey labels and counts; tabular numerals keep count columns steady.
- **Response card:** audience text shown in the card wall.
- **Label:** room context and privacy/help copy.
- **Code entry:** centered four-digit entry with visibly spaced characters. The presenter's room code is slightly smaller with tighter tracking.

Word-cloud text is bold (700), with frequency determining font size from 1.1em to 4.5em. This is result encoding, rather than a general heading scale. Selected survey choices use weight 600; the small site name uses weight 650.

## Layout

Join and audience surfaces are centered with a maximum width of 560px and 16px side padding. Join-page vertical padding is 48px; the audience view starts at 20px and leaves 48px below. The question editor has a maximum width of 860px and padding of 32px vertically and 16px horizontally.

The presenter is a full-height column: a wrapping white header, a flexible central stage and a sticky white control strip. The stage is centered with a maximum width of 1300px and padding of 28px vertically and 48px horizontally. Header and control-strip padding is 14px vertically and 24px horizontally. Toolbar buttons wrap when space runs out.

At viewport widths of 700px or less, stage padding becomes 20px vertically and 16px horizontally, the presenter question becomes 28px, and survey rows stack into one column with 18px labels and 6px gaps. Wider survey rows use three columns: a label of `minmax(160px, 30%)`, a flexible bar and a 120px count column.

The card wall uses automatic columns of at least 240px with 14px gaps. The word cloud is a centered wrapping flex layout with 6px row gaps, 22px column gaps and 24px padding. Each word has `max-width: 100%`, `min-width: 0` and `overflow-wrap: anywhere` so a long unbroken answer stays within its container. Headings, join instructions, cards and survey labels also wrap long content.

## Elevation & Depth

There are no box shadows. White surfaces, pale fills and thin borders provide separation. The QR enlargement is a near-opaque white full-viewport overlay at layer 50; toasts sit above it at layer 99. The presenter control strip remains sticky at the bottom.

**The Flat Surface Rule.** Preserve the implemented border-and-fill hierarchy when adding controls or result surfaces.

## Shapes

Controls, notices, editor surfaces and toasts use the control radius. Response cards are slightly rounder; survey bars use the result radius; inline identifiers and QR framing use the inline radius. Standard controls have a thin border, while a selected audience choice has a two-pixel blue border. Buttons have a minimum height of 44px.

## Components

### Buttons

Primary buttons have a blue fill and white text; secondary buttons have a white fill and dark text. Both share the same padding, control radius and minimum target height. Hover changes the border to blue. Disabled controls use 0.45 opacity and the default cursor. Keyboard focus uses a three-pixel blue outline with a four-pixel offset, shared by all focusable controls.

### Audience choices and fields

Survey choices are full-width, left-aligned buttons with generous padding and 10px space below. A picked choice gains a pale blue fill, stronger blue border and semibold text. Open-text fields fill the available width and have a minimum height of 110px. The room-code field is a compact centered numeric entry. Text fields use a blue caret.

### Cards and notices

Response cards have a white fill, thin border and asymmetric right padding to accommodate an absolutely positioned removal button in the upper-right corner. Notices use a pale blue fill and no raised effect. Cards preserve user text and wrap long content.

### Presenter header and controls

The header groups QR joining, large join instructions and utility buttons. The bottom control strip centers the question controls and wraps them as needed. These are functional control groups; the application has no separate navigation or chip system.

### Results

Survey results use horizontal bars on pale tracks, with visible numeric count and percentage text. Bar width changes over 0.4 seconds with `ease`; reduced-motion preference removes this transition. The response wall and frequency-sized word cloud share the same restrained page canvas. Word-cloud frequency is also available in each word's title attribute.

### Feedback and QR enlargement

Toasts are fixed at the lower center, with a maximum width of 90vw and text in white; errors switch the fill to Error Red. The enlarged QR view centers its contents, allows scrolling, and sizes the QR to the smaller of 60vh and 80vw.

## Do's and Don'ts

### Do:

- Do retain the supplied guide's light canvas, system sans-serif type and blue action vocabulary.
- Do keep projected questions and results larger than phone metadata and supporting copy.
- Do preserve visible keyboard focus, reduced-motion support and the minimum button target height.
- Do wrap long questions, answers, join instructions and toolbar controls within their containers.
- Do use the existing response wall, result bars and word-cloud patterns when extending results.

### Don't:

- Don't turn word-cloud colors into unrelated action or status colors.
- Don't add shadows or decorative imagery to the established flat control and result surfaces.
- Don't replace the incumbent typography or light palette as a side effect of adding a feature.
- Don't clip long response text or force the cloud onto a single line.
