<div align="center">
  <h1>OpenDeploy Lab</h1>
  <p><strong>Build anywhere. Deploy with confidence.</strong></p>
  <p>Open-source deployment recipes, troubleshooting, compatibility references and verification evidence.</p>
  <p><a href="https://open-deploy-lab.vercel.app/">Live website</a> · <a href="LICENSE">MIT License</a> · <a href="CONTRIBUTING.md">Contribute</a> · <a href="ROADMAP.md">Roadmap</a> · <a href="docs/RELEASE_READINESS.md">Release readiness</a></p>
</div>

![OpenDeploy Lab homepage](docs/screenshots/homepage.png)

## Why OpenDeploy Lab?

Generating an application and deploying it reliably are different problems. OpenDeploy Lab collects independent examples, provider configuration notes and practical troubleshooting records in a structured, searchable catalog. Contributions can be small: a corrected reference, a reproducible error, a verified environment or a new runnable example.

**Current status:** v0.1.0 early-release catalog; the website is deployed. Individual recipe verification is ongoing. The catalog contains 12 recipe records (10 downloadable; Astro and Streamlit downloads paused), 20 troubleshooting records, 9 platform profiles and 10 compatibility records. Verification is explicitly scoped; most examples still need independent builds and dependency audits. See the [implementation report](docs/IMPLEMENTATION_REPORT.md).

## Features

| Module | Purpose |
| --- | --- |
| Recipe library | Filter by framework, provider, deployment type and verification status; download source archives |
| Troubleshooting | Search errors, root causes, reproducible scenarios and safe solutions |
| Compatibility | Review bounded, sourced compatibility observations |
| Platforms | Review deployment types, limitations and official references |
| Wizard | Rule-based recipe candidates with explicit limitations |
| Configuration tools | Generate Vercel JSON, Netlify TOML, Dockerfiles, GitHub Actions CI and environment templates locally |
| CLI | List, search, inspect, download and validate catalog records |
| Public JSON | Versioned machine-readable data for external tools |

## Interface previews

<table>
<tr><td width="50%"><img src="docs/screenshots/recipe-library.png" alt="Recipe library" width="100%"><br>Recipe library</td><td width="50%"><img src="docs/screenshots/recipe-details.png" alt="Recipe detail" width="100%"><br>Recipe details</td></tr>
<tr><td><img src="docs/screenshots/troubleshooting.png" alt="Troubleshooting library" width="100%"><br>Troubleshooting</td><td><img src="docs/screenshots/compatibility.png" alt="Compatibility catalog" width="100%"><br>Compatibility</td></tr>
<tr><td><img src="docs/screenshots/deployment-wizard.png" alt="Deployment wizard" width="100%"><br>Deployment wizard</td><td><img src="docs/screenshots/configuration-generator.png" alt="Configuration generator" width="100%"><br>Configuration generator</td></tr>
</table>

Screenshots are captured from the local generated website in Chromium via Playwright. They are not evidence of individual cloud recipe deployments. [Dark mode](docs/screenshots/dark-mode.png) · [Mobile](docs/screenshots/mobile-view.png) · [Platform profiles](docs/screenshots/platforms.png).

![Platform catalog](docs/screenshots/platforms.png)

## Quick start

Requires Node.js 22.12 or newer in the Node 22 series. The catalog has no npm runtime dependencies.

```sh
npm ci
npm run validate:content
npm run lint
npm test
npm run build
npm run dev
```

Open `http://127.0.0.1:4173/`. The server serves generated files; rebuild after edits. The `lint` script checks JavaScript syntax; it is not ESLint. The root project is a dependency-free static generator, not React/Vite/Tailwind. React and Vite are used in the corresponding recipe examples.

## Initial recipes

- React + Vite: Vercel, Netlify, Cloudflare Pages and Firebase Hosting
- Next.js: Vercel
- Astro: Cloudflare Pages (security hold; download and recommendation disabled)
- Express, Flask and FastAPI: Render
- Streamlit: Community Cloud (security hold; download and recommendation disabled)
- Express and FastAPI: Docker

Each recipe contains source, installation and deployment instructions, references and verification information. Dependency lockfiles are included in npm recipe downloads where present. No live cloud verification of the individual recipes is claimed.

## CLI

```sh
node bin/opendeploy.mjs list
node bin/opendeploy.mjs list --platform Render
node bin/opendeploy.mjs search react
node bin/opendeploy.mjs search react --json
node bin/opendeploy.mjs recipe fastapi-render
node bin/opendeploy.mjs download fastapi-render
node bin/opendeploy.mjs troubleshoot ERESOLVE
node bin/opendeploy.mjs validate
npm run --silent report:stale -- --days 180
```

`list`, `search` and `troubleshoot` accept `--json`, which prints an array of `id` and `title` records, or `[]` when nothing matches.
Downloads create a ZIP in the current directory without overwriting existing files or executing code. No npm package has been published.
The stale-record report prints JSON; `--days` sets its age threshold and optional `--as-of YYYY-MM-DD` selects the comparison date.

## Architecture and data

```text
content/        JSON catalog and evidence
recipes/        Independent example projects
assets/         Browser UI and pure logic
scripts/        Validation, static build, ZIP generation and maintainer tools
bin/            Local CLI
tests/         Node test suite
.github/        CI, issue forms and contribution workflows
docs/          Documentation, screenshots and issue backlog
```

[Architecture overview](docs/architecture/OVERVIEW.md). Static JSON endpoints are under `/api/v1/` after building. Set `SITE_URL` to a verified HTTPS origin during the production build to generate canonical URLs and sitemap.

## Verify catalog downloads

Each build writes `dist/SHA256SUMS.txt`, a SHA-256 manifest for every public JSON file and recipe ZIP archive. Download the manifest and the files it lists, preserving their paths relative to `dist`, then verify them from the directory containing the manifest:

```sh
sha256sum --check SHA256SUMS.txt
```

On macOS, use `shasum -a 256 -c SHA256SUMS.txt`. To regenerate the manifest and artifacts locally, run `npm run build`.

## Verification policy

A local build is not a deployed cloud service. A passing schema validation is not proof that a claim is true. Statuses distinguish unverified, documentation checked, local verified, CI verified and live verified. Previous author-reported evidence is separately labeled. See [contribution rules](CONTRIBUTING.md) for evidence requirements.

## Contribute

Choose an issue or propose a specific addition. New recipes and content records are independently scoped. Read [CONTRIBUTING.md](CONTRIBUTING.md), run validation and tests and submit a focused pull request with actual results and limitations. Maintainers should review the proposed backlog before publishing issues.

## Security and license

See [SECURITY.md](SECURITY.md) for responsible reporting. Example dependencies need individual security review. The project is released under the [MIT license](LICENSE).

Maintainer: Zikrullah Faizan.
