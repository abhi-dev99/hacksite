# Deployment on Vercel

The site deploys from the repo owner's (**abhi-dev99**) personal Vercel account. Merging into `main` updates the **production** site.

This project is a standard Vite app, and Vercel detects it automatically. No `vercel.json` is needed.

## ⚠️ Current setup: private repo, owner merges

The repo is **private** and Vercel is on the free **Hobby** plan. On that plan, Vercel only builds commits **written by the Vercel account owner**. Who clicks the merge button doesn't matter; the commit's author does.

| What happens | Deploys? |
| --- | --- |
| A teammate opens or updates a PR (preview build) | ❌ Blocked. Ignore the red Vercel ✗ on PRs; the **CI check** is what matters. |
| The **owner** merges with **"Create a merge commit"** | ✅ Yes. The merge commit is the owner's, so production updates. |
| The owner merges with **"Squash and merge"** or **"Rebase and merge"** | ❌ Blocked. Both keep the PR author's name on the commit. |
| A collaborator merges a PR, or pushes straight to `main` | ❌ Blocked. The commit is theirs. |

**So the rules are:**

- **Only the owner merges PRs, and always with "Create a merge commit".**
- Teammates check their work with `npm run dev` locally. There are no preview links on PRs.
- A commit containing an extra `Co-authored-by:` line from someone who isn't the owner, such as one added by an AI coding tool, may be blocked too. This doesn't matter when the owner merges with a merge commit, because Vercel deploys the merge commit itself.

### If a deploy is blocked anyway

The owner can start it by hand: in the Vercel dashboard, open the project, go to **Deployments**, and either **Redeploy** the latest one or use **Create Deployment** and pick `main`. Vercel treats it as the owner's action.

### Want preview links for everyone?

Two ways to lift the limit:

- **Make the GitHub repo public** (Settings → General → Danger Zone → Change visibility). Vercel's author check works differently for public repos. It's a public event website anyway. Test it once with a teammate's PR.
- **Upgrade the owner's Vercel account to Pro** (paid) and add teammates as members.

If either is done, the "owner merges" rule can be relaxed, and this file should be updated.

---

## Setup (one time, done by the repo owner)

1. **Sign in to Vercel.** Go to https://vercel.com and sign up or log in **with the GitHub account that owns the repo**. Collaborators can't connect someone else's repo.

2. **Import the repo.** Click **Add New… → Project** and pick `hacksite`. If it isn't listed, click "Adjust GitHub App Permissions" and grant access to that repo.

3. **Check the settings.** Vercel fills these in automatically:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`

4. **Deploy.** Click **Deploy**. In about a minute you get a production URL like `hacksite-xxxx.vercel.app`. Add it to the repo's "About" box on GitHub.

## How it works day to day

| Action | Result |
| --- | --- |
| Open or update a PR | GitHub Actions runs **CI / check** (lint + build). Vercel's preview is blocked (see above). |
| Owner merges with "Create a merge commit" | Vercel rebuilds the **production** site |
| Vercel build fails | The Vercel check on that commit shows ✗. The owner can click "Details" to see the log. |

GitHub Actions (`.github/workflows/ci.yml`) runs lint and build on every PR and every push to `main`, separately from Vercel. A green **check** means the code lints and builds, which is the same build Vercel runs.

> The repo uses **SHA-256 commit IDs** (64 characters long instead of the usual 40). That's why CI checks out the code with plain `git clone` instead of `actions/checkout`, which can't fetch SHA-256 commits. Don't switch it back.

## Recommended GitHub settings (repo owner)

On **Settings → Branches → Add branch ruleset** (or "branch protection rule") for `main`:

- ✅ Require a pull request before merging, with at least **1 approval**
- ✅ Require status checks to pass, and select **CI / check**
- ✅ Block force pushes

Also:

- On **Settings → General → Pull Requests**, allow **"merge commits"** and turn off "squash merging" and "rebase merging". Squashed or rebased commits keep the PR author's name, so Vercel won't deploy them.
- Edit `.github/CODEOWNERS` with real GitHub usernames, so the right person is auto-requested for review.
- Under **Settings → Collaborators**, add team members with **Write** access.
