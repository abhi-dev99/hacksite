# The Crew section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#team` |
| **Preview while building** | http://localhost:5173/?section=team |
| **Branch naming** | `section/team-<what-you-are-doing>` |

## What goes here
The organising team from both communities.

- Photo, name, role for each member
- Grouped by community or by role
- Social links (optional)

## What's here
"The Crew" from the "ABOUT US" build (`TheCrew.jsx`) plus the "Every heist needs a crew" call to action.
Member names, roles, photos and links: **`data/crew.js`** (still placeholders). Styles come from `../About/AboutPage.css` (scoped under `.aboutpg`).

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `team-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
