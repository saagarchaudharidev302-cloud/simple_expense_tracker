# Build Report

Timestamp: 2026-11-26 (local)

## Project
- Stack: Python + Flask + SQLite
- Entry point: `python -m expense_tracker`

## Install
```bash
python -m venv .venv
python -m pip install -r requirements-dev.txt
```

## Build
- No separate build step is required to run the app locally.
- Packaging artifacts (e.g., `dist/`) are **not** required for local execution and should be treated as generated output.
  - Repo policy: `dist/` is git-ignored (see `.gitignore`).

## Start (background)
Windows-friendly background start (writes logs under `output/`, which is git-ignored).

Note: On PowerShell, `Start-Process` does not allow `-RedirectStandardOutput` and `-RedirectStandardError` to point to the same file.

```powershell
New-Item -ItemType Directory -Force -Path output | Out-Null
Start-Process -FilePath "python" -ArgumentList "-m","expense_tracker" -NoNewWindow `
  -RedirectStandardOutput "output/build_app.out.log" `
  -RedirectStandardError "output/build_app.err.log"
```

In this run, the server was started in the background by the shell runner and confirmed listening on port 5000.

## App URL / Port
- URL: http://127.0.0.1:5000/
- Port: 5000

## Verify
Poll `/` (2s interval, up to 60s):
```powershell
$url='http://127.0.0.1:5000/'
$ok=$false
for($i=0;$i -lt 30;$i++){
  try { iwr $url -UseBasicParsing -TimeoutSec 2 | Out-Null; $ok=$true; break }
  catch { Start-Sleep -Seconds 2 }
}
if(-not $ok){ throw "App did not respond" }
```

Additional smoke checks:
```powershell
iwr http://127.0.0.1:5000/summary -UseBasicParsing -TimeoutSec 5 | Select -Expand StatusCode
iwr http://127.0.0.1:5000/export.csv -UseBasicParsing -TimeoutSec 5 | Select -Expand StatusCode
```
Observed: `200` for `/summary` and `/export.csv`.

## Stop
Find the listening PID and stop it:
```powershell
$appPid=(Get-NetTCPConnection -LocalPort 5000 -State Listen).OwningProcess
Stop-Process -Id $appPid -Force
```

## Artifacts
- Runtime logs:
  - `output/build_app.out.log`
  - `output/build_app.err.log`
- No build artifacts committed.

## Failures / Retried Attempts
1. ` .venv/Scripts/python -m pip install ...` failed in this environment with:
   - `'.venv' is not recognized as an internal or external command`
   Workaround: used `python -m pip install -r requirements-dev.txt`.
2. Background PID capture using `nohup ... & echo $!` did not work (returned literal `$!`).
   Workaround: discover PID via `Get-NetTCPConnection`.
