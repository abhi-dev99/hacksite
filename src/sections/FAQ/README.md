# Intel / FAQ section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#faq` |
| **Preview while building** | http://localhost:5173/?section=faq |
| **Branch naming** | `section/faq-<what-you-are-doing>` |

## What goes here
Frequently asked questions. Use accessible expand/collapse (a `<button>` with `aria-expanded`, or `<details>`/`<summary>`).

- Eligibility, team size, cost
- What to bring / prerequisites
- Contact for other questions

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `faq-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
