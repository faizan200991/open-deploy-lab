# React + Vite on Cloudflare Pages

## Local setup

```text
npm install
npm run build
npm run preview
```

## Deploy

For an existing Pages project use build npm run build and output dist; use the documented default SPA behavior or evaluate Workers for new projects.

## Verification

Open preview, click Count and test a direct /details route after hosting. Generate and commit a reviewed lockfile before CI or production.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://vite.dev/guide/static-deploy
