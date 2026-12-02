# physa — JPHPM OJS theme

Front-end theme for **Journal of Public Health and Preventive Medicine** (ISSN 3071-4265),
running on Open Journal Systems 3.5 (PKP).

A derivative of the OJS `default` theme (GPL v3), rebuilt around an editorial
"Nature/Cell" visual language: Newsreader serif headings, SFMono small caps for meta
labels, deep-navy `#16356a / #0b1b3c` surfaces, amber `#a5661c` accents.

## Install

Place the folder at `plugins/themes/physa/`, enable it in
*Settings → Website → Appearance → Theme*, then clear the template cache:

```bash
rm -rf cache/*
```

The stylesheets are LESS: OJS compiles `styles/index.less` on the fly, so no build
step is required on the server. If you edit styles locally, copy `styles/` into
`ojsroot/plugins/themes/physa/styles/` and run `lessc` to preview the result.

## Layout notes

- Two layouts are supported: with and without the sidebar. All sidebar-specific
  overrides live under a `.pkp_structure_content.has_sidebar` scope, so a journal
  that turns the sidebar off keeps the wide (side-by-side) layout.
- Breakpoints: ≥1200 (1160 container), 992–1199 (952 container), ≤991 stacked,
  ≤767 single column, ≤479 stacked cards.
- `grid-column` shorthand is never used in `physa.less`: OJS's server-side LESS
  compiler treats `1 / 2` as division. Always set `grid-column-start` and
  `grid-column-end` separately.

## Changelog

### 2.1.2.0
- Editorial masthead page (`/about/editorialMasthead`) re-set as a printed board page:
  a centred 880 px sheet, mono office colophon under the title, ruled mono section
  headings, two-column grid of entries (bold name, italic affiliation), ORCID badges
  kept, single column under 768 px. The `2025 –` term lines are hidden; the
  "View Editorial History" line is set in small caps mono.
- The office name / address / e-mail under the title come from a CSS `content` string
  (OJS exposes no field for them here) — edit `.page_masthead > h1:after` in
  `styles/physa.less` to change them.

### 2.1.1.0
- Homepage *Current Issue* drops the cover; the publication date sits inline to the
  right of the volume line.
- Archive covers lose their frames (no card, no inner box, no shadow); the grid runs
  five covers per row on desktop and two on phones.
- Footer restores the stock OJS/PKP brand mark on the bottom right, inverted for the
  dark footer, linking to *About → About this publishing system*.

### 2.1.0.0
- Footer credit added as a right-aligned element.

### 2.0.9.0
- Whole theme re-laid out for a narrow content column (sidebar enabled): stacked
  homepage, single-column table of contents, full-width article abstract with a
  two-column metadata block, reworked search page.

### 2.0.7.0
- Registration page: profile/login columns, and the `grid-column` division fix.

### 2.0.1.0 – 2.0.6.0
- Navigation dropdown fixes, announcement cards, type scale, homepage hero/About
  split, login and registration redesign.
