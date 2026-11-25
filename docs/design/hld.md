# High-Level Design (HLD) — CSV Export + Monthly Summary

Derived from:
- Implementation plan: `docs/plan/implementation_plan.md`
- Jira tasks: ETT-123..ETT-131

## 1) Features overview

### 1.1 Repository hygiene (ETT-124, ETT-125)
- Ensure SQLite DB is **not committed**.
- Standardize default DB location: `data/expenses.db`.
- Document override via env var (e.g., `EXPENSE_DB_PATH`).

### 1.2 Relax Host validation (ETT-127)
- Keep app local-only by hostname allowlist.
- Remove strict port matching that can cause false rejections behind proxies/dev tooling.

### 1.3 CSV Export (ETT-129)
- Add `GET /export.csv` endpoint.
- Reuse existing list filters (`category`, `start`, `end`).
- Provide a UI affordance on list page to download the currently filtered set.

### 1.4 Monthly summary (ETT-131)
- Add `GET /summary` page.
- Display totals grouped by month (`YYYY-MM`).
- Provide navigation link in base layout.
- Provide convenience links from summary month → filtered list page.

## 2) User experience (top-level)

### Primary personas
- Single local user tracking personal expenses.

### Primary journeys
1) **Export what I’m looking at**
   - User applies filters on list page and downloads a CSV.
2) **Understand spending by month**
   - User opens Summary page to see month totals.
   - User drills into a month by clicking a link to the list filtered to that month.

## 3) Interfaces

### HTTP routes
- Existing:
  - `GET /` list
  - create/edit/delete routes (existing)
- New:
  - `GET /export.csv` → CSV download
  - `GET /summary` → HTML page

### Query parameters
- Reuse existing list filters:
  - `category` (string)
  - `start` (date, ISO `YYYY-MM-DD`)
  - `end` (date, ISO `YYYY-MM-DD`)

For `/export.csv`:
- Same query args as `/`.

For `/summary`:
- No query args initially.

## 4) Data model assumptions
- Expense fields (as used today):
  - `expense_date` (stored as string `YYYY-MM-DD` or date-like)
  - `category` (string)
  - `description` (string)
  - `amount` (numeric)

No schema changes are required.

## 5) Security and constraints
- The app remains **local-only**.
- Host header validation:
  - Accept `localhost` and `127.0.0.1` regardless of port.
  - Reject any other hostname.
- Existing Origin/Referer protections for unsafe methods remain intact.

## 6) Observability / errors
- CSV export returns a valid CSV even for zero rows (header-only).
- Summary page renders empty state when no expenses exist.

## 7) Testing strategy (HLD)
- Unit tests:
  - Host validation behavior.
  - Repository monthly aggregation.
- Integration tests:
  - `/export.csv` status, headers, content and filtering.
  - `/summary` renders expected totals.

## 8) Dependencies and rollout
- No external services.
- Standard library `csv` + `io` for export.
- SQLite grouping using `substr(expense_date, 1, 7)`.
