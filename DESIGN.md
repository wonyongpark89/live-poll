---
name: Live Poll
description: A restrained light interface for classroom participation, session management and projected results.
colors:
  canvas: "#f7f7f5"
  surface: "#ffffff"
  ink: "#1d1d1f"
  muted: "#6b6b70"
  border: "#e2e2e0"
  accent: "#3b5bdb"
  accent-hover: "#304bb8"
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
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  audience-question:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  audience-answer:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  choice:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "18px"
    fontWeight: 450
    lineHeight: 1.35
  button:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "16px"
    fontWeight: 550
    lineHeight: 1.35
  status:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "14px"
    fontWeight: 550
    lineHeight: 1.5
  result-label:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "20px"
    fontWeight: 400
  response-card:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "20px"
    fontWeight: 400
  label:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "14px"
    fontWeight: 400
  navigation:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "15px"
    fontWeight: 550
    lineHeight: 1.5
  code-entry:
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    fontSize: "32px"
    letterSpacing: "10px"
  editor:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontSize: "16px"
    lineHeight: 1.6
rounded:
  inline: "6px"
  result: "8px"
  control: "10px"
  card: "12px"
  panel: "16px"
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
  "32": "32px"
  "36": "36px"
  "40": "40px"
  "44": "44px"
  "48": "48px"
  "64": "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.surface}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "11px 13px"
  navigation-active:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    typography: "{typography.navigation}"
    rounded: "{rounded.control}"
    padding: "11px 12px"
  status-open:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    typography: "{typography.status}"
    rounded: "{rounded.inline}"
    padding: "3px 8px"
  entry-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "36px"
  audience-choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.choice}"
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
    padding: "16px"
    width: "100%"
  code-entry:
    typography: "{typography.code-entry}"
    rounded: "{rounded.control}"
    padding: "11px 13px"
    width: "100%"
    height: "64px"
  response-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.response-card}"
    rounded: "{rounded.card}"
    padding: "20px 52px 20px 20px"
  notice:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
---

# Design System: Live Poll

## Overview

**Creative North Star: "A Clear Classroom Screen"**

This descriptive name records the supplied guide's incumbent visual direction: a pale canvas, white surfaces, blue actions and system sans-serif text. Phone participation uses a narrow, direct reading path; the presenter view gives questions and results enough space to read across a room. The admin workspace carries the same identity into readable session lists, compact supporting information and question results.

The system is restrained and functional. Borders define controls, entry panels and response cards; generous type makes questions and results prominent. It uses no decorative raster assets, display fonts or ornamental elevation. The source of truth for this scan is the embedded CSS and component construction in `index.html`.

**Key Characteristics:**

- Pale neutral canvas with white, lightly bordered controls and cards.
- Blue actions, selection and visible keyboard focus.
- Compact phone forms and spacious projected questions and results.
- Readable session rows and restrained navigation that transform for phones.
- Wrapping text and controls that accommodate narrow screens and long answers.

## Colors

The palette uses warm pale neutrals, dark text and a clear blue action accent. Exact canonical values live in the frontmatter and correspond to the implementation.

### Primary

- **Classroom Blue** (`accent`): primary buttons, links, focus outlines, room codes, result bars and the first word-cloud color.
- **Deep Classroom Blue** (`accent-hover`): primary-button hover feedback.
- **Pale Blue** (`accent-soft`): selected choices, active navigation, selected session rows, open-status tags, notices and text selection.

### Secondary

- **Teal, Orange, Purple and Green** (`cloud-teal`, `cloud-orange`, `cloud-purple`, `cloud-green`): the word cloud cycles these with Classroom Blue. They distinguish words; they do not encode survey-option meaning.

### Neutral

- **Pale Canvas** (`canvas`): the page background.
- **White Surface** (`surface`): controls, entry panels, navigation rail, previews, response cards, presenter header and control strip.
- **Near Black** (`ink`): primary text and standard toast background.
- **Muted Grey** (`muted`): status, counts, supporting text and the response removal control.
- **Soft Border** (`border`): control outlines and presenter strip dividers.
- **Result Track** (`result-track`): unfilled survey bars and neutral closed-status tags.

### Semantic

- **Error Red** (`danger`): error-toast background with white text, and destructive-action text where used.

**The Action Color Rule.** Use Classroom Blue for actions and selected state; retain the separate multicolor vocabulary within word-cloud results.

## Typography

System sans-serif is the shared interface face, with the platform and browser fallbacks in the frontmatter. Question-source editors and their syntax examples use the monospace stack. Body text uses a 1.5 line height; controls and headings have tighter leading.

- **Display:** presenter questions; switches to a smaller question size at the narrow-screen breakpoint.
- **Headline:** join, sign-in, admin and editor page headings. Admin page headings step down to 28px at the narrow-screen breakpoint.
- **Title:** secondary headings, including the selected session name.
- **Audience question:** the current question on the phone participation view.
- **Audience answer:** survey options and open-text input, comfortably larger than supporting text.
- **Result label:** projected survey labels; counts use smaller text and tabular numerals. Admin results use 16px labels and 14px counts within the workspace.
- **Response card:** audience text shown in the card wall.
- **Label:** room context and privacy/help copy.
- **Navigation:** compact rail links, with supporting session metadata at the label size.
- **Code entry:** centered four-digit entry with visibly spaced characters. The presenter's room code is slightly smaller with tighter tracking.

Word-cloud text is bold (700), with frequency determining font size from 1.1em to 4.5em. This is result encoding, rather than a general heading scale. Selected survey choices use weight 600. Session names and field labels use weight 650; the site name uses weight 700. Admin result headings use 22px text.

## Layout

The public header has a maximum width of 1440px and 24px by 32px padding. The join form is a centered white panel with a maximum width of 448px and 36px padding. The audience view has a maximum width of 600px and 32px by 24px padding with 64px below. The standalone question editor has a maximum width of 1000px and 40px by 24px padding with 64px below.

The presenter is a full-height column: a wrapping white header, a flexible central stage and a sticky white control strip. The stage is centered with a maximum width of 1280px and 40px by 48px padding. Header padding is 20px by 32px; the control strip uses 16px by 24px. Toolbar buttons wrap when space runs out.

The admin shell has a sticky, full-height 224px navigation rail and a flexible main area capped at 1440px. Main padding is 44px horizontally and above, with 80px below. The implemented session agenda uses a toolbar, divided rows and a selected-room detail section below; surface-specific strategy is recorded in `.impeccable/surfaces/index-html.md`. Detail actions wrap, statistics sit in a divided inline strip, and the question picker precedes compact results. Creation pairs a 1.25fr form with a 0.75fr preview and a 36px gap.

At 1100px or less, the admin rail becomes 200px, main padding reduces, the created-date column hides and detail actions move below the title. At 800px or less, the rail becomes a wrapping top strip, account details hide, sign-out moves into navigation and creation stacks into one column. At 560px or less, admin content uses 16px side padding; search takes its own row and each session becomes a two-column compact row with the name and status left, responses and Review action right. The audience link hides in this narrow admin strip. This preserves the reading hierarchy without a horizontally scrolling table.

At 700px or less, presenter-stage padding becomes 28px by 24px and the question becomes 28px. Survey labels span a row above the bar and 96px count column, with 18px labels and 10px gaps. Wider projected survey rows use a label of `minmax(160px, 30%)`, a flexible bar and a 128px count column. Admin result rows use the same pattern at a smaller scale, changing to two columns at 560px.

The card wall uses automatic columns of at least 240px, bounded by the available width, with 16px gaps. The word cloud is a centered wrapping flex layout with 10px row gaps, 24px column gaps and 24px padding. Each word has `max-width: 100%`, `min-width: 0` and `overflow-wrap: anywhere` so a long unbroken answer stays within its container. Headings, join instructions, cards, session names and survey labels also wrap long content.

## Elevation & Depth

There are no box shadows. White surfaces, pale fills and thin borders provide separation. The QR enlargement is a near-opaque white full-viewport overlay at layer 50; toasts sit above it at layer 99. The presenter control strip remains sticky at the bottom.

**The Flat Surface Rule.** Preserve the implemented border-and-fill hierarchy when adding controls or result surfaces.

## Shapes

Controls, notices, navigation links and toasts use the control radius. Response cards, previews and editor examples use the card radius; join and sign-in panels use the larger panel radius. Survey bars and option keys use the result radius; status tags and QR framing use the inline radius. Standard controls have a thin border; selected audience choices retain the thin border and change its color to blue. Buttons have a minimum height of 44px.

## Components

### Buttons

Primary buttons have a blue fill and white text; hover deepens the fill. Secondary buttons have a white fill and dark text; hover adds a pale blue fill and blue border. Both share the same padding, control radius and minimum target height. Small utilities use 14px type and 8px by 12px padding. Active buttons move down 1px. Disabled controls use 0.45 opacity and the default cursor. Keyboard focus uses a three-pixel blue outline with a three-pixel offset, shared by all focusable controls. Reduced-motion preference removes transitions and the active movement.

### Audience choices and fields

Survey choices are full-width, left-aligned buttons with generous padding, an inset letter key and 12px space below. A picked choice gains a pale blue fill, blue border and semibold text. Open-text fields fill the available width and have a minimum height of 144px. The room-code field spans the join panel and uses a 64px height with centered, widely spaced numerals. Text fields use a blue caret and muted placeholders.

Admin search, session-name fields and question selectors share the same white, thin-bordered field style with 11px by 13px padding. Labels sit above fields in 14px semibold text. Selects reserve space for an inline chevron. Question-source editors use 16px monospace text, a 1.6 line height, 16px padding and a minimum height of 330px; a bordered preview uses the shared card radius.

### Cards and notices

Response cards have a white fill, thin border and asymmetric right padding to accommodate an absolutely positioned removal button in the upper-right corner. Notices use a pale blue fill and no raised effect. Cards preserve user text and wrap long content.

### Navigation and status tags

The white admin rail groups the brand, navigation and account details. Links use muted text at rest, a pale canvas fill on hover, and pale blue with blue text for the current page. The same links form the responsive top strip. Icons are inline, single-stroke SVGs; navigation icons hide in the top-strip layout. Navigation remains keyboard reachable with the shared focus treatment.

Status tags are compact, softly squared labels. Open answering uses blue text on pale blue; closed answering uses muted text on the neutral track fill; archived sessions use a transparent fill and thin border. Status remains explicit in text.

### Session rows and detail

Rows use fine horizontal dividers, semibold session names, muted room/question metadata and tabular response totals. The selected row gains a pale blue fill. Review moves focus to the selected session heading and brings its detail into view; reduced-motion preference removes smooth scrolling. Detail controls use the shared button vocabulary, with results reusing the existing bars, response cards and cloud at the workspace scale. Empty states use a dashed border and the card radius; loading uses static neutral skeleton lines.

### Presenter header and controls

The header groups QR joining, large join instructions and utility buttons. The bottom control strip centers the question controls and wraps them as needed. These remain functional control groups distinct from the admin navigation.

### Results

Survey results use horizontal bars on pale tracks, with visible numeric count and percentage text. Projected tracks are 40px high; admin tracks are 28px. Bar width changes over 0.35 seconds with `ease`; reduced-motion preference removes this transition. The response wall and frequency-sized word cloud share the same restrained page canvas. Word-cloud frequency is also available in each word's title attribute.

### Feedback and QR enlargement

Toasts are fixed at the lower center, with a maximum width of 90vw and text in white; errors switch the fill to Error Red. The enlarged QR view centers its contents, allows scrolling, and sizes the QR to the smaller of 60vh and 80vw.

## Do's and Don'ts

### Do:

- Do retain the supplied guide's light canvas, system sans-serif type and blue action vocabulary.
- Do keep projected questions and results larger than phone metadata and supporting copy.
- Do preserve visible keyboard focus, reduced-motion support and the minimum button target height.
- Do wrap long questions, answers, join instructions and toolbar controls within their containers.
- Do use the existing response wall, result bars and word-cloud patterns when extending results.
- Do preserve readable session names, textual status and tabular counts as admin rows transform for phones.

### Don't:

- Don't turn word-cloud colors into unrelated action or status colors.
- Don't add shadows or decorative imagery to the established flat control and result surfaces.
- Don't replace the incumbent typography or light palette as a side effect of adding a feature.
- Don't clip long response text or force the cloud onto a single line.
