---
name: g2g
description: Get together without the fuss. One event, one page, one conversation.
colors:
  grape: "#5536da"
  grape-pressed: "#4527b8"
  grape-wash: "#efebfc"
  on-grape: "#ffffff"
  marker: "#ffdc74"
  marker-ink: "#29353c"
  yes-green: "#177a45"
  yes-wash: "#e6f4ec"
  maybe-tangerine: "#f0883a"
  maybe-wash: "#fdf0e4"
  no-rose: "#c8384a"
  no-wash: "#fbeaec"
  error: "#b3261e"
  paper: "#f6f6f5"
  tint-mint: "#f2faf5"
  tint-lilac: "#f8f4ff"
  tint-peach: "#fff6ef"
  tint-sky: "#f2f7ff"
  tint-rose: "#fff2f3"
  sheet: "#ffffff"
  field: "#f4f5f6"
  hairline: "#e3e6e8"
  ink: "#29353c"
  ink-muted: "#5f686d"
  paper-night: "#0e161b"
  tint-mint-night: "#0d1915"
  tint-lilac-night: "#15121f"
  tint-peach-night: "#1c1410"
  tint-sky-night: "#0e1522"
  tint-rose-night: "#1d1115"
  sheet-night: "#18232a"
  field-night: "#1f2b33"
  hairline-night: "#2a363d"
  ink-night: "#e8ecee"
  ink-muted-night: "#a2acb2"
  grape-night: "#9a86ff"
  on-grape-night: "#0b151b"
  marker-night: "#6b5512"
  yes-green-night: "#3fbf78"
  maybe-tangerine-night: "#f4a259"
  no-rose-night: "#f0727f"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Figtree', system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.75rem + 2vw, 3rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Figtree', system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "'Bricolage Grotesque', 'Figtree', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
    fontFeature: "'tnum' 1"
  title:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.005em"
  body:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  body-strong:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  button:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  meta:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  meta-strong:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  micro:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
rounded:
  none: "0px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  full: "9999px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.grape}"
    textColor: "{colors.on-grape}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "48px"
  button-primary-pressed:
    backgroundColor: "{colors.grape-pressed}"
    textColor: "{colors.on-grape}"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "48px"
  button-quiet:
    textColor: "{colors.grape}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 12px"
    height: "44px"
  rsvp-option:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
    height: "56px"
  rsvp-option-yes:
    backgroundColor: "{colors.yes-green}"
    textColor: "{colors.on-grape}"
  rsvp-option-maybe:
    backgroundColor: "{colors.maybe-tangerine}"
    textColor: "{colors.ink}"
  rsvp-option-no:
    backgroundColor: "{colors.no-rose}"
    textColor: "{colors.on-grape}"
  highlight-mark:
    backgroundColor: "{colors.marker}"
    textColor: "{colors.marker-ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"
  date-badge:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.md}"
    width: "64px"
  date-badge-cap:
    backgroundColor: "{colors.grape}"
    textColor: "{colors.on-grape}"
    typography: "{typography.micro}"
    rounded: "{rounded.none}"
    padding: "4px 0px"
  event-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "24px 16px"
  host-update:
    backgroundColor: "{colors.grape-wash}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "16px"
  message-row:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  composer:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "8px 12px"
  composer-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
    height: "48px"
  input-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "48px"
  guest-chip:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.meta-strong}"
    rounded: "{rounded.full}"
    padding: "6px 12px 6px 6px"
    height: "36px"
  avatar:
    backgroundColor: "{colors.grape-wash}"
    textColor: "{colors.grape}"
    typography: "{typography.meta-strong}"
    rounded: "{rounded.full}"
    size: "36px"
  app-bar:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "0px 8px"
    height: "56px"
  tab-bar:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.micro}"
    height: "64px"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.meta-strong}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

<!-- SEED: established with the user before implementation; re-run /skill:impeccable document once there's code to capture the actual tokens and components. -->
<!-- Lineage: adapted from getdesign.md's analyses of Basecamp (paper tints, marker highlight, date badge, ring-and-ramp depth) and Threads (hairline message rows, choice tiles). Colors, type, and components are g2g's own. -->

# Design System: g2g

## Overview

**Creative North Star: "The Invitation on the Fridge"**

A g2g event should feel like a good paper invitation pinned to the fridge: one sheet, the plan in plain words, the date circled in marker, and room underneath for everyone to scribble back. Every event page is printed on its own tinted paper (`tint-mint`, `tint-lilac`, `tint-peach`, `tint-sky`, `tint-rose`). The host picks the tint, so each invite feels personal while the components stay the same. White sheets sit on that paper. The yellow marker circles the one thing you must not forget, and the conversation runs underneath in plain rows, like notes written below the invite.

The scene: a friend taps a link in a group chat on their phone. It could be on the bus, at their desk, or on the couch late at night. They have five seconds of attention. They need to see what, when, and where; tap yes, maybe, or no; and leave or keep chatting. That scene sets the system: mobile first, large tap targets, one column, light by default with a full dark mode that follows the phone's setting. Fun comes from the paper colour, the marker, the friendly display face, and one small celebration moment. It never comes from decoration that competes with the plan.

Motion has one authored moment: when a guest answers yes, the marker sweeps in behind "You're going" (a left-to-right `clip-path` reveal, 280ms, exponential ease-out), and the date badge gives a small lift. Everything else moves only to explain state: sheets slide up, new messages fade in at the bottom, and toasts rise from the bottom. `prefers-reduced-motion` replaces every movement with an instant state change.

The system rejects: purple-to-blue gradients, glassmorphism, confetti explosions, emoji standing in for icons, chat bubbles in two colours, dashboards of stat cards, and any screen where the date is harder to find than the decoration.

**Key Characteristics:**
- Every event page has its own paper tint (host's choice). App chrome (event list, settings) sits on neutral `paper`.
- One action colour: Grape (`grape`) carries every button, link, and the date-badge cap. Nothing decorative is painted in it.
- One yellow marker per screen, spent on what the guest must remember: the date and time, or their own answer.
- RSVP answers carry their own colours (yes green, maybe tangerine, no rose), always paired with an icon and a label.
- Host updates are their own component (a Grape-washed note), never a chat message.
- The group thread is Threads-style rows separated by hairlines, with no bubbles.
- Bricolage Grotesque for event titles and dates, Figtree for everything you read and tap.
- Depth comes from Basecamp-style inset rings and soft layered ambient shadows, never from heavy borders.

## Colors

The palette is restrained: tinted paper, white sheets, ink, one Grape action colour, one marker yellow, and three RSVP signals that each do exactly one job.

### Primary
- **Grape Soda** (`grape` #5536da): the only action colour. Primary buttons, links, the date-badge month cap, the active tab, focus rings, and the host-update icon. White text on Grape is 7.2:1.
- **Grape Pressed** (`grape-pressed` #4527b8): the pressed and hover state of Grape surfaces.
- **Grape Wash** (`grape-wash` #efebfc): Grape at about 9% over white. The host-update fill, the avatar initials fill, and selected list rows.

### Signature
- **Marker Yellow** (`marker` #ffdc74): the highlighter. A hard-edged rectangle behind a short phrase of `marker-ink` text (9.4:1). In dark mode it turns to **Marker Amber Night** (`marker-night` #6b5512) with `ink-night` text.

### RSVP Signals
- **Yes Green** (`yes-green` #177a45, white text 5.4:1), with **Yes Wash** (`yes-wash` #e6f4ec) for the "Going" guest-list group header and counts.
- **Maybe Tangerine** (`maybe-tangerine` #f0883a, ink text 5.0:1), with **Maybe Wash** (`maybe-wash` #fdf0e4).
- **No Rose** (`no-rose` #c8384a, white text 5.1:1), with **No Wash** (`no-wash` #fbeaec).
- **Error** (`error` #b3261e): form and network errors only. It is deliberately a different red from No Rose, because declining is not an error.

### Neutral
- **Paper** (`paper` #f6f6f5): the neutral ground for app chrome: event list, create flow, and settings.
- **Event tints** (`tint-mint` #f2faf5, `tint-lilac` #f8f4ff, `tint-peach` #fff6ef, `tint-sky` #f2f7ff, `tint-rose` #fff2f3): the host-chosen paper behind an event page. Every tint is above 0.96 lightness, so it reads as paper stock, not branding.
- **Sheet** (`sheet` #ffffff): every card, sheet, tile, and the thread column.
- **Field** (`field` #f4f5f6): input and composer fills, guest chips.
- **Hairline** (`hairline` #e3e6e8): the 1px rule between message rows and list rows.
- **Ink** (`ink` #29353c): all headings and body text. A blue-black, never pure black.
- **Ink Muted** (`ink-muted` #5f686d): timestamps, helper text, and secondary lines. It holds 4.5:1 on every tint, not only on white.

### Dark mode
Dark mode follows `prefers-color-scheme` and keeps the same roles. The canvas drops to `paper-night` or the event's `*-night` tint. Sheets become `sheet-night`, and text becomes `ink-night` and `ink-muted-night`. Grape lightens to `grape-night` with `on-grape-night` text, and the RSVP colours lighten to their `*-night` versions with dark text.

### Named Rules
**The One Marker Rule.** A screen has at most one marker highlight, and it marks what the guest must remember (on an event page, the date and time, or their own answer once given). Two markers means neither is important.

**The Paper Belongs to the Host Rule.** Event tints appear only behind an event and only as the canvas. Components never hard-code a tint; they sit on whichever paper the host chose.

**The Never-Colour-Alone Rule.** An RSVP state always shows an icon (check, question mark, cross) and a word, as well as its colour.

## Typography

**Display Font:** Bricolage Grotesque (self-hosted through `next/font/google`), with Figtree and system-ui as fallbacks. It is a friendly grotesque with a little ink-trap mischief, used only for event titles, section headlines, and date numerals. This is where the fun shows in type.

**Body and UI Font:** Figtree (self-hosted through `next/font/google`), with system-ui as the fallback. A clear, open geometric sans for everything people read and tap. It has tabular figures for times and counts.

### Hierarchy
- **Display** (650, `clamp(2.25rem, 1.75rem + 2vw, 3rem)`, 1.1, -0.02em): the event title. One per screen. Balanced wrapping (`text-wrap: balance`).
- **Headline** (600, 1.5rem, 1.2, -0.01em): screen titles ("Your events") and section heads on the event page ("Who's coming", "Chat").
- **Numeral** (700, 1.75rem, 1, tabular): the day number inside the date badge.
- **Title** (600, 1.125rem, 1.35): the app-bar title, host-update heading, and list-row event names.
- **Body** (400, 1rem, 1.5): event description, messages, and form text. Never smaller than 16px for anything typed into, so iOS doesn't zoom the page.
- **Body Strong** (600, 1rem, 1.5): sender names, emphasised phrases, and marker text.
- **Button** (600, 1rem, 1.25): every button label.
- **Meta** (400, 0.875rem, 1.4): timestamps, helper text, and counts. Meta Strong (600) for guest-chip names.
- **Micro** (700, 0.75rem, 1.2, +0.01em): the date-badge month cap and tab-bar labels. Never uppercased by CSS. The month name comes from `Intl.DateTimeFormat`, and some languages have no case.

### Named Rules
**The Weight-Before-Size Rule.** Emphasis inside a block steps weight from 400 to 600 at the same size before it reaches for a bigger size.

**The Translation Room Rule.** No text sits in a fixed-width box. Every label must survive 40% longer translations and wrap to two lines without clipping. Never use `text-transform: uppercase`. Dates, times, plurals, and names come from the i18n layer (`en_US.json` plus `Intl`), never from string concatenation.

## Layout

The layout is mobile first: one column at 360–430px wide is the reference design, and wider screens only add margin and, at most, a second column.

- **Spacing scale (4px base):** `xxs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 · `xl` 32 · `xxl` 48 · `section` 64.
- **Page gutter:** 16px on phones and 24px from 600px. Use logical properties (`padding-inline`, `margin-inline-start`) everywhere so right-to-left languages work without rework.
- **Content column:** at most 640px wide, centred. The event sheet and the thread share this column.
- **Rhythm:** tight inside a group (8–12px), generous between groups (32–48px), and more space above a section headline than below it.
- **Safe areas:** the app bar, tab bar, and composer respect `env(safe-area-inset-*)` for the installed PWA on notched phones.
- **Thumb zone:** primary actions (RSVP, send, create) sit in the lower half of the screen or in a sticky bottom bar. Nothing a guest needs is only reachable at the top.

### Breakpoints
| Name | Width | Change |
|---|---|---|
| Phone | below 600px | Single column. Sheets run edge to edge with top corners rounded only. Bottom tab bar for signed-in users. |
| Large | 600px and up | Sheets float with all corners rounded and a 24px gutter. Column centred at 640px. |
| Desktop | 960px and up | The event page may split: details, RSVP and host updates in a sticky left column (360px), thread on the right (up to 560px). The tab bar becomes a slim top bar. |

Breakpoints change layout only. Type does not jump at breakpoints; only the display size scales, fluidly.

## Elevation & Depth

Depth is quiet and physical: white sheets resting on tinted paper. Contrast between paper and sheet does most of the work; shadows only lift what floats.

| Level | Treatment | Use |
|---|---|---|
| 0 | No shadow | Canvas, message rows, list rows |
| 1 | `0 0 0 1px rgba(17,24,28,0.06) inset, 0 1px 2px rgba(17,24,28,0.04), 0 4px 12px -4px rgba(17,24,28,0.06)` | Event sheet, RSVP tiles at rest, date badge, cards |
| 2 | `0 0 0 1px rgba(17,24,28,0.08) inset, 0 2px 4px rgba(17,24,28,0.05), 0 12px 24px -8px rgba(17,24,28,0.12)` | Sticky composer, sticky RSVP bar, bottom sheets |
| 3 | `0 4px 8px rgba(17,24,28,0.08), 0 24px 48px -12px rgba(17,24,28,0.24)` | Toasts, dialogs |

**The Ring-Not-Border Rule.** Where an edge is needed, use the 1px inset ring inside the shadow stack, not a `border`. The only drawn lines in the system are the 1px `hairline` rules between rows.

Dark mode drops shadows to near-invisible. Elevation reads through surface steps (`paper-night` to `sheet-night` to `field-night`) plus a 1px `hairline-night` inset ring.

## Shapes

Shapes are softly rounded and a little friendlier than Basecamp's, with one hard edge kept on purpose.

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Marker highlight, message rows, date-badge cap |
| `sm` | 8px | Quiet buttons, small media in messages |
| `md` | 12px | Buttons, inputs, date badge, toasts |
| `lg` | 16px | RSVP tiles, host updates, cards |
| `xl` | 24px | Event sheet, thread column, composer field, bottom sheets |
| `full` | pill/circle | Avatars, guest chips, icon buttons |

**The Hard Marker Rule.** The marker highlight is never rounded. A radius turns a marker stroke into a chip and loses the hand-drawn feel.

Icons come from one outline library (Lucide or Phosphor at a 1.75px stroke, 20–24px). The active tab and selected states switch to the filled variant. No emoji stand in for icons. Emoji typed by people in messages and event titles are content and render as typed.

## Components

### Buttons
Buttons are calm, solid, and big enough for a thumb.
- **Primary** (`button-primary`): Grape fill, white label, 12px radius, 48px tall, full width on phones in forms and sticky bars. Pressed: `grape-pressed`, with a scale to 0.98. Focus: a 2px `grape` ring outside a 2px gap the colour of the canvas. Disabled: 40% opacity with no pointer events, and the reason shown as helper text, never only a greyed button. Loading: the label stays and a spinner replaces the leading icon; the width doesn't change.
- **Secondary** (`button-secondary`): white sheet, ink label, level-1 ring. Used for "Add to calendar", "Share invite", and "Sign in to chat".
- **Quiet** (`button-quiet`): Grape text, no fill, 44px hit area. Used for "Edit", "See all", and "Cancel".
- One primary button per view.

### RSVP options (signature)
A row of three equal tiles: Yes, Maybe, No. Each tile is 56px tall with a 16px radius, white with a level-1 ring at rest, and shows an icon above or beside the label. A selected tile fills with its signal colour (`rsvp-option-yes`, `-maybe`, `-no`), and its icon switches to filled. The other two tiles stay white. They are never dimmed, because changing your answer must look easy. A yes answer triggers the marker sweep behind "You're going". On a guest's own personal link, the guest's name sits above the tiles ("Hi Sara, are you coming?") so they know the link is theirs.

### Highlight mark (signature)
`highlight-mark` is a hard-edged Marker Yellow rectangle behind a short phrase set in Body Strong. Use it only under the One Marker Rule. Animate it with a `clip-path` inset from the right, sweeping to fully revealed.

### Date badge
`date-badge` is a 64px-wide white tile, 12px radius, level 1, with a square Grape cap holding the month (Micro, localised) and the day below in Numeral. Weekday and time sit next to it in Title and Meta. It is the visual anchor of every event row and event header.

### Event sheet
`event-sheet` is the white sheet carrying the event on its tint: 24px radius (top corners only on phones), 24px block and 16px inline padding. Order of content: title, date badge with time and place, RSVP, host updates, details, guest list, thread entry. On phones, the RSVP row becomes a sticky bottom bar once it scrolls out of view, until the guest answers.

### Host update
`host-update` is a Grape Wash note, 16px radius, 16px padding. It leads with a megaphone icon in Grape and "Update from Alex" in Title, then a Meta timestamp, then the body. The latest update sits near the top of the event sheet, above the details. Older updates collapse behind "Earlier updates (3)". It is never rendered inside the thread, and the host's normal chat messages never use it.

### Group thread
The thread sits in a white column, 24px radius, on the event tint.
- **Message row** (`message-row`): 36px avatar, then the name in Body Strong, a Meta timestamp, and the text in Body below. Rows are separated by 1px hairlines, with no fill and no bubbles. Consecutive messages from the same person within 5 minutes stack without repeating the avatar and name.
- **Your own messages** use the same row, with "You" as the name. They are not mirrored to the right and get no different colour.
- **The host's messages** carry a small "Host" label in Meta Strong Grape after the name, and are otherwise normal rows.
- **Day dividers** are a centred Meta label ("Saturday") between hairlines, localised through `Intl`.
- **Composer** (`composer` plus `composer-field`): sticky at the bottom, level 2, respecting the safe area. A pill-shaped field at least 48px tall that grows to 5 lines, with a 44px circular Grape send button that is disabled while the field is empty.
- **Guests without an account** see the thread read-only, with the composer replaced by a secondary "Sign in to join the chat" button.
- **Empty state:** "No messages yet. Say hi!", written in the thread's own friendly voice.

### Inputs
`input-field` has a Field fill, 12px radius, 48px height, 16px type, and a label above (never only a placeholder). Focus: a 2px Grape ring and a Sheet fill. Error: a 2px `error` ring plus an icon and message below that names the problem and how to fix it. Helper text is Meta in Ink Muted.

### Guest chip and avatar
`guest-chip` is a Field-filled pill holding a 24px avatar and the name, for guest lists and the host's name picker. `avatar` is a 36px circle with the profile photo, or initials on Grape Wash. Guests without an account always get initials. The guest list groups people under Going, Maybe, Can't go, and Not answered yet, each header in its RSVP wash with a count.

### Navigation
- **App bar** (`app-bar`): 56px, transparent over the canvas, with a back button, Title, and at most one trailing action. It doesn't hide on scroll.
- **Tab bar** (`tab-bar`): signed-in users only, 64px plus the safe area, Sheet with a level-2 ring on top. Three tabs: Events, New event (Grape, filled icon), You. Labels are Micro and never hidden. Guests opening a link see no tab bar, only the event and a quiet "g2g" wordmark linking to the home page.

### Feedback
`toast` is an Ink pill, white Meta Strong text, 12px radius, level 3, rising from above the tab bar or composer. It confirms actions ("Added to your calendar"), clears after 4 seconds, and is announced to screen readers through `aria-live="polite"`.

## Do's and Don'ts

### Do:
- **Do** keep Grape (#5536da) for actions, links, focus, and the date-badge cap only.
- **Do** spend the single Marker Yellow (#ffdc74) highlight on the date and time, or on the guest's own answer.
- **Do** let the host's tint colour the event canvas, and keep components tint-agnostic.
- **Do** pair every RSVP colour with an icon and a word.
- **Do** keep tap targets at least 44px, and put RSVP, send, and create within thumb reach.
- **Do** keep host updates in their Grape Wash note, separate from the thread.
- **Do** pull every visible string from the i18n files, and format dates, times, and plurals with `Intl`.
- **Do** use logical CSS properties so right-to-left languages can be added later.
- **Do** honour `prefers-color-scheme` and `prefers-reduced-motion`.

### Don't:
- **Don't** add a second accent colour, gradients, glass effects, or confetti.
- **Don't** round the marker highlight or use more than one per screen.
- **Don't** draw chat bubbles or mirror your own messages to the right; the thread is rows.
- **Don't** show a host update as a chat message, or a host's chat message as an update.
- **Don't** use No Rose (#c8384a) for errors or Error (#b3261e) for declining.
- **Don't** set any text in pure black, uppercase it with CSS, or set it in a fixed-width box.
- **Don't** use emoji as interface icons.
- **Don't** put a stripe on one side of a card or row; use a wash, a ring, or an icon.
- **Don't** make signing up look required for reading, answering, or adding to a calendar.
