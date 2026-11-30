# Jira Mapping & Traceability

## Hierarchy

### EPIC: ENH-001 — Monthly Summary / Reports Dashboard
- ENH-001-S1 — Add Reports page entry point
- ENH-001-S2 — Month selector for reports
- ENH-001-S3 — Monthly total spend
- ENH-001-S4 — Category breakdown
- ENH-001-S5 — Add tests for reports

### EPIC: ENH-002 — CSV Export / Import (Data Portability)
- ENH-002-S1 — Export expenses to CSV
- ENH-002-S2 — Import expenses from CSV (partial import)

---

## Dependencies
- ENH-001-S3 depends on having a repository aggregation query available.
- ENH-001-S4 depends on ENH-001-S3 aggregation patterns but can be implemented independently if desired.
- ENH-001-S5 depends on completion of ENH-001-S1 through ENH-001-S4.
- ENH-002-S2 depends on ENH-002-S1 only for consistent column definitions (recommended to define/export format first).

---

## Enhancement Traceability

### ENH-001 Monthly Summary / Reports Dashboard
- Delivered by: ENH-001-S1 .. ENH-001-S5
- Primary affected components:
  - `src/expense_tracker/web.py` (new route)
  - `src/expense_tracker/service.py` (aggregation methods)
  - `src/expense_tracker/repository.py` (SQL group/sum queries)
  - `src/expense_tracker/templates/*` (reports UI)
  - `tests/*` (coverage)

### ENH-002 CSV Export / Import
- Delivered by: ENH-002-S1 .. ENH-002-S2
- Primary affected components:
  - `src/expense_tracker/web.py` (download/upload endpoints)
  - `src/expense_tracker/service.py` (CSV serialize/parse)
  - `src/expense_tracker/validation.py` (row validation)
  - `src/expense_tracker/templates/*` (import UI)
  - `tests/*` (coverage)

---

## Assumptions
- CSV amount format: decimal string (e.g., `123.45`).
- Import behavior: **partial import** (import valid rows; skip invalid rows with row-numbered errors) per user selection.
- App remains local-only (127.0.0.1) and single-user.

## Open questions (optional)
- Should CSV export include internal expense IDs or only user-facing fields?
- Should import deduplicate rows (e.g., same date+amount+description) or always insert?
