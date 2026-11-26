# Implementation Status

## Mode
- **REWORK** (open findings exist in `docs/review/code_review_report.md`)

## Overall
- Branch: `development`
- Status: **In progress (rework changes applied; verification pending)**

## Stories / tasks
### DONE
- ETT-124 (ETT-001): Remove committed DB from git tracking and add ignore rules
- ETT-125 (ETT-002): Align README/config defaults with git-ignored DB location
- ETT-127 (ETT-003): Relax host/port validation policy + tests
- ETT-129 (ETT-004): Implement `GET /export.csv` + UI link + tests
- ETT-131 (ETT-005): Monthly totals summary view + tests

## Rework items (from code review report)
- CR-001 (Medium): addressed (clarified build artifact expectations; ignore `dist/`).
- CR-002 (Low): addressed (capture runtime logs in build instructions).
- CR-003 (Low): addressed (ignore PID files and runtime output).
- CR-004 (Low): addressed (build instructions include `/summary` and `/export.csv` smoke checks).

## Verification
- PENDING: `python -m pytest`
- PENDING: local smoke check per `docs/build/build_report.md`

## Blockers
- None
