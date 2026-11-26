# Build Report

Timestamp: 2026-11-26 (local)

## Project
- Stack: Python + Flask + SQLite
- Entry point: `python -m expense_tracker`

## Install
```bash
python -m pip install -r requirements-dev.txt
```

Notes:
- A local venv is optional. If you want one:
  - Windows: `python -m venv .venv && .venv\\Scripts\\python -m pip install -r requirements-dev.txt`
  - Linux/macOS: `python -m venv .venv && .venv/bin/python -m pip install -r requirements-dev.txt`

## Build
- No separate build step is required to run the app locally.
- Packaging artifacts (e.g., `dist/`) are **not** required for local execution and should be treated as generated output.
  - Repo policy: `dist/` is git-ignored (see `.gitignore`).

## Start (background)
Command used (this environment):
```bash
python -m expense_tracker --port 5055 > output/build_app.out.log 2> output/build_app.err.log &
```

Logs:
- `output/build_app.out.log`
- `output/build_app.err.log`

## App URL / Port
- URL: http://127.0.0.1:5055/
- Port: 5055

## Verify
Poll `/` (2s interval, up to 60s):
```bash
for i in {1..30}; do
  curl -sf http://127.0.0.1:5055/ >/dev/null && break
  sleep 2
done
```

Additional smoke checks (observed HTTP 200):
- `GET /summary`
- `GET /export.csv`

Commands used:
```bash
curl -sf http://127.0.0.1:5055/summary >/dev/null
curl -sf http://127.0.0.1:5055/export.csv >/dev/null
```

## Stop
PID discovery (Windows):
```bat
netstat -ano | findstr :5055
```
Then stop (example):
```bat
taskkill /PID <PID> /F
```

In this run, `netstat` reported PIDs `26024` and `13688` listening on `127.0.0.1:5055`, and both were terminated via `taskkill`.

## Artifacts
- Runtime logs:
  - `output/build_app.out.log`
  - `output/build_app.err.log`
- No build artifacts.

## Failures / Retried Attempts
1. Attempted venv activation command failed in this environment:
   - Error: `'.' is not recognized as an internal or external command`
   Workaround: ran `python -m pip install -r requirements-dev.txt` without activation.
2. `nohup ... & echo $!` style PID capture returned literal `$!` here.
   Workaround: discovered PID via `netstat -ano`.
