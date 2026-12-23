# Release preparation checks

Run: 2026-12-23 03:21:15 UTC. Local Codespaces evidence only; no individual cloud deployment is claimed.

Node: `v24.22.2`; Python: `Python 3.14.2`

| Check | Result |
| --- | --- |
| Root validation, syntax, tests, build and archive integrity | PASS |
| Astro download and wizard | PAUSED; security alerts remain open |
| fastapi-render dependency audit | PASS (no reported vulnerabilities) |
| fastapi-render /health | PASS (local Uvicorn HTTP) |
| flask-render dependency audit | PASS (no reported vulnerabilities) |
| flask-render /health | PASS (Flask test client) |
| streamlit-community-cloud dependency audit | REVIEW REQUIRED (findings or audit error) |
| streamlit-community-cloud AppTest | PASS |
| fastapi-docker dependency audit | PASS (no reported vulnerabilities) |
| fastapi-docker /health | PASS (local Uvicorn HTTP) |
| express-docker Docker build and health | PASS |
| fastapi-docker Docker build and health | PASS |
| README screenshots | NOT UPDATED (browser capture failed) |

Astro retains three GitHub moderate advisories / four npm moderate dependency findings from the previous audit. This preparation does not resolve those advisories. Download and recommendation are disabled. Review all failed, unrun and audit findings before public release.

## Follow-up checks

Run: 2026-12-23 03:29:15 UTC; Node `v22.24.0`.

- Root validation, syntax checks, 34 tests, build, both holds and 10 ZIP files: PASS.
- Streamlit: download and wizard paused, previous Pillow finding remains unresolved.
- README screenshots: PASS (10 actual Chromium captures).
- Docker and Python runtime results above remain historical Codespaces evidence, not cloud certification or full container scans.
