---
name: Pau Segarra
description: A dark portfolio for backend engineering work.
colors:
  primary: "#bcf2dc"
  on-accent: "#14251e"
  surface: "#101518"
  surface-raised: "#171f23"
  surface-hover: "#1d282c"
  border: "#2e3b40"
  text: "#edf3f2"
  muted: "#a9b8ba"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "6rem"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  action:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  navigation:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  label:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  square: "0px"
spacing:
  action-gap: "0.75rem"
  text-gap: "1.25rem"
  section-heading-gap: "2rem"
  project-row-inset: "1.75rem"
  control-height: "2.75rem"
  container-max: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-accent}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0.6rem 0.85rem"
  button-primary-hover:
    backgroundColor: "{colors.text}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0.6rem 0.85rem"
  button-secondary-hover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary}"
  technology-tag:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.25rem 0.5rem"
  site-navigation:
    textColor: "{colors.muted}"
    typography: "{typography.navigation}"
  language-switcher:
    textColor: "{colors.text}"
    typography: "{typography.navigation}"
    rounded: "{rounded.square}"
  project-record:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.square}"
    padding: "1.75rem 0"
  featured-index:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.square}"
  contact-link:
    textColor: "{colors.text}"
    typography: "{typography.navigation}"
    rounded: "{rounded.square}"
    padding: "0.6rem 0.85rem"
---

# Design System: Pau Segarra

## Overview

**Creative North Star: "Atlas de conexiones"**

The portfolio lets hiring teams scan projects, identify the engineering involved, and open the work. Condensed headings mark the start of each subject. Aligned dividers carry the eye across names, descriptions, and technical detail.

Graphite surfaces run through the home, catalogue, and project pages. Mint marks actions and connections. Project illustrations and the profile photo retain their own colors within the dark frame.

**Key Characteristics**

- Graphite planes with thin, aligned dividers.
- Condensed headings paired with plain sans-serif body text.
- Mint cues for actions, focus, and the featured project routes.
- Square controls, metadata tags, and image frames.

## Colors

Cool neutrals carry the reading hierarchy. Mint is the single UI accent.

### Primary

- **Mint** (`primary`) fills the primary action and marks keyboard focus, active navigation, links, route nodes, and highlighted figures.
- **Dark green ink** (`on-accent`) is the foreground on mint fills and selected text.

### Neutral

- **Graphite** (`surface`) is the main page and list background.
- **Raised graphite** (`surface-raised`) groups the contact section, language options, tags, and code blocks.
- **Graphite hover** (`surface-hover`) highlights options within the raised language menu.
- **Slate rule** (`border`) draws dividers, image frames, and control edges.
- **Cool white** (`text`) carries headings, action labels, and current navigation.
- **Muted slate** (`muted`) carries descriptions, metadata, and idle navigation.

**The Mint Accent Rule.** Use mint for actions, current and focused states, and a few small signals such as markers or profile figures. Set long reading copy in muted slate.

## Typography

Barlow Semi Condensed at weight 600 gives page and project headings a compact profile. Geist carries copy, navigation, and metadata. Both fall back to sans-serif.

- Page titles scale from 3.5rem to 6rem. The home title uses a tighter line height (0.95), and its upper bound drops to 5rem at the intermediate breakpoint.
- Section headings scale from 2rem to 3rem. Project record titles scale from 1.5rem to 2rem. The frontmatter records the upper end of each fluid scale.
- Body copy sits at 1rem. Introductory copy runs to 60ch and section copy to 65ch. Project prose has more leading (1.75).
- Navigation and actions use 0.875rem, with actions at weight 600. Technology tags use 0.75rem in their supplied case. Language codes use that same size in uppercase.

**The Condensed Heading Rule.** Use Barlow Semi Condensed for headings and prominent figures. Keep navigation, prose, and metadata in Geist.

## Layout

Center the page within 72rem. The shared horizontal gutter scales from 1.25rem to 4rem, and section bands use 3rem to 6rem of vertical space. Home uses a wider introduction column beside featured routes, then compact heading columns paired with wider content. The catalogue aligns project name, summary, and features in rows. Detail pages frame the Markdown reading column with technical metadata alongside it.

- At 55rem and below, catalogue features move under the summary, and the home introduction tightens.
- At 43rem and below, the navigation moves under the brand and language control. Home and detail grids stack, project rows become single-column, and detail metadata moves below the article with a top divider. A Technologies link in the detail introduction jumps to that metadata.
- At 29rem and below, the profile photo moves above its text and the skills grid reduces from three columns to two.

## Elevation & Depth

The interface uses flat graphite planes with a subtle tonal step for the contact band, tags, code blocks, and language popup. Thin outlines define each boundary.

**The Flat Surfaces Rule.** Use tone and dividers for grouping and overlay edges. Keep interface surfaces free of drop shadows.

## Shapes

Square corners and 1px rules recur in controls, tags, media, and list rows. The featured project list links small diamond nodes with a vertical rule. Detail illustrations sit in a framed 3:2 area, and the profile photo has a square crop.

## Components

### Actions

A compact label and a small outline arrow form the button-style links. Targets are at least 2.75rem tall. The mint primary action links to featured work and turns cool white on hover. The bordered secondary action picks up a raised fill, mint label, and mint border on hover. Contact links use the same height and inset with a leading channel icon and a trailing arrow.

Interactive links and the language summary share a mint keyboard outline (2px, offset 4px) and brief color transitions (180ms). Pressed links dim slightly. Reduced-motion mode removes smooth scrolling and shortens transitions.

### Technology tags

Static metadata wraps across lines and retains the supplied letter case. Use muted text on raised graphite with a thin slate outline and square corners.

### Project records

Each row shares the page surface and ends with a divider. An arrow beside the project title signals that the row opens a writeup. The title turns mint on hover or focus, and keyboard focus outlines the whole row. The summary, technology tags, and square-marked features share the row at wide widths and reflow at the layout breakpoints.

### Navigation

The header puts the name on the left, section links in the center, and language selection on the right at wide widths. The About link reaches the profile on the home page. Inactive links are muted, and the current page pairs cool white text with a mint underline. The language switcher uses a native disclosure with a bordered panel and mint text for the current locale. Keep equivalent link labels and destinations in English and Spanish.

### Featured project routes

A vertical rule connects the row markers. Each row opens the project writeup directly. Hover or keyboard focus applies the raised fill and highlights the title, arrow, and corresponding node in mint. The node color transitions over 240ms.

## Do's and Don'ts

- **Do** Align project summaries and feature lists across records at wide widths.
- **Do** Give the full project row a visible keyboard focus outline.
- **Do** Frame project illustrations and the profile photo while retaining their original palette.
- **Don't** Add drop shadows to separate graphite interface surfaces.
- **Don't** Style static technology tags as interactive controls.
- **Don't** Add decorative accent fills to headings or reading areas.
