# Build Report — Simple Expense Tracker

Date: 2026-11-26
Branch: `development`

## Project inspection
- Stack: **Python** (Flask) + SQLite
- Entry point: `python -m expense_tracker`
- Default URL: `http://127.0.0.1:5000/`
- Database: `data/expenses.db` by default (git-ignored); override via `EXPENSE_DB_PATH`

## Commands used
### Install
```powershell
.venv\Scripts\python -m pip install -r requirements-dev.txt
```

### Build
- None (no separate build step).

### Start (background)
Used a `cmd.exe /c` wrapper so the PID in `build_app.pid` is stable (the earlier `Start-Process` approach returned a wrapper PID and did not reliably bind the port).

```powershell
powershell -NoProfile -Command "$p = Start-Process -FilePath cmd.exe -ArgumentList '/c', '.venv\\Scripts\\python -m expense_tracker --port 5000 1> build_stdout.log 2> build_stderr.log' -PassThru; $p.Id | Out-File -Encoding ascii build_app.pid"
```

Artifacts/logs created in repo root:
- `build_app.pid`
- `build_stdout.log`
- `build_stderr.log`

### Verify
Polled for up to 60s (every 2s):
```powershell
powershell -NoProfile -Command "$ok=$false; for($i=0;$i -lt 30;$i++){ try { $r=Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 http://127.0.0.1:5000/; if($r.StatusCode -ge 200 -and $r.StatusCode -lt 500){ $ok=$true; break } } catch {}; Start-Sleep -Seconds 2 }; if($ok){ 'OK' } else { 'NOT_OK'; exit 1 }"
```

Result: **OK**

### Stop
```powershell
powershell -NoProfile -Command "Stop-Process -Id (Get-Content build_app.pid) -Force"
```

## App URL and port
- URL: `http://127.0.0.1:5000/`
- Port: `5000`

## Notes / issues encountered
### Attempt 1 (failed verification)
- Start command:
  - `Start-Process -FilePath .venv\Scripts\python -ArgumentList @('-m','expense_tracker','--port','5000') ...`
- Symptom:
  - `Invoke-WebRequest http://127.0.0.1:5000/` timed out / could not connect.
- Observations:
  - `build_stderr.log` contained the Flask startup banner, but `Get-NetTCPConnection -LocalPort 5000 -State Listen` showed nothing.
  - The PID written to `build_app.pid` did not correspond to the Python server process (wrapper process confusion).
- Fix:
  - Switched to a `cmd.exe /c` wrapper to keep a stable background process and PID.

## How to run (for Testing Agent)
From repo root:
```powershell
.venv\Scripts\python -m pip install -r requirements-dev.txt
powershell -NoProfile -Command "$p = Start-Process -FilePath cmd.exe -ArgumentList '/c', '.venv\\Scripts\\python -m expense_tracker --port 5000' -PassThru; $p.Id"
# then hit: http://127.0.0.1:5000/
```
Stop with:
```powershell
Stop-Process -Id <PID> -Force
```
