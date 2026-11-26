# Build Report — Simple Expense Tracker

Date: 2026-11-26
Branch: `development`

## 1) Project inspection
- Stack: Python + Flask (`requirements.txt`, `pyproject.toml`)
- Entry point:
  - `python -m expense_tracker` (also `expense-tracker` console script)
- Default bind/port: `127.0.0.1:5000`

## 2) Install
```powershell
.venv\Scripts\python -m pip install -r requirements-dev.txt
```

## 3) Build
No build step required.

## 4) Start (background)
Used PowerShell to start in background with stdout/stderr redirected and PID saved.

```powershell
# start
Start-Process -FilePath .\.venv\Scripts\python.exe -ArgumentList '-m','expense_tracker','--port','8123' `
  -RedirectStandardOutput build_stdout.log -RedirectStandardError build_stderr.log -PassThru |
  ForEach-Object { $_.Id | Out-File -Encoding ascii build_app.pid; $_.Id }
```

PID file:
- `build_app.pid`

Logs:
- `build_stdout.log`
- `build_stderr.log`

## 5) Verify
URL:
- http://127.0.0.1:8123/

Command:
```powershell
Invoke-WebRequest -UseBasicParsing -Uri http://127.0.0.1:8123/ -TimeoutSec 5
```
Result:
- HTTP **200**

## 6) Stop
```powershell
$p=(Get-Content build_app.pid)
Stop-Process -Id $p -Force
```

## Artifact locations
- None (runs from source). Runtime DB default is `data/expenses.db` (git-ignored).

## Failures / retries
- Attempt 1: `nohup ... &` not applicable in this Windows environment.
- Attempt 2: PowerShell `Start-Process` on default port produced a PID that exited quickly; switched to explicit port `8123` and verified via HTTP.
