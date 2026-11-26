# Build Report

## Tech stack
- Python 3
- Flask
- SQLite

## Install
```bat
python -m venv .venv
python -m pip install -r requirements.txt
```

Notes:
- Running in Windows cmd/PowerShell environment; calling `.venv/Scripts/python` directly was not recognized by `cmd` in this runner, so `python` was used.

## Build
- No separate build step.

## Start (background)
PowerShell was used to start the server in the background and capture the PID.

```powershell
# start
powershell -NoProfile -Command "Start-Process -FilePath python -ArgumentList '-m','expense_tracker','--port','8123' -RedirectStandardOutput 'build_stdout.log' -RedirectStandardError 'build_stderr.log' -PassThru | Select-Object -ExpandProperty Id | Out-File -Encoding ascii build_app.pid"

# pid
type build_app.pid

# verify (poll up to 60s)
powershell -NoProfile -Command "$u='http://127.0.0.1:8123/'; $ok=$false; for($i=0;$i -lt 30;$i++){ try { $r=Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 $u; if($r.StatusCode -ge 200 -and $r.StatusCode -lt 500){ $ok=$true; break } } catch { Start-Sleep -Seconds 2 } }; if($ok){ 'OK' } else { 'FAIL' ; exit 1 }"
```

### URL/Port
- URL: http://127.0.0.1:8123/
- Port: 8123

### Logs
- `build_stdout.log`
- `build_stderr.log`

## Stop
The PID written by `Start-Process` exited quickly; the listener was owned by a different PID. Stopped the actual listening process by port lookup.

```powershell
# find owning PID for the listening port
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 8123 -State Listen | Select-Object -First 5 | Format-Table -AutoSize"

# stop (example PID from this run: 9732)
powershell -NoProfile -Command "Stop-Process -Id 9732 -Force"

# confirm port is free
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 8123 -State Listen | Select-Object -First 1"
```

## Artifacts
- None (runtime app).

## Issues encountered / fixes
1. **`nohup` not available** in this Windows environment.
   - Fix: Used PowerShell `Start-Process` to run in background.
2. **PowerShell `Start-Process` cannot redirect stdout and stderr to the same file**.
   - Fix: Used separate log files `build_stdout.log` and `build_stderr.log`.
3. **PID mismatch on stop**: PID captured from `Start-Process` did not match the port-owning PID.
   - Fix: Looked up port owner with `Get-NetTCPConnection` and stopped that PID.
