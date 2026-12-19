---
name: Ronan Antoque portfolio
description: The original Framer portfolio preserved in an editable Next.js implementation.
colors:
  ground: "#102f32"
  cream: "#f4e3bc"
  coral: "#ef927e"
  night: "#091f2c"
  daylight: "#fdf6e6"
  muted: "#bfd4d5"
  surface: "#123545"
  foliage: "#729796"
  preview: "#234955"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', sans-serif"
    fontSize: "84px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Bricolage Grotesque', sans-serif"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Bricolage Grotesque', sans-serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  feature-body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  square: "0"
  spotify-embed: "8px"
  education-image: "50%"
spacing:
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
  "80": "80px"
  "104": "104px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ground}"
    rounded: "{rounded.square}"
    padding: "12px 24px"
  button-resume:
    textColor: "{colors.cream}"
    rounded: "{rounded.square}"
    padding: "12px 18px"
  text-action:
    textColor: "{colors.cream}"
  developer-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ground}"
    rounded: "{rounded.square}"
    padding: "12px"
    width: "370px"
  contact-input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.cream}"
    rounded: "{rounded.square}"
    padding: "14px 16px"
    height: "50px"
  main-navigation:
    textColor: "{colors.cream}"
---

# Design System: Ronan Antoque portfolio

## Overview

**Creative North Star: "Curious by nature. Builder by choice."**

The owner's original Framer portfolio is the visual authority. This document records the implemented identity: a dark teal ground, warm cream typography and panels, coral actions, illustrated developer portrait, connected plant forms, surfing chicken, and wave close. Preserve its warm, curious, nature-led character.

Large headings and generous section spacing sit beside direct project descriptions. The About section sits between two wave borders on teal at night and cream in daylight. The local illustrations, original project screenshots, and wave assets carry the personality.

**Key Characteristics:**

- Warm cream on dark teal with coral emphasis.
- Bricolage Grotesque headings paired with Manrope body text.
- Flat, square surfaces with a tilted illustrated developer card.
- Spacious desktop columns that become readable stacked layouts.
- Authored garden and surf motion with reduced-motion support.

## Colors

The header switches between the default moonlit night and a light coastal sunset. Both use the same coral actions and printed illustrations. `app/theme.css` defines each palette, with shared artwork colors in `app/globals.css` and `app/island.css`.

### Primary

- **Warm Coral — coral:** primary actions, role text, hover accents, selection, and keyboard focus.

### Neutral

- **Deep teal** is the ink on cream and coral and the text color in light mode.
- **Warm cream** frames the developer and project artwork and carries into the About section in light mode.
- **Soft Green — muted:** secondary copy and field placeholders.
- **Raised Teal — surface:** Contact background.
- **Foliage Green — foliage:** field and secondary-control borders, scrollbar, and garden fallback leaves.
- **Preview Teal — preview:** project surfaces and résumé hover fill.

Use `--text`, `--muted`, `--highlight` and `--honey` for readable text in both modes. Preserve the coral, green and gold on the vinyl and wave illustrations.

## Typography

**Display Font:** Bricolage Grotesque, sans-serif; local weights (600, 700).  
**Body Font:** Manrope, sans-serif; local weights (400, 500, 600, 700). All font faces use swap loading.

Bricolage supplies the compact, expressive heading shapes. Manrope keeps body copy, navigation, controls, and toolkit lists clear. The frontmatter records the default hierarchy; the source uses authored sizes rather than a fluid type scale.

- **Display:** hero heading; tablet size (72px), phone size (50px).
- **Headline:** section headings; phone size (34px).
- **Title:** project headings; tablet projects 0 and 1 use (32px). On phones, those projects use (30px), while CampusMart uses (36px).
- **Body / feature-body:** default copy and the larger hero, project, About, and Contact copy. Garden and section-intro copy use (18px).
- **Labels:** form labels and navigation use semibold Manrope. Toolkit subheadings use Manrope (20px, 600); tool buttons use Bricolage (28px, 600), changing to (24px) on phone and (20px) on narrow phone. Learning topics use (20px), changing to (18px) on phone.
- **Footer name:** Bricolage (64px, 600), changing to (40px) on phone.

## Layout

The centered container has a maximum width (1200px), with horizontal padding (40px) above phone size and (24px) on phones. Repeated gaps and margins come from the spacing values in frontmatter; they are observed values, not a utility framework.

- **Desktop (1200px and wider)** uses a 1.75:1 hero with a 48px gap. Garden and project rows use equal columns, with the second project image on the right. About pairs the illustrated record and biography in a 1:1.12 grid. Toolkit pairs the tool rack with a cream field card in a 1.15:1 grid with an 80px gap. Contact uses equal columns with a 72px gap.
- **Tablet (768–1199px)** stacks the hero, garden, section intro and Contact. The About section stacks below 861px. Project rows retain two columns. Toolkit keeps the rack and field card beside each other, with a single column of tool choices and a 40px gap. The contact form has a maximum width of 560px. The developer card loses its tilt.
- **Phone (767px and narrower):** navigation wraps below the wordmark. All project rows stack with image before copy; major section padding becomes (64px), and project image padding becomes (12px). The developer card is (320px) wide, bounded by its container. Footer details stack.
- **Narrow phone (359px and narrower):** hero action gaps, primary-action right margin, résumé type, caption type, and navigation gaps tighten to fit the existing composition.

Garden heights are desktop/tablet (380px) and phone (330px). The surfing scene uses desktop (330px), tablet (280px), and phone (215px). Project screenshots retain their intrinsic aspect ratio.

## Elevation & Depth

There are no box shadows. Depth comes from contrasting flat surfaces, illustration, wave assets, the developer card's resting tilt (−2 degrees), and small hover translations. Buttons rise (3px), project image frames rise (4px), and the developer card straightens on hover.

Wavv surfs across a sunrise under Ronan’s name, where a spinning record stands in for the first “o”. The opening lifts on a wave after 2.6 seconds. Visitors can use Skip intro, Escape, Tab or scrolling to dismiss it. Direct section links and reduced motion skip the opening. The portfolio underneath renders independently.

The green, gold and coral line at the top tracks page scroll where CSS scroll timelines are available. Section introductions arrive once over 0.55s and project screenshots unfold in their frames over 0.7s, using IntersectionObserver to start the animation without hiding default content. Navigation underlines ripple on hover and keyboard focus. Reduced motion disables the progress line, CSS animations, transitions, smooth scrolling, and button and project hover movement. The garden, UC emblem, and surfing scene also honor that preference.

### Island motion

Four moving SVG waves sit below the moon or the striped sun. At night, stars and a broken path of light follow the moon. The sunset brings back the gulls and warm reflections. Moving water follows the edges of About and closes the footer. The vinyl label, hand-drawn underline and musical notes use coral, gold (#f6bd5a) and green (#66bc87). The visual accents follow a 0.8-second beat with emphasis between beats. Motion runs automatically while visible and respects the visitor’s reduced motion preference. The music control expands inline and leaves audio under the visitor’s control.

## Shapes

Controls, project frames, and the developer card have square corners. Inputs have a single foliage border (1px). The education image is circular, and the official Spotify iframe is the rounded exception recorded in frontmatter. Organic forms belong to the garden, original illustrations, and wave images.

## Components

### Buttons

Coral primary actions pair dark text with generous padding and a minimum target height. The résumé action uses a foliage outline; the text action is bold and unboxed. Primary hover uses the lighter coral literal, outlined hover uses preview teal, and active buttons scale to (0.98). The Send Message button spans the form and has a minimum height (56px).

### Cards / Containers

The illustrated developer card is a cream frame with a caption, square corners, no shadow, and the desktop tilt. Project image frames use cream, coral, or preview teal according to the original project row. Keep the original screenshots and links for SecureVault, GarantiyAid and CampusMart. NeuroCube follows with its square artwork, a waveform beside the title and an expandable section for features and lessons.

### Inputs / Fields

Labels sit above dark, square fields. Textareas resize vertically and have a minimum height of 132px. Invalid fields use coral borders. While sending, the fields dim and a paper plane glides over the waves inside the send button. Only an accepted submission turns the button green and puts an envelope in Wavv’s hands. The live status and email fallback remain outside the busy fieldset. All states have a text equivalent with reduced motion.

### Navigation

Wavv sits beside Ronan’s name in Bricolage. The browser tab uses a simplified face with bold headphones and eyes for legibility at small sizes. The desktop header places navigation opposite the wordmark. Phones keep the speaker beside the name and wrap the navigation underneath. Semibold Manrope links turn coral on hover.

The speaker toggles short Web Audio effects. Plucked notes share a pentatonic scale across Wavv, the toolkit and the cassette. The toggle remembers mute when storage is available and leaves the Spotify player independent.

### Portfolio assistant and education

The coral Ask Wavv button floats at the bottom right. It opens a keyboard-accessible chat above the button, leaving the portfolio visible. A moving wave separates the dark teal header from the cream transcript. Suggested questions are full-width buttons. Answers can link to sections and projects. Visitors can minimize the chat and return to their draft.

Wavv is a small surfing chicken with green and gold headphones. The mascot rides a coral board, waves a wing and nods to the beat. The assistant greets visitors with “Kumusta!” and offers a tour, the Oracle badge, projects and education. Project comparisons have selectable previews. Badge answers link directly to Oracle.

The cream About section pairs the biography with an illustrated Cebu record sleeve. The disc slides out as the sleeve comes into view. A three-color wave leads to two interactive school emblems. University of Cebu has a gold rim. Consolatrix College of Toledo City has a silver rim and a red edge stripe around its blue side. Both reveal their initials when turned over. The Oracle credential appears on a dark concert ticket with the official badge, issue and expiration dates and verification link. The ticket stub moves below the credential on narrow screens.

### Garden, surf, and music

Preserve the authored low-poly neural garden and original chicken surfing scene. The garden supports drag, arrow keys, and Home reset, with an accessible label and instructions. Its illustration fallback remains available before the interactive scene is ready. Music uses the official Spotify embed only after the visitor opens the control and presses Play.

### GitHub activity

The last part of Selected Work shows the public contribution calendar. The waterline follows weekly totals, with a square root scale to keep small peaks visible. The sailboat follows the selected week. The calendar opens at the newest end on phones and supports swipes, paging and the keyboard.

The shoreline, surfing scene, calendar, About edges, toolkit and footer respond to taps with an expanding ripple and a short surf sound. The ripple follows the tap position or appears in the center for keyboard activation. Sound and motion respect separate preferences.

### Interactive toolkit

“My kit. Still growing.” shows the eight tools riding surfboards above a stationary set of buttons with `aria-pressed`. The five original learning topics remain visible underneath. The selected tool appears on a square cream card with its logo, a plain description, a relevant link where available and a moving wave along the bottom. CSS masks recolor the original local SVG logos. Tailwind CSS and MySQL use text abbreviations.

The field card rests at a 2-degree tilt on desktop/tablet and 1 degree on phone. It lands once on entering view (0.75s); the tool list arrives as a short sibling stagger capped at 175ms. Selection replaces the card's contents with a (0.35s) transition and a (0.5s) logo press. Hover and focus reveal a directional arrow and coral type. No motion loops are introduced. The selected card announces updates politely, focus stays on the chosen button, and reduced motion leaves all selection behavior intact without movement. Default tool names and the initial field card are server rendered.

### Portfolio tech stack

Below the personal toolkit, an illustrated cassette accompanies six numbered tracks describing the site itself. Each track keeps the tools visible and opens a short explanation with a native disclosure. The cassette reels turn and the meters pulse in leaf, gold and coral. These loops stop offscreen and are disabled for reduced motion. Opening a track briefly highlights each technology in sequence without shifting the text.

### Accessibility

The skip link becomes visible on focus. Interactive elements use a coral focus outline (3px) with an offset (5px). Keep native links and buttons, labeled form fields, associated field errors, and polite atomic live status. Validation focuses the first invalid field; failures retain entries and accepted sends clear them.

## Do's and Don'ts

### Do:

- **Do** use the original Framer portfolio and implemented source as the authority for visual changes.
- **Do** preserve local identity assets, actual project screenshots, and the cream About section.
- **Do** preserve the authored desktop, tablet, phone, and narrow-phone behavior.
- **Do** keep visible keyboard focus, garden keyboard controls, accessible form feedback, and reduced-motion behavior.

### Don't:

- **Don't** introduce a new visual direction, substitute stock artwork, or fabricate shipped work.
- **Don't** add shadows or rounded card treatments to the existing flat, square surfaces.
- **Don't** autoplay music or copy commercial audio into the repository.
- **Don't** turn extracted component-specific values into an invented global scale.

