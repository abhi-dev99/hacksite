# Deployment on Vercel

The goal is for every pull request to get its own **preview link**, so the team can see changes live before they're merged. Merging to `main` then updates the **production** site.

This project is a standard Vite app, and Vercel detects it automatically. No `vercel.json` is needed.

## ⚠️ Read first: the free plan and team repos

Vercel's free **Hobby** plan is built for one person, so check this before setting it up. According to [Vercel's Git docs](https://vercel.com/docs/git):

| Repo setup | Teammates' PRs get preview links? |
| --- | --- |
| **Private** repo, personal GitHub account | ❌ No. Commits by anyone other than the Vercel account owner are blocked. |
| **Private** repo owned by a GitHub **organization** | ❌ Hobby can't deploy it at all |
| **Public** repo | Different rules apply. PRs from **forks** need the owner to click an "authorize" link that Vercel posts on the PR. Pushes by direct collaborators aren't clearly documented, so **test it once** with a teammate's PR. |
| Vercel **Pro** team | ✅ Yes. Each commit author becomes a team member (paid seat). |

**Recommendation for this project:**

- **Make the GitHub repo public.** It's a public event website anyway.
- Connect it to Vercel under the repo owner's account.
- Test with one teammate's PR before relying on it. If their previews are blocked, the fallback is in step 5.

> Note: commits containing extra `Co-authored-by:` lines, such as those added by AI coding tools, have been reported to trigger the same "author doesn't have access" block on Hobby. Keep commit authors simple.

---

## Setup (one time, done by the repo owner)

1. **Sign in to Vercel.** Go to https://vercel.com and sign up or log in **with the GitHub account that owns the repo**.

2. **Import the repo.** Click **Add New… → Project** and pick `hacksite`. If it isn't listed, click "Adjust GitHub App Permissions" and grant access to that repo.

3. **Check the settings.** Vercel fills these in automatically:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`

4. **Deploy.** Click **Deploy**. In about a minute you get a production URL like `hacksite-xxxx.vercel.app`. Add it to the repo's "About" box on GitHub.

5. **Test a preview.** Have a teammate open a small PR, then check the PR on GitHub:
   - ✅ A **Vercel bot comment** with a "Visit Preview" link appears. You're done.
   - ❌ It says the deployment was **blocked**. You have three options:
     - make the repo public, if it isn't already
     - start a Pro trial
     - fall back to having the owner trigger preview builds manually: in the Vercel dashboard, use **Deployments → Create Deployment**, then pick the branch

## How it works day to day

| Action | Result |
| --- | --- |
| Open or update a PR | Vercel builds a **preview** at a unique URL and comments it on the PR |
| Merge into `main` | Vercel rebuilds the **production** site |
| Build fails | The Vercel check on the PR shows ✗. Click "Details" to see the log. |

GitHub Actions (`.github/workflows/ci.yml`) also runs lint and build on every PR, separately from Vercel. That means even PRs without a preview get checked.

## Recommended GitHub settings (repo owner)

On **Settings → Branches → Add branch ruleset** (or "branch protection rule") for `main`:

- ✅ Require a pull request before merging, with at least **1 approval**
- ✅ Require status checks to pass, and select **CI / check**
- ✅ Block force pushes

Also:

- On **Settings → General → Pull Requests**, allow only **"Squash merging"**. This gives one clean commit per PR.
- Edit `.github/CODEOWNERS` with real GitHub usernames, so the right person is auto-requested for review.
- Under **Settings → Collaborators**, add team members with **Write** access.
