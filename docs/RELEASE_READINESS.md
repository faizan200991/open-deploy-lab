# Release readiness — v0.1.0 release candidate

## Verified in this review environment

- Root npm offline clean installation, schema validation, Node syntax checks, 30 automated tests and production build.
- 62 pre-rendered HTML pages and 12 recipe ZIPs; ZIP CRC and mandatory files checked.
- FastAPI `/health` responded locally using preinstalled Python 3.13.5, FastAPI 0.128.2 and Uvicorn 0.48.0. Not a clean dependency install or Render deployment.
- Ten desktop/mobile screenshot views rendered in Chromium using generated HTML/CSS; not HTTP end-to-end tests.
- Issue publisher dry-run exercised; no remote mutations.

## Public launch blockers / required maintainer checks

- npm registry DNS unavailable in the review environment. New npm recipes have manifests but no generated locks; original Express lock retained. Install and generate reviewed locks, run recipe builds and audits before recommending production use.
- Python dependency audits and clean recipe environments unavailable; Flask, Streamlit and Docker recipes not independently run. Docker unavailable. Both prior author smoke tests are retained as historical reports only.
- Chromium HTTP navigation blocked by administrator policy. Complete true browser smoke tests including clipboard/downloads and navigation on your machine. Security headers must be tested in hosting.
- Official documentation references included; selected Vercel, Cloudflare Pages, Firebase, Render and Streamlit configuration guidance checked, but not every reference, quota or dependency range independently verified. Pricing/commercial eligibility remains unknown. New recipes are intentionally marked unverified unless actual evidence exists.
- GitHub Actions workflow has not run; Vercel not deployed. No CI or live verification claims.

## Scope decisions

The uploaded archive contained only the earlier 2-recipe, 5-record preview. The later Claude build was not included. This revision retains the original static architecture rather than introducing unavailable dependencies; no TypeScript, React or Tailwind main site, and no ESLint. The wizard and generators are deliberately bounded, not general deployment automation. Backlog and issue forms included; publishing remains a maintainer action. Browser E2E, full automated recipe verification, complete provider pricing verification, npm CLI publication, exhaustive accessibility/performance testing and automated stale-evidence checking are not complete.

**Status:** suitable for local maintainer review and private CI testing, not independently certified production-ready. Complete the blocking checks in `docs/maintainer/SETUP.md` before public release.
Astro 7.5.3: Windows native compiler blocked by Application Control; four moderate dependency audit findings remain. Linux verification required.

## Current preparation

See [RECIPE_CHECKS.md](RECIPE_CHECKS.md) for the actual latest Codespaces checks. Astro is on security hold; it is not offered as a runnable download or wizard candidate. The website is already deployed at https://open-deploy-lab.vercel.app/.

Streamlit is also on a security hold following the reported Pillow CVE-2026-137940 finding; its source is retained for maintainers, but its ZIP and wizard recommendation are disabled. Neither hold resolves the underlying advisory. Historical deployment URLs and Git history may still contain previous examples.
