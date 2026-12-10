# Timeline section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#timeline` |
| **Preview while building** | http://localhost:5173/?section=timeline |
| **Branch naming** | `section/timeline-<what-you-are-doing>` |

## What's here
The schedule as a **heist planning wall**: a lamp-lit corkboard with event cards
(polaroids, case files, newspaper clippings) joined by red string, plus paper sheets
and pinned props. Scrolling moves a camera from card to card and draws the string.
People with "reduce motion" switched on get a plain grid of the same cards.

| File | What it does |
| --- | --- |
| `data/timelineData.js` | **Edit this.** Events (dates stay "TBA"), card positions, decorations. |
| `Timeline.jsx` | Scroll → camera (pan + zoom, eased), bottom step bar. |
| `components/BoardCard.jsx` | One event card + its sticky note of details. |
| `components/SceneArt.jsx` | Drawn "photos" for each event (original SVG art). |
| `components/Props.jsx` | Pinned props: mask, coverall, cash, radio… (original SVG art). |
| `components/BoardDecor.jsx` | Paper sheets, scraps, blueprint, map, sticky notes. |
| `components/Threads.jsx` | Red string between cards. |
| `components/TimelineList.jsx` | Reduced-motion grid version. |
| `Timeline.css` | All styles (every class starts with `timeline-`). |

**Real photos:** put them in `assets/` or `public/photos/` and set `image` on the event.
Only use photos the team owns: no screenshots from the series (the site is public).

**Shared file touched:** `index.html` loads the extra fonts (Caveat, Permanent Marker,
Playfair Display, Special Elite).

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `timeline-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
