# Build Report

## Environment
- OS: Windows
- Python: `.venv\\Scripts\\python.exe`

## Tech stack
- Python + Flask (runtime)
- pytest (dev)

## Commands used

### Install
```bat
.venv\Scripts\python -m pip install -r requirements-dev.txt
```

### Build
- No build step required to run the app locally.
- Packaging artifacts are not required for local runs and should be generated as needed.
- Repo hygiene:
  - `dist/` is git-ignored and should not be committed.
  - To produce packages locally:

```bat
.venv\Scripts\python -m build
```

### Start (background)
This starts the app in the background and writes PID + logs under `output/` (git-ignored).

```bat
powershell -NoProfile -Command "if(!(Test-Path output)){ New-Item -ItemType Directory output | Out-Null }; $p=Start-Process -PassThru -WindowStyle Hidden -RedirectStandardOutput output\\build_app.log -RedirectStandardError output\\build_app.log -FilePath .venv\\Scripts\\python.exe -ArgumentList '-m','expense_tracker','--port','8006'; $p.Id | Out-File -Encoding ascii output\\build_app.pid"
```

### Verify (poll up to 60s)
Verify the key endpoints used in the implementation plan.

```bat
powershell -NoProfile -Command "for($i=0;$i -lt 30;$i++){ try { $r=Invoke-WebRequest -UseBasicParsing http://127.0.0.1:8006/ -TimeoutSec 2; if($r.StatusCode -eq 200){ Write-Host 'OK /'; break } } catch {} Start-Sleep -Seconds 2 }; try { (Invoke-WebRequest -UseBasicParsing http://127.0.0.1:8006/export.csv -TimeoutSec 5).StatusCode | Out-Null; Write-Host 'OK /export.csv' } catch { Write-Host 'FAIL /export.csv'; exit 1 }; try { (Invoke-WebRequest -UseBasicParsing http://127.0.0.1:8006/summary -TimeoutSec 5).StatusCode | Out-Null; Write-Host 'OK /summary' } catch { Write-Host 'FAIL /summary'; exit 1 }"
```

### Stop
```bat
powershell -NoProfile -Command "$appPid=[int](Get-Content output\\build_app.pid); Stop-Process -Id $appPid -Force"
```

## App URL / Port
- URL: http://127.0.0.1:8006/
- Port: 8006

## Start command for reuse
```bat
.venv\Scripts\python -m expense_tracker --port 8006
```

## Artifacts
- Local runtime artifacts (git-ignored):
  - `output/build_app.pid`
  - `output/build_app.log`

## Issues encountered / fixes
- PowerShell parsing error when using `||` to create directories.
  - Fix: used PowerShell `if(!(Test-Path ...)) { New-Item ... }`.

## Logs
- Logs captured at: `output/build_app.log`
