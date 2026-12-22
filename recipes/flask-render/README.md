# Flask API on Render

## Local setup

```text
python -m venv .venv
# Activate the environment, then:
python -m pip install -r requirements.txt
gunicorn app:app --bind 0.0.0.0:3000
```

## Deploy

Render web service: root recipes/flask-render, build pip install -r requirements.txt, start gunicorn app:app --bind 0.0.0.0:$PORT. Gunicorn requires Unix/WSL.

## Verification

GET /health should return {"status":"ok"}. Prior preview reports a local check; not independently rerun in this revision.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://render.com/docs/deploy-flask
- https://render.com/docs/web-services
