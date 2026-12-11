# Deployment on Vercel

Every pull request gets its own **preview link**, so the team can see changes live before they're merged. Merging into `main` updates the **production** site.

The site deploys from the repo owner's (**abhi-dev99**) personal Vercel account, on the free **Hobby** plan. This project is a standard Vite app, and Vercel detects it automatically. No `vercel.json` is needed.

## Why the repo is public

On the Hobby plan, Vercel treats private and public repos differently:

| Repo setup | Teammates' commits deploy? |
| --- | --- |
| **Private** repo, personal GitHub account | ❌ No. Only commits written by the Vercel account owner deploy. Everyone else's PRs and merges are blocked. |
| **Public** repo (our setup) | ✅ Yes. Vercel's own message: "Collaboration is free for open source and public repositories." |
| Vercel **Pro** team | ✅ Yes, but it's paid (one seat per commit author). |

That's why `hacksite` is **public**. It's a public event website anyway.

**Because the repo is public, anyone can read it.** So:

- Never commit passwords, API keys, tokens or `.env` files. `.env` is already in `.gitignore`.
- Keep hackathon **challenge material** (the broken repos, answers, judging notes) out of this repo. It belongs somewhere private.
- Your commit email is visible to everyone. To hide it, see [Keeping your email private](#keeping-your-email-private).

---

## How it works day to day

| Action | Result |
| --- | --- |
| Open or update a PR | Vercel builds a **preview** at a unique URL and comments it on the PR. GitHub Actions runs **CI / check** (lint + build). |
| Merge into `main` | Vercel rebuilds the **production** site |
| Build fails | The Vercel check on the PR shows ✗. Click **Details** to see the log. |

GitHub Actions (`.github/workflows/ci.yml`) runs lint and build on every PR and every push to `main`, separately from Vercel. A green **check** means the code lints and builds, which is the same build Vercel runs.

> The repo uses **SHA-256 commit IDs** (64 characters long instead of the usual 40). That's why CI checks out the code with plain `git clone` instead of `actions/checkout`, which can't fetch SHA-256 commits. Don't switch it back.

### PRs from forks

Team members push branches to this repo directly, so their previews just work. If someone **outside the team** opens a PR from a **fork**, Vercel won't build it until the owner clicks the **"Authorize"** link Vercel posts on that PR. Only authorize PRs you've looked at.

## Troubleshooting

**Vercel says the deployment was "blocked" / the author "is not a member of the team":**

1. Check the repo is still **public** (repo page, next to the name).
2. If it is, look at the commit. Commits with an extra `Co-authored-by:` line from someone outside the team (some AI coding tools add one) have been reported to trigger this block. Leave that line out of commit messages.
3. As a fallback, the owner can start the build by hand: in the Vercel dashboard, open the project, go to **Deployments**, and use **Create Deployment** (pick the branch) or **Redeploy**.

**Vercel ✗ but CI ✓:** open **Details** on the Vercel check. It's usually a setting in the Vercel project (see step 3 below) rather than the code.

---

## Setup (one time, done by the repo owner)

1. **Make the repo public:** on GitHub, go to **Settings → General → Danger Zone → Change visibility**.

2. **Sign in to Vercel.** Go to https://vercel.com and sign up or log in **with the GitHub account that owns the repo**. Collaborators can't connect someone else's repo.

3. **Import the repo.** Click **Add New… → Project** and pick `hacksite`. If it isn't listed, click "Adjust GitHub App Permissions" and grant access to that repo. Vercel fills in the settings automatically:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`

4. **Deploy.** Click **Deploy**. In about a minute you get a production URL like `hacksite-xxxx.vercel.app`. Add it to the repo's "About" box on GitHub.

5. **Test a preview.** Have a teammate open a small PR. A **Vercel bot comment** with a "Visit Preview" link should appear. If it says **blocked**, see [Troubleshooting](#troubleshooting).

## Recommended GitHub settings (repo owner)

On **Settings → Branches → Add branch ruleset** (or "branch protection rule") for `main`:

- ✅ Require a pull request before merging, with at least **1 approval**
- ✅ Require status checks to pass, and select **CI / check**
- ✅ Block force pushes

Also:

- On **Settings → General → Pull Requests**, allow only **"Squash merging"**. This gives one clean commit per PR.
- Edit `.github/CODEOWNERS` with real GitHub usernames, so the right person is auto-requested for review.
- Under **Settings → Collaborators**, add team members with **Write** access.

## Keeping your email private

Every commit records the author's email, and on a public repo anyone can see it. To use GitHub's private address instead:

1. On GitHub, go to **Settings → Emails**. Tick **"Keep my email addresses private"** and **"Block command line pushes that expose my email"**. Copy the address shown there; it ends in `@users.noreply.github.com`.
2. In your `hacksite` folder, run:
   ```bash
   git config user.email "<the noreply address GitHub shows you>"
   ```

This only affects new commits. Older commits keep the email they were made with.
