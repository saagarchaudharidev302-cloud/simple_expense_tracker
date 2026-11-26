# Implementation Report

## Scope
Implementation performed per approved requirements and plan:
- `docs/requirements/approved_requirements.md`
- `docs/plan/implementation_plan.md`
- `docs/design/*`

## Jira traceability
- ETT-124: Remove committed DB from git tracking and add ignore rules
- ETT-125: Align README/config defaults with git-ignored DB location
- ETT-127: Relax host/port validation policy + tests
- ETT-129: Implement CSV export endpoint
- ETT-131: Monthly totals summary view (repo aggregation + UI)

## Rework log (2026-11-26)
Source: `docs/review/code_review_report.md`

Resolved:
- CR-001 (Medium) — clarify build artifact expectations
  - `dist/` is git-ignored; build report now states artifacts should be generated as needed.

- CR-002 (Low) — capture runtime logs during build verification
  - Build report now redirects stdout/stderr to `output/build_app.out.log` and `output/build_app.err.log`.

- CR-003 (Low) — `build_app.pid` at repo root is a run artifact
  - `.gitignore` already includes `*.pid` / `build_app.pid`; the build report no longer writes PID files.
  - Removed stray tracked `docs/build/build_app.pid`.

- CR-004 (Low) — build verification should check key endpoints
  - Build report verify step checks `/`, `/export.csv`, and `/summary`.

## Modified files (this rework)
- `docs/build/build_report.md`

## Verification (this run)
- Tests: `.venv\\Scripts\\python -m pytest -q` → **257 passed in 2.18s**
- App smoke check (PowerShell, local):
  - Start: `.venv\\Scripts\\python -m expense_tracker --port 5005` (background)
  - `GET http://127.0.0.1:5005/` → **200**
  - `GET http://127.0.0.1:5005/export.csv` → **200**
  - `GET http://127.0.0.1:5005/summary` → **200**
  - Stop: `Stop-Process` via `Get-NetTCPConnection -LocalPort 5005 -State Listen`
