---
name: The Pharloom Archive
description: An unofficial Hollow Knight Silksong fan hub, built as a woven reliquary stitched together by one crimson silk thread.
colors:
  soot-ink: "#0c0908"
  soot-ink-1: "#141010"
  soot-ink-2: "#1c1615"
  soot-ink-3: "#272019"
  soot-ink-4: "#3a2f27"
  bone: "#ece4d6"
  bone-2: "#c2b6a4"
  bone-3: "#978b7b"
  crimson-silk: "#c21a36"
  crimson-hi: "#e5455c"
  crimson-deep: "#5c0b19"
  crimson-wash: "rgba(194, 26, 54, 0.14)"
  bell-gold: "#b89660"
  bell-gold-hi: "#dcbd84"
  gold-line: "rgba(184, 150, 96, 0.28)"
  gold-faint: "rgba(184, 150, 96, 0.12)"
  tier-apprentice: "#9fbf7a"
  tier-seasoned: "#dcbd84"
  tier-fearsome: "#e5765c"
  tier-legendary: "#e5455c"
typography:
  display:
    fontFamily: "Grenze, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(4.2rem, 1rem + 13vw, 10.5rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Grenze, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3.4rem, 2.2rem + 6vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  section:
    fontFamily: "Grenze, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.7rem, 2rem + 3.2vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Grenze, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.6rem, 1.4rem + 0.9vw, 2.1rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Alegreya Sans, Gill Sans, Segoe UI, sans-serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Alegreya Sans, Gill Sans, Segoe UI, sans-serif"
    fontSize: "clamp(1.02rem, 0.98rem + 0.2vw, 1.14rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Grenze, Iowan Old Style, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 500
    letterSpacing: "0.03em"
  button:
    fontFamily: "Grenze, Iowan Old Style, Georgia, serif"
    fontSize: "1.12rem"
    fontWeight: 600
    letterSpacing: "0.04em"
  small:
    fontFamily: "Alegreya Sans, Gill Sans, Segoe UI, sans-serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 400
rounded:
  sm: "3px"
  lg: "6px"
  pill: "100px"
spacing:
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.5rem"
  s-6: "2rem"
  s-7: "3rem"
  s-8: "4.5rem"
  s-9: "7rem"
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  wrap: "1240px"
components:
  button-default:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-silk:
    backgroundColor: "{colors.crimson-silk}"
    textColor: "{colors.bone}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-silk-hover:
    backgroundColor: "#d2203e"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "0.7rem 0.75rem"
  button-small:
    padding: "0.45rem 0.95rem"
    height: "44px"
  icon-button:
    textColor: "{colors.bone-2}"
    rounded: "{rounded.sm}"
    size: "44px"
  tag:
    textColor: "{colors.bone-2}"
    rounded: "{rounded.pill}"
    padding: "0.12rem 0.6rem"
  chip:
    textColor: "{colors.bone-2}"
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "40px"
  chip-active:
    backgroundColor: "{colors.crimson-silk}"
    textColor: "{colors.bone}"
  input-search:
    backgroundColor: "{colors.soot-ink}"
    textColor: "{colors.bone}"
    rounded: "{rounded.sm}"
    padding: "0 44px 0 40px"
    height: "44px"
  card-folio:
    backgroundColor: "{colors.soot-ink-2}"
    rounded: "{rounded.lg}"
  card-plaque:
    backgroundColor: "{colors.soot-ink-1}"
    rounded: "{rounded.sm}"
  modal-panel:
    backgroundColor: "{colors.soot-ink-2}"
    rounded: "{rounded.lg}"
    padding: "3rem"
  nav:
    backgroundColor: "rgba(12, 9, 8, 0.82)"
    textColor: "{colors.bone-2}"
    height: "68px"
---

# Design System: The Pharloom Archive

## Overview

**Creative North Star: "The Woven Reliquary"**

The site is a dark reliquary of cloth and metal. A warm soot ground (never pure black) carries a faint woven grain across the whole page, as if every surface were stitched into the same bolt of fabric. One crimson silk thread is the spine of the system: it is drawn through the hero title, drops onto the primary action and leaves it as one continuous spine that runs the home page's margins, crossing at every section boundary until it ends on the journal spool; it also underlines links and the active nav item, marks list bullets, fills progress, and closes the page across the footer's top seam. Bell gold supplies the hairlines, ornament and quiet metadata; bone carries the reading.

Density is unhurried. Sections breathe on a 7rem block rhythm, reading is capped at 52 to 64 characters, and catalogue pages use roomy cards and ledgers rather than dense tables. Imagery is original: layered-silhouette SVG plates with parallax depth (with a separate narrow composition for the hero on phones), and authored sigils in gold, bone and silk whose silk stroke re-stitches on hover. Sigils stand in for characters, bosses and every arsenal entry; generic icon glyphs are reserved for UI controls. No raster game art ships.

Motion is exponential ease-out throughout. Threads draw by path length, the page changes behind a crimson curtain wiping by clip-path, headings unmask, and every effect collapses to an instant change under reduced motion.

**Key Characteristics:**
- Warm soot ground with a woven 1px grain overlay and a crimson vignette at the top of the page.
- One crimson thread as the connective device: a single measured spine on the home page, plus drawn lines, underlines, bullets, progress and active states.
- Gold hairlines (28% and 12% alpha) for every border; dashed "seam" rules for sewn edges.
- Grenze, thorned and medieval, for display, labels and buttons; Alegreya Sans for reading.
- Small corners (3px and 6px) with pills reserved for tags, chips and switches.
- Original layered SVG plates and authored sigils as the only imagery.
- Metadata sits under its heading in bell-gold-hi, never above it.

## Colors

A warm near-black ground, bone text, one crimson silk accent and a muted bell gold for structure.

### Primary
- **Crimson Silk** (crimson-silk): the thread itself. Primary button fill, active chip, journal count badge, toggled switches, checked regions, ascent and footer threads, text selection.
- **Crimson Highlight** (crimson-hi): the lit thread. Hero stitch, the home spine, arsenal ledger knots when open, nav underline, link underline, list bullets, drop caps, focus-within borders on inputs, favourited and "on" states, hover arrows.
- **Crimson Deep** (crimson-deep): the page-transition curtain, the arsenal strip field and the top-of-page vignette.
- **Crimson Wash** (crimson-wash): hover fill on the dashed spoiler button.

### Secondary
- **Bell Gold** (bell-gold): plaque corner brackets, state icons, region numbers, hovered button borders.
- **Bell Gold Highlight** (bell-gold-hi): labels, meta lines under headings, dates, roles, italic titles, the focus ring, diamond knots and the wordmark tag.
- **Gold Line** (gold-line): the default 1px border on buttons, inputs, modals, tags and dashed seams; the dashed ghost path under the home spine.
- **Gold Faint** (gold-faint): resting card borders, ledger and list dividers, the solid nav's bottom rule.

### Tertiary
- **Difficulty tiers** (tier-apprentice, tier-seasoned, tier-fearsome, tier-legendary): fan difficulty rating only. They fill boss pips and tint each plaque's crest glow and hover shadow. They never decorate anything else.

### Neutral
- **Soot Ink** (soot-ink): the page ground, input wells, plaque crests.
- **Soot Ink 1 to 4** (soot-ink-1 ... soot-ink-4): stepped surfaces. 1 is the footer, ledger band and plaque body; 2 is the top of card and modal gradients and row hover; 3 is search-hit and preference hover, skeleton shimmer and empty tracks; 4 is scrollbar thumbs, empty pips and the off switch track.
- **Bone** (bone): headings and primary reading text.
- **Bone 2** (bone-2): secondary text, ledes, summaries, idle nav links.
- **Bone 3** (bone-3): tertiary metadata, regions, legal text, idle arrows.

### Named Rules
**The One Thread Rule.** Crimson means silk. It appears as a line, a fill on the single primary action, or an "on" state. The arsenal strip is the one full crimson field on the home page; no other section gets a crimson background.

**The Warm Black Rule.** The ground is soot (#0c0908), never #000. Overlays and shades are tinted the same warm black (rgba(12, 9, 8, ...) or rgba(10, 7, 6, ...)).

**The Gold Is Structure Rule.** Gold draws borders, ornament and metadata. It is never a button fill or a large surface.

## Typography

**Display Font:** Grenze (with Iowan Old Style, Georgia, serif)
**Body Font:** Alegreya Sans (with Gill Sans, Segoe UI, sans-serif)

**Character:** Grenze's thorned, needle-terminal blackletter-adjacent forms give headings the feel of an engraved plaque; Alegreya Sans is a humanist sans with calligraphic roots that keeps long lore passages easy. Both are self-hosted in /fonts.

### Hierarchy
- **Display** (700, clamp 4.2rem to 10.5rem, 0.86, uppercase): the hero title word only, with a soft dark text shadow so it holds over the plate.
- **Headline** (600, step-5, 0.9 to 0.95): page titles on catalogue, about and world pages.
- **Section** (600, step-4, 1.04): every h2; text-wrap balance.
- **Title** (600, step-1 to step-3, 0.95 to 1.2): card names, ledger rows, roster names, news titles. Italic Grenze in bell-gold-hi is the subtitle voice (character titles, region taglines).
- **Lede** (400, step-1, 1.5, max 46 to 56ch): the paragraph under a heading, in bone-2.
- **Body** (400, step-0, 1.6, max 64ch): reading text. Article bodies set at 1.12rem / 1.7 in bone-2.
- **Label** (Grenze 500, 1rem, 0.03em, bell-gold-hi): footer column headings, dialog sub-headings, inline "Source" captions. Sentence case, no tracking costume.
- **Meta line** (Alegreya Sans 0.95 to 0.98rem in bell-gold-hi, or italic Grenze at step-1 for a dialog's region line): counts, roles, regions and dates placed directly under the heading they describe.
- **Small** (400, step--1): legal and fine print in bone-3.

### Named Rules
**The Display Voice Rule.** Anything a hand would click or a plaque would name (buttons, nav links, labels, card names, dates as numerals) is set in Grenze. Running text is never set in Grenze.

**The No Costume Rule.** Wide letter-spacing and uppercase belong only to the hero title lockup ("Hollow Knight" set at 0.22em above the display word). Labels keep 0.03em and sentence case.

**The Meta Below Rule.** A heading leads its block. Category, count, role and region lines sit under the heading, never as a small line above it.

## Layout

A centered wrap of 1240px plus a fluid gutter (1rem to 2.5rem). Sections sit on a 7rem block rhythm (4.5rem under 640px); section heads leave 3rem before content. Spacing comes only from the nine-step scale (0.25rem to 7rem).

Home and about compositions are asymmetric two-column grids (1.25fr/0.75fr, 0.8fr/1.2fr, 1.5fr/1fr) with one side often sticky under the nav, collapsing to one column between 900 and 960px. Catalogue pages use auto-fill card grids (minmax 260 to 300px) under a sticky, blurred filter bar. Horizontal reels scroll-snap with 4, then ~42%, then 78% columns. Full-viewport scenes (hero, world journey, explore dialog) are 100svh with plates bleeding past the edges for parallax travel.

Navigation is fixed at 68px and turns solid after scroll. Links collapse into a full-screen menu at 1080px; under 520px the "Unofficial fan site" tag stacks beneath the wordmark name instead of disappearing. The home spine is measured from the live layout: it runs in the margin just outside the content column (at most 48px out), sways gently down one side, crosses to the other in an S at each section boundary, and on phones leaves the stacked primary button from its left edge. Catalogue pages with groups (the arsenal) use a sticky 15rem group head beside the list, stacking under 900px. Touch targets are at least 44px; primary buttons are 48px and go full-width under 640px. Hover lifts and zooms are disabled on hover-none devices.

## Elevation & Depth

A hybrid. Depth comes first from tonal layering (soot-ink-1 to -2 gradients on cards and modals) and from the plates' own parallax layers. Shadows are soft, blurred and warm-black, used under floating surfaces and on hover; crimson glows mark the lit thread.

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 2px 6px rgba(0,0,0,0.35), 0 10px 24px -12px rgba(0,0,0,0.6)`): folios, reel cards, mosaic tiles, the filter bar.
- **Lifted** (`box-shadow: 0 6px 14px rgba(0,0,0,0.4), 0 28px 60px -24px rgba(0,0,0,0.8)`): modals and hovered folios.
- **Silk glow** (`box-shadow: 0 4px 14px -4px rgba(194,26,54,0.55)`, hover `0 10px 24px -8px rgba(229,69,92,0.6)`): the primary silk button and active chip only. The hover glow drops further and softer; it never adds a zero-offset ring.
- **Thread glow** (`drop-shadow(0 0 4px to 6px rgba(229,69,92,0.5 to 0.7))`): the hero stitch, the nav underline, the legendary pip, the spool meter.
- **Spine shadow** (`drop-shadow(0 2px 4px rgba(229,69,92,0.45))`): the home spine, so the thread reads as lying over the sections.
- **Tier shadow** (`0 18px 40px -20px` in the plaque's tier color at 40%): hovered boss plaques.

### Named Rules
**The Soft Shadow Rule.** Every shadow is blurred and offset downward. There are no hard, zero-blur offset shadows.

**The Glow Is Silk Rule.** A colored glow is only ever crimson, and only on the thread or the primary action.

## Shapes

Small, precise corners: 3px for controls, rows and plaques, 6px for cards, panels, reels and the filter bar. Pills (100px) are reserved for tags, chips, switches, count badges and the wordmark tag. Bottom sheets on mobile round only their top corners.

Recurring geometry: 45-degree diamonds (ascent knots, arsenal ledger knots, strata markers) as needle points, gold-outlined on soot at rest and filled crimson-hi when open; open L-shaped gold corner brackets on boss plaques; dashed seams (8px dash, 6px gap) and dashed borders for sewn edges, empty states and the spoiler button; a 2px crimson dashed spine (crimson at 45%) down the left of each arsenal ledger; short 8 to 10px crimson dashes as list bullets. Split headings reveal word by word inside a clip-path inset that leaves room for ascenders, descenders and Grenze's thorns, never an overflow-hidden box that crops them.

## Components

### Buttons
Engraved and decisive; one family.
- **Shape:** small corners (3px), 1px border, 48px tall.
- **Default:** transparent with a gold-line border and bone Grenze text; hover brightens the border to bell gold and lifts 1px; press scales to 0.97 in 60ms.
- **Silk (primary):** crimson-silk fill, crimson-hi border, silk glow; hover deepens to #d2203e, the border lightens to #f07184 and the glow drops further and softer. One per view.
- **Quiet:** no border at rest, gold-line border on hover; used for "read more" and back links.
- **Small:** 44px tall for in-card actions.
- **Icon button:** 44px square, bone-2 icon, gold-line border on hover, scale 0.94 on press.
- **Focus:** 2px bell-gold-hi outline offset 3px, site-wide.

### Chips and Tags
- **Tag:** pill, gold-line border, bone-2 text at 0.88rem. Sample variant is a warm coral tint (sample content is always labelled); spoiler variant is crimson-hi.
- **Chip (filter):** pill, 40px (44px on mobile), bone-2 text; the active chip gets a crimson pill that slides between chips as a shared layout element.
- **Switch:** pill with gold-faint border; on state turns crimson-hi.

### Cards / Containers
- **Folio (characters):** 6px corners, soot-ink-2 to -1 gradient, gold-faint border, rest shadow; a medal area with a crimson radial glow over a dashed seam. Hover lifts 2px, brightens the border, tilts the emblem and re-stitches its silk.
- **Plaque (bosses):** 3px corners, soot-ink-1, gold corner brackets top-left and bottom-right, a crest well glowing in the tier color over a diagonal weave. Hover lifts 2px with a tier-tinted shadow.
- **Modal panel:** 6px corners, gold-line border, lifted shadow, 3rem padding, over a warm 78% scrim with 6px blur; becomes a bottom sheet under 640px.

### Inputs / Fields
- **Style:** soot-ink well, gold-line border, 3px corners, 44px tall, leading icon in bone-3.
- **Focus:** border turns crimson-hi with a 3px crimson halo at 15%; the large search field instead shifts its bottom rule to crimson-hi.
- **Select:** soot-ink-1 with a gold chevron.

### Navigation
- **Style:** fixed 68px bar, transparent over the hero, then warm-black at 82% with 14px blur and a gold-faint bottom rule. Links in Grenze 500 at 1.12rem, bone-2 to bone on hover.
- **Active:** a 2px glowing crimson thread under the link that slides between items.
- **Journal link:** outlined 3px button with a crimson count badge.
- **Mobile:** a full-screen menu unmasked by clip-path, large Grenze links, active link marked with a short crimson dash. The wordmark keeps its unofficial tag, stacked under the name.

### Icons
Lucide line icons (18 to 22px, currentColor) appear only on UI controls: search, close, menu, favourite, arrows, map pins in meta lines, state messages. Anything the archive names (a character, boss or arsenal entry) is shown by its authored sigil.

### Rows and Ledgers
Lists of bosses, news, strata and favourites are rows divided by gold-faint rules. Hover adds a soot-ink-2 fill, slides the row's padding in by a step, and nudges a trailing arrow 3px right as it turns crimson-hi.

### Arsenal Ledger (signature)
Entries are grouped by category: a sticky group head (step-3 heading with its meta line below) beside a stitched list. The list hangs from a crimson dashed spine; each entry row carries a diamond knot on that spine, a 72px authored sigil, a step-2 name, a bone-2 summary under 62ch, and a 44px round toggle whose chevron turns 180 degrees. Opening a row fills its knot crimson and re-stitches the sigil's silk; details list with crimson dash bullets. Under 560px the sigil drops to 48px and the spine tucks in to 1rem.

### Arsenal Strip (home)
The one crimson field on the home page: a crimson-deep gradient with a crimson-hi top-right bloom and 35% crimson-hi rules top and bottom. Inside, a two-column ledger (one column under 800px) of 64px sigils, Grenze names and warm-bone summaries, divided by dashed bone rules at 18%. Hover tilts the sigil, re-stitches its silk and nudges the arrow.

### Meta Lines
Small gold-hi lines that follow a heading: a spotlight's role and region, a world region's count, the explore dialog's italic region line, a folio's role and region with a map pin, an entry dialog's tags. They always come after the heading in source and on screen.

### The Silk Thread (signature)
A crimson stroke drawn by path length. The hero title's stitch drops onto the primary "Explore Pharloom" action; from there one spine (2.25px crimson-hi over a dashed gold ghost path) runs the whole home page, measured from live section heights, crossing at each section boundary and ending on the journal spool emblem, drawing in with scroll on a soft spring. The same thread runs the ascent timeline and lies across the footer's top seam inside the footer. There are no per-section dividers or separate gutter threads. The page transition is the same idea as a field: a crimson-deep curtain with a crimson-hi hem wiping away by clip-path (0.55s, cubic-bezier(0.76, 0, 0.24, 1)).

### Plates and Sigils (signature)
Original layered SVG landscapes (far, mid, near layers plus glow) seeded per region, drifting against each other on pointer and scroll; the hero has a dedicated narrow plate for phones. Sigils are authored SVG marks in a 200-unit frame: gold line, bone fill and one crimson silk stroke, optionally inside a medallion frame, the silk re-stitching on hover or open. Plates sit under warm-black gradient shades so text holds.

## Do's and Don'ts

### Do:
- **Do** keep the ground warm soot (#0c0908) with the woven grain overlay; tint every scrim the same warm black.
- **Do** express crimson as a thread: a drawn line, an underline, a bullet, a progress fill or an "on" state.
- **Do** use gold-line (28%) for interactive borders and gold-faint (12%) for resting dividers.
- **Do** set buttons, nav, labels and card names in Grenze; set reading in Alegreya Sans at 1.6 line-height and under 64ch.
- **Do** draw lines by path length and transition pages with the crimson curtain, on exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)) with 140, 240 and 480ms durations.
- **Do** honor reduced motion: every draw, parallax and curtain becomes an instant state.
- **Do** keep touch targets at 44px or more and disable hover lifts on touch screens.
- **Do** label sample content with the sample tag and keep the unofficial fan-site tag in the nav at every width.
- **Do** put meta lines (role, region, count, category) under the heading they describe, in bell-gold-hi.
- **Do** give every named thing (character, boss, arsenal entry) an authored sigil; keep Lucide icons for controls.
- **Do** let the home page carry one continuous thread from the primary action to the journal spool.

### Don't:
- **Don't** use pure black, neon glows, or any glow color other than crimson.
- **Don't** fill large surfaces with crimson beyond the single arsenal strip.
- **Don't** use gold as a button fill or a background field.
- **Don't** use hard, zero-blur offset shadows.
- **Don't** set small uppercase tracked labels or eyebrow lines above headings; the only tracked uppercase is the hero title lockup.
- **Don't** ship game screenshots, logos, key art or likenesses; imagery is original SVG.
- **Don't** use the tier colors outside the difficulty rating.
- **Don't** add per-section divider threads or a second margin thread beside the home spine.
- **Don't** represent archive entries with generic icon glyphs.
- **Don't** crop display headings with overflow:hidden; reveal masks use clip-path insets with room for the letterforms.
