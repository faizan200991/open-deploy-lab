# Troubleshooting Python recipes on Windows

Use the commands for your current shell. The examples assume an interactive
terminal in a fresh copy of [FastAPI on Render](../recipes/fastapi-render/README.md),
alongside `requirements.txt` and `app.py`. They use a local port as a sample
setting. Keep credentials out of commands, screenshots and issue reports.

**Verification status** — The Windows commands below have not been run on
Windows. They describe local setup only. They do not change a hosted service.

## The app cannot see an environment variable

Set the variable in the same terminal that will start the app. Restart a
running app after changing its environment. The check prints only whether
the variable reached Python.

**Command Prompt (CMD)** uses `set` and reads the port with `%PORT%`.

```bat
set "PORT=8000"
python -c "import os; print(bool(os.getenv('PORT')))"
```

**PowerShell** uses the environment provider. A regular variable such as
`$PORT` is local to PowerShell and does not set the child process environment.

```powershell
$env:PORT = '8000'
python -c "import os; print(bool(os.getenv('PORT')))"
```

Expect `True`. If Python is missing, install a version supported by the recipe
and reopen the terminal. Check `python --version` before continuing.

## A package is installed but Python cannot import it

Create a fresh virtual environment with the intended Python version. If
`.venv` already exists, use a new directory name throughout the commands.

**Command Prompt (CMD)**

```bat
python -m venv .venv
.venv\Scripts\activate.bat
python -m pip install -r requirements.txt
python -m pip check
python -m uvicorn app:app --host 127.0.0.1 --port %PORT%
```

**PowerShell**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pip check
python -m uvicorn app:app --host 127.0.0.1 --port $env:PORT
```

If PowerShell blocks activation, use the environment's interpreter directly
after creating it. This works without changing the execution policy.

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pip check
.\.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port $env:PORT
```

Open `http://127.0.0.1:8000/health` and check for an OK status. If port 8000
is busy, set a different port above and use it in the URL as well. Press
Ctrl+C to stop the server and run `deactivate` if you activated the environment.
Close the terminal to discard the session setting.

## References

- [Microsoft — set in Command Prompt](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1)
- [Microsoft — PowerShell environment variables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables)
- [Python — creating and activating virtual environments](https://docs.python.org/3/library/venv.html)
