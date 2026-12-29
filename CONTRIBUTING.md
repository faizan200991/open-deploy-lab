# Contributing to OpenDeploy Lab

Choose a scoped issue or discuss a new contribution before starting. Please avoid duplicate work and unsolicited mass changes. The project values useful, reproducible additions over contribution counts.

## Quick start

Fork the repository, clone your fork and create a branch. Use Node.js 22.12 or newer within major 22.

```sh
npm ci
npm run validate:content
npm run lint
npm test
npm run build
```

Run `npm run dev` and open `http://127.0.0.1:4173/`. The commands work in Windows CMD and Unix shells. Recipe commands can differ; read the corresponding recipe README.

For Python recipes on Windows, see [environment variables and virtual environments in CMD and PowerShell](docs/WINDOWS_TROUBLESHOOTING.md).

## Add a recipe

1. Create an isolated directory under `recipes/` with a unique lowercase slug, runnable source, dependency manifest and README. Generate a lockfile for npm recipes where possible; do not fabricate it. Include only necessary files.
2. Copy an existing recipe JSON under `content/recipes/`, change its ID, fields, platform, install/run instructions, exact file paths and references. The platform title must exist in `content/platforms/`. Related troubleshooting IDs must exist.
3. Start with `verification: { "status": "unverified", "evidence": [] }`. Record local checks only after running them. Never claim a provider deployment from a local build.
4. Run validation and tests. Test the downloaded archive in a clean folder. Submit a focused PR.

## Add troubleshooting, platform or compatibility data

Copy a record from the appropriate `content/` folder. Use a unique slug and a real date. Cite authoritative HTTPS references. Error text that was not captured must be labeled illustrative. Record exact version constraints, limitations and safe remedies. Platform pricing is not guaranteed; cite current official terms and avoid unsupported free-tier claims.

## Verification evidence

A verified recipe needs an evidence item matching the status, with type, date (`YYYY-MM-DD`), runtime, command and `result: "passed"`. CI/live claims also require an HTTPS reference. Include environment, dependency lock reference, commit, output and limitations when available. A build is not a runtime check. Redact secrets and private identifiers. Maintainers independently review evidence; schema validation is not proof.

To validate explicit local evidence and produce a JSON report, create a JSON file with a `recipe` ID, `status: "local-verified"` and a non-empty `evidence` array, then run `npm run verify -- <report.json>`. Each evidence item must have `type: "local-verified"`, a real `YYYY-MM-DD` date, non-empty `runtime` and `command`, and `result: "passed"`. The utility reports the supplied command as evidence; it never executes it or updates catalog records.

## Pull requests

Describe motivation, actual changes, commands run and results, skipped checks, references and screenshots for visual changes. Keep changes small. Do not add credentials, copied proprietary code, fake logs or artificial engagement. Follow the code of conduct and use private security reporting for vulnerabilities.
