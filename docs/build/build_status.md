# Build Status

Status: SUCCESS  
Timestamp: 2026-11-26T13:06:30 (local)

## Notes / Issues
- Used system `python` because `.venv/Scripts/python` was not available on PATH when invoked via the runner shell.
- First attempt to background the server via `nohup ... &` did not return a usable PID (`$!` literal) in this Windows environment.
- Captured the actual listening process PID via PowerShell `Get-NetTCPConnection`.

## Fixes Applied
- None to application code. Used PowerShell-based PID discovery + stop.
