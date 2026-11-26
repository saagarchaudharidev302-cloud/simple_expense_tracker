# Implementation Status

## Overall
- Status: **Completed (rework applied)**
- Branch: `development`

## Completed
- ETT-124: Remove committed DB from git tracking and add ignore rules
- ETT-125: Align README/config defaults with git-ignored DB location
- ETT-127: Relax host validation policy + tests
- ETT-129: Implement `GET /export.csv`
- ETT-131: Monthly totals summary view (repo aggregation + UI)

## Rework (2026-11-26)
- CR-001..CR-004: Address build documentation review findings:
  - Clarified that `dist/` is git-ignored and not required for local runs.
  - Capture runtime logs to `output/build_app.log`.
  - Moved PID output to `output/build_app.pid` and ensured `*.pid` is git-ignored.
  - Added smoke verification for `/`, `/export.csv`, `/summary`.

## Verification
- Tests: `.venv\\Scripts\\python -m pytest -q`: **PASS** (257 passed, 2.12s)
- App smoke check: see `docs/build/build_report.md` (PowerShell verify snippet).

## Blockers
- None
