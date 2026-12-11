# Hackathon Website

The website for the hackathon organised by **MLSC VIT Pune** and **CCEW MLSC Pune** (event name TBA).

The site is **one page made of sections** (Hero, About, Challenges, Timeline, Prizes, Sponsors, Team, FAQ). **Each team owns one section folder**, so people rarely touch the same files and merging stays easy.

Built with **React + Vite**. Sections use plain CSS, and **Tailwind CSS 4** is also set up (the Tracks and FAQ sections use it).

---

## 🚀 Quick start

You need **Node.js 20.19 or newer**. Get the LTS version from https://nodejs.org.

```bash
git clone https://github.com/abhi-dev99/hacksite.git
cd hacksite
npm install
npm run dev
```

Open **http://localhost:5173/**. The page reloads by itself every time you save a file. Press `Ctrl + C` in the terminal to stop the server.

### Useful URLs while developing

| URL | Shows |
| --- | --- |
| `http://localhost:5173/` | The full website (starts with the vault intro) |
| `http://localhost:5173/?entered=1` | The full website, skipping the intro |
| `http://localhost:5173/?section=faq` | **Only your section**, so you don't have to scroll |
| `http://localhost:5173/?section` | A list of all sections |

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local dev server |
| `npm run check` | Lints and builds. **Run this before opening a pull request.** |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the final site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally |

---

## 🗂️ Project structure

```
hacksite/
├─ src/
│  ├─ sections/            ← 👋 YOU WORK HERE: one folder per section
│  │  ├─ Hero/             each one has: Hero.jsx, Hero.css, README.md
│  │  ├─ About/
│  │  ├─ Challenges/
│  │  ├─ Timeline/
│  │  ├─ Prizes/
│  │  ├─ Sponsors/
│  │  ├─ Team/
│  │  └─ FAQ/
│  │
│  ├─ site/                ← how the page is put together (integration manager)
│  │  ├─ sections.js       the ORDER of sections + navbar labels
│  │  ├─ Site.jsx          navbar + all sections + footer
│  │  └─ SectionPreview.jsx  the ?section=… preview page
│  ├─ components/          ← shared pieces: Navbar, Footer, placeholders
│  ├─ config/siteConfig.js ← event name, tagline, organisers
│  ├─ styles/tokens.css    ← shared colours, fonts, spacing
│  ├─ App.jsx              chooses full site vs. section preview
│  └─ main.jsx             starts React
├─ public/                 files served as-is (favicon)
├─ .github/                CI checks, PR template, code owners
├─ CONTRIBUTING.md         ⭐ how to contribute (read this!)
└─ docs/DEPLOYMENT.md      Vercel setup and preview links
```

### Who owns what

| Area | Owner | Notes |
| --- | --- | --- |
| `src/sections/<Name>/` | That section's team | Change freely |
| `src/site/`, `src/components/`, `src/styles/`, `src/config/` | Integration manager | Ask first, or explain in your PR |
| `package.json` (adding libraries) | Integration manager | Ask before `npm install <something>` |

Fill in the section owners here:

| Section | Owner(s) |
| --- | --- |
| Hero | _TBD_ |
| About | _TBD_ |
| Challenges | _TBD_ |
| Timeline | _TBD_ |
| Prizes | _TBD_ |
| Sponsors | _TBD_ |
| Team | _TBD_ |
| FAQ | _TBD_ |

---

## 🎨 Design basics

The theme is **Money Heist**: dark backgrounds, crimson red accents, off-white text. Use the shared variables from `src/styles/tokens.css` instead of hard-coding values:

```css
.faq-question {
  color: var(--c-text);
  border-bottom: 1px solid var(--c-border);
  font-family: var(--f-body);
}
.faq-question:hover {
  color: var(--c-red-accent);
}
```

| Variable | Use |
| --- | --- |
| `--c-bg`, `--c-bg-2` | Backgrounds |
| `--c-red`, `--c-red-accent` | Accent reds |
| `--c-text`, `--c-muted`, `--c-dim` | Main, secondary and label text |
| `--c-border` | Thin borders |
| `--f-display`, `--f-body`, `--f-mono` | Heading, paragraph and label fonts |
| `--maxw`, `--gutter`, `--nav-h` | Content width, side padding, navbar height |

---

## 🤝 Contributing

Read **[CONTRIBUTING.md](CONTRIBUTING.md)**. It covers the full workflow, from making a branch to opening a pull request and getting a preview link.

## 🌐 Deployment

The site deploys on **Vercel**. Every pull request gets a **preview link** to its own live version of the site, and merging into `main` updates the production site. The repo is **public** so this works for the whole team on Vercel's free plan: never commit passwords, keys or hackathon challenge material. See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.
