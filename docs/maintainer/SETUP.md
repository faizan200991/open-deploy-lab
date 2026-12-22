# Maintainer setup — Windows CMD

The repository `faizan200991/open-deploy-lab` and project #6 are already configured privately. Do not recreate them. Verify labels and milestones before publishing issues. No remote changes were made during this revision.

## Local validation

Extract the source directory under Downloads and open CMD:

```cmd
cd /d "%USERPROFILE%\Downloads\open-deploy-lab"
node -v
npm ci
npm run validate:content
npm run lint
npm test
npm run build
npm run dev
```

Use supported Node 22 (at least 22.12). Open http://127.0.0.1:4173/ and test all navigation, filters, theme, copy/download, wizard and generator controls. Stop with Ctrl+C. The main project uses JavaScript syntax checks, not ESLint/TypeScript.

## Recipe verification before public launch

For each npm recipe with no lockfile, run `npm install` in that recipe directory, review the resulting lockfile, run `npm audit`, then the documented build/start checks. For npm recipes with locks use `npm ci`. For Python recipes create a virtual environment, install requirements, run `pip check` and audit with an appropriate current audit tool. Review and lock resolved versions. Docker checks need Docker; build and run each container on a non-production machine. Record evidence only for actual tests. Review advisories and address high/critical findings before publication; review all other findings individually.

## GitHub push (after local review)

Confirm the remote is still empty:

```cmd
 gh repo view faizan200991/open-deploy-lab --json isEmpty,visibility
```

If empty and the extracted folder has no Git history:

```cmd
git init -b main
git remote add origin https://github.com/faizan200991/open-deploy-lab.git
git add .
git status
git diff --cached --stat
```

Inspect staged content and scan for secrets before committing. Then:

```cmd
git commit -m "feat: initial OpenDeploy Lab release candidate"
git push -u origin main
gh run list -R faizan200991/open-deploy-lab --branch main --limit 5
```

If the remote is not empty, do not force push; clone and reconcile first.

## Vercel

Use a private preview first. Import the repository, select Other, build command `npm run build`, output directory `dist`. The root `vercel.json` contains matching settings and security headers. Once the actual production HTTPS origin is known, configure `SITE_URL` in Vercel production environment and rebuild; this adds canonical URLs and sitemap. Do not add a guessed domain. Verify routes, 404, files, headers, browser console and sitemap. Set repository homepage only after deployment succeeds.

## Issues

Preview selected candidates:

```cmd
node scripts/publish-issues.mjs --repo faizan200991/open-deploy-lab --limit 20
```

Review `docs/maintainer/issues.json`, especially issues overlapping with your fixes. When ready, add `--apply` explicitly. The script requires a nonempty correct repository, skips exact title duplicates, uses the configured labels/milestones, stops on error and defaults to dry-run. To select one, use `--id ODL-01`. It does not set project custom fields; the project auto-add workflow should collect new open issues; verify and set fields as needed. Initially publish a manageable reviewed batch, not all issues solely to inflate activity.

## Public release

After clean local and hosted verification, enable main branch rules with the real CI check name. Review license, security, secret scanning and private vulnerability reporting. Make repository and project public only when ready; publish a release for a tested commit, update homepage and submit sitemap to Search Console. Do not claim CI or live verification until evidence exists.
