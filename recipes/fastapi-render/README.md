# FastAPI on Render

## Local setup

```text
python -m pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

## Deploy

Render web service: build pip install -r requirements.txt, start uvicorn app:app --host 0.0.0.0 --port $PORT, health /health.

## Verification

GET /health and /docs; expect JSON status ok and API documentation.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://render.com/docs/deploy-fastapi
- https://render.com/docs/web-services
