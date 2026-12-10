# Contributing guide

This guide is written for people who are new to Git, GitHub and React. Follow it step by step.

## The golden rules

1. **Never push directly to `main`.** Always work on a branch and open a pull request (PR).
2. **Stay inside your section folder** (`src/sections/<YourSection>/`). If you must change a shared file, say so in your PR.
3. **Prefix every CSS class with your section id**, e.g. `.faq-item` or `.team-card`, never just `.card`. Then your styles can't break someone else's section.
4. **Don't add npm packages** without asking the integration manager.
5. **Run `npm run check` before you open a PR.** If it fails on your machine, it will fail on GitHub too.
6. **No fake facts.** Use "TBA" for dates, prize amounts and anything else not officially confirmed.

---

## One-time setup

```bash
# 1. Download the repo
git clone https://github.com/abhi-dev99/hacksite.git
cd hacksite

# 2. Install libraries
npm install

# 3. Tell git who you are (use the email of your GitHub account)
git config user.name "Your Name"
git config user.email "you@example.com"
```

If you don't have write access to the repo yet, ask the integration manager to add you as a collaborator.

---

## Everyday workflow

### 1. Start from the latest `main`

```bash
git checkout main
git pull
```

### 2. Create a branch for your work

Use this naming pattern: `section/<section-id>-<short-description>`.

```bash
git checkout -b section/faq-accordion
```

Other prefixes: `fix/…` for bug fixes, `chore/…` for setup or tooling.

### 3. Build your section

```bash
npm run dev
```

Open `http://localhost:5173/?section=<your-section-id>` (e.g. `?section=faq`) to see just your section.

- Edit `src/sections/<YourSection>/<YourSection>.jsx` and its `.css` file.
- Delete the `<SectionPlaceholder … />` and write your own markup.
- Put images in `src/sections/<YourSection>/assets/` and import them:
  ```jsx
  import logo from "./assets/logo.png";
  <img src={logo} alt="Sponsor name" />;
  ```
- Put lists of content (FAQ questions, team members…) in a separate file, e.g. `src/sections/FAQ/data/faqData.js`, so the text is easy to update later.
- Check it at phone width: open browser DevTools (F12) and turn on the device toolbar.

### 4. Check, then commit

```bash
npm run check          # lint + build must pass
git add src/sections/FAQ
git commit -m "FAQ: add accordion with placeholder questions"
```

Make small commits with clear messages. Make sure you only `git add` your own files.

### 5. Push and open a pull request

```bash
git push -u origin section/faq-accordion
```

GitHub will print a link. Open it, or go to the repo page and click **"Compare & pull request"**. Then:

- Fill in the PR template. It's a short checklist.
- Wait for the **CI check** (✓ or ✗). It runs lint and build automatically.
- **Ignore a red ✗ from Vercel on your PR.** The repo is private and Vercel's free plan only builds the owner's commits, so previews of your PR are blocked. The **CI check** is what tells you your code is fine. To see your changes, run `npm run dev` locally. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

### 6. Review and merge

- The integration manager (or the code owner) reviews it.
- If changes are requested, keep committing on the **same branch** and push again. The PR updates automatically.
- Once it's approved and CI is green, **the repo owner (abhi-dev99) merges it**, using **"Create a merge commit"**.
  - **Don't merge it yourself, and don't use "Squash and merge" or "Rebase and merge".** Vercel only puts a commit on the live site if the owner is its author. A merge commit made by the owner is credited to him, so it deploys. Squash and rebase keep the PR author's name, so Vercel blocks them, even when the owner clicks the button.
  - If a deploy is blocked anyway, the owner can start it by hand from the Vercel dashboard. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

### 7. Clean up and start the next task

```bash
git checkout main
git pull
git branch -d section/faq-accordion
```

---

## Keeping your branch up to date

If `main` changed while you were working (other teams merged their work):

```bash
git checkout main
git pull
git checkout section/faq-accordion
git merge main
```

If everyone stays in their own folder, this almost never causes conflicts.

### If you get a merge conflict

Git marks the conflicting part of the file like this:

```
<<<<<<< HEAD
your version
=======
their version
>>>>>>> main
```

1. Keep the right code and delete the `<<<<<<<`, `=======` and `>>>>>>>` lines. VS Code shows buttons for this: "Accept Current / Incoming / Both".
2. Save, then run:
   ```bash
   git add <file>
   git commit
   ```
3. If you're unsure, **stop and ask** the integration manager. Don't force-push.

---

## Adding a brand-new section

Usually the integration manager does this. If you're asked to:

1. Copy an existing placeholder folder, e.g. `src/sections/FAQ`, and rename the folder, files and component.
2. Add one import and one line to `src/site/sections.js`:
   ```js
   import Gallery from "../sections/Gallery/Gallery";
   // …
   { id: "gallery", label: "Gallery", Component: Gallery },
   ```
3. The navbar link and `?section=gallery` preview appear automatically.

---

## Section checklist (what "done" looks like)

- [ ] Works at phone, tablet and desktop widths, with no sideways scrolling
- [ ] All classes prefixed with the section id
- [ ] Colours and fonts use the `var(--…)` tokens
- [ ] Images have `alt` text, and buttons and links work with the keyboard (Tab and Enter)
- [ ] Headings start at `<h2>`. The hero owns the page's only `<h1>`.
- [ ] Content that will change lives in a `data/` file, not hard-coded across the markup
- [ ] `npm run check` passes

## Getting help

Stuck for more than 30 minutes? Ask in the team group. Include what you tried and the error message, and a screenshot if you can.
