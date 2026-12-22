# FastAPI using Docker

## Local setup

```text
docker build -t fastapi-docker .
docker run --rm -p 127.0.0.1:8080:8080 fastapi-docker
```

## Deploy

Deploy on a managed or self-hosted container runtime; configure TLS, ingress, resource limits and updates. Do not expose the local example directly to the public internet.

## Verification

GET http://127.0.0.1:8080/health returns status ok; Docker image and runtime not tested here.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://docs.docker.com/
- https://docs.docker.com/engine/network/port-publishing/
