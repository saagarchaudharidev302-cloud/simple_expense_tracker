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
- Packaging artifacts already present:
  - `dist/simple_expense_tracker-0.1.0-py3-none-any.whl`
  - `dist/simple_expense_tracker-0.1.0.tar.gz`

### Start (background)
```bat
powershell -NoProfile -Command "$p=Start-Process -PassThru -WindowStyle Hidden -FilePath .venv\Scripts\python.exe -ArgumentList '-m','expense_tracker','--port','8006'; $p.Id | Out-File -Encoding ascii build_app.pid"
```

### Verify (poll up to 60s)
```bat
powershell -NoProfile -Command "for($i=0;$i -lt 30;$i++){ try { $r=Invoke-WebRequest -UseBasicParsing http://127.0.0.1:8006/ -TimeoutSec 2; if($r.StatusCode -eq 200){ Write-Host 'OK'; exit 0 } } catch {} Start-Sleep -Seconds 2 }; Write-Host 'NO'; exit 1"
```

### Stop
```bat
powershell -NoProfile -Command "$appPid=[int](Get-Content build_app.pid); Stop-Process -Id $appPid -Force"
```

## App URL / Port
- URL: http://127.0.0.1:8006/
- Port: 8006

## Start command for reuse
```bat
.venv\Scripts\python -m expense_tracker --port 8006
```

## Artifacts
- `dist/simple_expense_tracker-0.1.0-py3-none-any.whl`
- `dist/simple_expense_tracker-0.1.0.tar.gz`

## Issues encountered / fixes
- PowerShell parsing error when using `||` to create `docs/build` directory.
  - Fix: used PowerShell `if(!(Test-Path ...)) { New-Item ... }`.

## Logs
- None captured (app started without stdout/stderr redirection). If needed, wrap Start-Process with `-RedirectStandardOutput build_app.log -RedirectStandardError build_app.log`.
