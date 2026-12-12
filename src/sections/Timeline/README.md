# Timeline section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#timeline` |
| **Preview while building** | http://localhost:5173/?section=timeline |
| **Branch naming** | `section/timeline-<what-you-are-doing>` |

## What's here
**"The Heist Plan"**: a lamp-lit corkboard with five photo polaroids joined by red string.
Scrolling moves a camera from photo to photo: the focused photo "develops" to full colour,
the lamp light follows it, and a dark case file (the dossier) shows the details.
On wide screens a step list on the left fills up as you go; on phones the dossier is a
bottom sheet. People with "reduce motion" switched on get a plain list instead.

| File | What it does |
| --- | --- |
| `data/timelineData.js` | **Edit this.** The 5 milestones, their text, photos, positions, and the board decorations. |
| `Timeline.jsx` | Scroll → camera (eased pan + zoom), lamp/spotlight, step list. |
| `components/Polaroid.jsx` | One photo card on the board. |
| `components/Dossier.jsx` | The case file with the details and prev/next buttons. |
| `components/StringLayer.jsx` | Red string between the cards. |
| `components/BoardDecor.jsx` | Paper sheets, blueprint, sticky notes, pinned props. |
| `components/Props.jsx` | Prop drawings: mask, cash, keys, glasses… (original SVG art). |
| `components/TimelineList.jsx` | Reduced-motion list version. |
| `assets/` | The team's scene images, cropped for the polaroids + `CREDITS.md`. |
| `Timeline.css` | All styles (every class starts with `timeline-`). |

**Dates:** every date is `null` until the organisers confirm it; the site then shows
"Date classified" or "Announcement pending" instead of a guess.

**Never put challenge details here** (broken parts, failure scenarios, tests): the site is public.

**Shared file touched:** `index.html` loads the extra fonts (Caveat, Permanent Marker,
Playfair Display, Special Elite).

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `timeline-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
