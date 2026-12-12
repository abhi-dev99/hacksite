# The Loot section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#prizes` |
| **Preview while building** | http://localhost:5173/?section=prizes |
| **Branch naming** | `section/prizes-<what-you-are-doing>` |

## What goes here
Prizes and rewards. Do not publish amounts until officially confirmed.

- Winner / runner-up / special categories
- Perks for all participants
- Certificates

## What's here
"The Loot" from the "ABOUT US" build (`TheLoot.jsx`). Styles come from `../About/AboutPage.css` (scoped under `.aboutpg`).
**Never publish prize amounts until they're confirmed.**

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `prizes-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
