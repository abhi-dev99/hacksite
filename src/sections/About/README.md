# About the Operation section

| | |
|---|---|
| **Owner(s)** | _add your name + GitHub username_ |
| **Anchor** | `#about` |
| **Preview while building** | http://localhost:5173/?section=about |
| **Branch naming** | `section/about-<what-you-are-doing>` |

## What goes here
What the hackathon is, who it's for and why it exists: reverse engineering + AI agents fixing intentionally broken repositories.

- Short mission statement
- What participants will build (AI agents that find and fix broken repos)
- Who can participate / team size (once decided)
- The two organising communities

## What's here
From the "ABOUT US" build. A bundle of cash hangs on a red string; **click to reveal** drops it and shows the About content (it stays revealed for the browser session; add `?replay=1` to see the cash again).

| File | What it does |
| --- | --- |
| `About.jsx` | Switches between the cash curtain and the content. |
| `components/CashReveal.jsx` | The hanging cash + "Click to reveal". |
| `components/AboutOperation.jsx` | "About Us" header, the briefing, what participants build, the two communities. |
| `AboutPage.css` | Styles shared with **Prizes** and **Team**, all scoped under `.aboutpg`. |

Community logos: put them in `/public` and set `logoPath` in `AboutOperation.jsx`; until then a text badge shows.

## Rules for this folder
- Everything for this section lives **inside this folder** (component, CSS, images in `assets/`, data in `data/`).
- Prefix every CSS class with `about-` so styles can't leak into other sections.
- Use the shared colours/fonts from `src/styles/tokens.css` (e.g. `var(--c-red)`).
- Don't use placeholder text that looks like a real announcement (dates, prize amounts).
