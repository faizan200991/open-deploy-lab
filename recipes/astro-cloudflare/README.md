# Astro static site on Cloudflare Pages

## Local setup

```text
npm install
npm run build
npm run preview
```

## Deploy

Existing Pages project: build npm run build, output dist. New projects should assess Workers guidance.

## Verification

Open generated static page; review runtime and dependency advisory requirements before deployment.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://docs.astro.build/en/guides/deploy/cloudflare/
