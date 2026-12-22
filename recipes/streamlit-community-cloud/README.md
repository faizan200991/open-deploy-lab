# Streamlit on Community Cloud

## Local setup

```text
python -m pip install -r requirements.txt
python -m streamlit run app.py
```

## Deploy

Connect a GitHub repository in Community Cloud, select recipes/streamlit-community-cloud/app.py and review dependency detection and usage limits.

## Verification

Open the local URL and verify the chart renders.

Cloud deployment is not independently verified. Review provider terms and current dependency advisories before use. Never commit credentials.

## References

- https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/deploy
- https://docs.streamlit.io/deploy/streamlit-community-cloud/deploy-your-app/app-dependencies
