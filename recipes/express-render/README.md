# Express API on Render

## Local setup

```text
npm ci
npm start
```

## Deploy

Render web service: root recipes/express-render, build npm ci, start npm start, health check /health.

## Verification

GET /health should return {"status":"ok"}. Prior preview reports a local check; not independently rerun in this revision.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://render.com/docs/deploy-node-express-app
- https://render.com/docs/web-services
