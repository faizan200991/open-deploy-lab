# React + Vite on Firebase Hosting

## Local setup

```text
npm install
npm run build
npm run preview
```

## Deploy

Install Firebase CLI from official documentation, authenticate, select your own project, build, then firebase deploy --only hosting --project YOUR_PROJECT_ID. Review plan limits first.

## Verification

Open preview, click Count and test a direct /details route after hosting. Generate and commit a reviewed lockfile before CI or production.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://firebase.google.com/docs/hosting/full-config
- https://vite.dev/guide/static-deploy
