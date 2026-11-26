# Build Report

## Overview
This project is a Python (Flask) application packaged via `pyproject.toml`.

## Tech stack
- Python
- Flask
- SQLite (local file)

## Install / Build / Start
### Install dependencies
```powershell
.\.venv\Scripts\python -m pip install -r requirements-dev.txt
```

### Build step
No separate build step is required to run the app locally.

(Optional packaging build, if needed)
```powershell
.\.venv\Scripts\python -m pip install build
.\.venv\Scripts\python -m build -o dist
```

### Start command (background)
```powershell
$p = Start-Process -FilePath .\.venv\Scripts\python.exe -ArgumentList '-m','expense_tracker','--port','5056' -PassThru -WindowStyle Hidden
$p.Id | Out-File -Encoding ascii build_app.pid
```

- PID file: `build_app.pid`

### App URL and port
- URL: `http://127.0.0.1:5056/`
- Port: `5056`

## Verification
Polled the app for up to 60 seconds (every ~2 seconds) until it responded:
```powershell
Invoke-WebRequest -UseBasicParsing http://127.0.0.1:5056/
```
Result: **200 OK**

## Stop command
```powershell
$p = Get-Content build_app.pid
Stop-Process -Id ([int]$p) -Force
```

## Notes / Issues
- PowerShell variable name `$pid` is reserved/read-only; using it caused:
  - `Cannot overwrite variable PID because it is read-only or constant.`
  - Fix: use `$p` (or any other variable name) instead.
