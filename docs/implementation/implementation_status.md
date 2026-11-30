# Implementation Status

Date: 2026-11-26  
Branch: `development`

## Overall
Status: **IN PROGRESS (REWORK)**

Verification:
- Pytest: **PASS** (`257 passed`)

## Jira story status

### Repository hygiene
- **ETT-123** — Repository hygiene epic: **IN PROGRESS**
- **ETT-124** — Remove tracked SQLite DB + ignore rules: **DONE**
- **ETT-125** — Align README/config defaults with git-ignored DB location: **PENDING**

### Local-only robustness
- **ETT-126** — Host/port validation relaxation epic: **PENDING**
- **ETT-127** — Update `_host_is_allowed()` + tests: **PENDING**

### Export/Backup
- **ETT-128** — CSV export epic: **PENDING**
- **ETT-129** — Implement `GET /export.csv`: **PENDING**

### Monthly summary
- **ETT-130** — Monthly totals summary epic: **PENDING**
- **ETT-131** — Aggregation + UI page: **PENDING**

## Open review/testing findings
- Code review `docs/review/code_review_report.md`:
  - **CR-001 (Medium)**: clarify artifact policy re: `dist/` and build docs — **PENDING**
  - **CR-002 (Low)**: capture runtime logs in build report — **DONE** (already includes stdout/stderr redirection)
