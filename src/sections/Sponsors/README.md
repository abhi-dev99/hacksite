# Partners section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#sponsors` |
| **Preview while building** | http://localhost:5173/?section=sponsors |
| **Branch naming** | `section/sponsors-<what-you-are-doing>` |

## What goes here
Sponsor and partner logos. Logos go in this folder's assets/ and are imported in the component.

- Logo grid grouped by tier
- "Become a sponsor" contact link
- Community partners

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `sponsors-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
