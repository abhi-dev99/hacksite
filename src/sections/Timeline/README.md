# Timeline section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#timeline` |
| **Preview while building** | http://localhost:5173/?section=timeline |
| **Branch naming** | `section/timeline-<what-you-are-doing>` |

## What goes here
The event schedule, phase by phase. Dates are not finalised: use "TBA" placeholders.

- Each phase: name, short description, date/time (TBA)
- Keep event data in a separate data file in this folder (e.g. `data/timelineData.js`)
- Optional countdown to the start date (only once a date is confirmed)

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `timeline-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
