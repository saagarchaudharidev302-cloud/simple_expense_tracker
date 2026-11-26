# Build Report

## Tech stack
- Python (venv)
- Flask web app
- Packaging via `pyproject.toml` (setuptools)

## Install
```bat
.venv\Scripts\python -m pip install -r requirements-dev.txt
```

## Build
Artifacts produced in `dist/`:
```bat
.venv\Scripts\python -m build
```
- `dist/simple_expense_tracker-0.1.0.tar.gz`
- `dist/simple_expense_tracker-0.1.0-py3-none-any.whl`

## Start
Start command used (background):
```bat
start /B "expense_tracker" .venv\Scripts\python.exe -m expense_tracker --port 5056 > build_app.log 2> build_app.err.log
```

PID recording:
- A pre-existing `build_app.pid` file was overwritten with the PID observed for the background process.
- Note: `start /B` does not reliably expose the child PID; for cleanup, the port owner PIDs were determined via `netstat`.

## App URL / Port
- URL: http://127.0.0.1:5056/
- Port: 5056

## Verification
Polled endpoints:
```bat
curl -sf http://127.0.0.1:5056/
curl -sf http://127.0.0.1:5056/export.csv
```
Results: both returned successfully.

## Stop
```bat
taskkill /PID <pid> /T /F
for /f "tokens=5" %a in ('netstat -ano ^| findstr ":5056" ^| findstr LISTENING') do @echo PID=%a
taskkill /PID 7208 /F
taskkill /PID 13628 /F
```

## Issues encountered / fixes
1) **PowerShell Start-Process timed out** (tool call timeout in this environment)
   - Attempted:
     - `powershell -NoProfile -Command "Start-Process ..."`
   - Fix: switched to `start /B` for background launch.

2) **Port 5056 still listening after killing the first PID**
   - Fix: identified remaining listener PIDs with `netstat -ano | findstr ":5056"` and terminated them.

## Logs
- `build_app.log`
- `build_app.err.log`
