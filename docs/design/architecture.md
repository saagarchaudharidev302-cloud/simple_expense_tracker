# Architecture — Simple Expense Tracker

This document translates the approved implementation plan (`docs/plan/implementation_plan.md`) into an architecture view.

## Goals (from approved plan)
- Keep the app **local-only** (request host validation remains).
- Improve repo hygiene (do not commit SQLite DB files).
- Add two user-facing capabilities:
  1) **CSV export** of expenses with existing filters.
  2) **Monthly summary** page with month totals.

## System context
- **User** runs the app locally in a browser.
- **Flask web server** serves HTML and CSV.
- **SQLite database** stores expenses on local disk.

## Key components

### 1) Web layer (Flask routes + templates)
- Module: `src/expense_tracker/web.py`
- Templates: `src/expense_tracker/templates/*.html`

Responsibilities:
- Parse query parameters (filters).
- Validate input and invoke services.
- Render HTML pages and return CSV download.

New/updated endpoints:
- `GET /` (existing): list expenses with filters.
- `GET /export.csv` (new): download CSV for the same filtered set.
- `GET /summary` (new): render monthly totals.

### 2) Application/service layer
- Module: `src/expense_tracker/service.py`

Responsibilities:
- Business rules (normalization/validation at domain level).
- Delegation to repository.

New/updated service methods:
- `export_expenses(filters)` (or reuse list method): returns rows prepared for CSV.
- `get_monthly_summary()`: returns month → total view model.

### 3) Persistence layer
- Module: `src/expense_tracker/repository.py`

Responsibilities:
- SQLite connection management.
- CRUD queries for expenses.
- Aggregation queries.

New/updated repository methods:
- `list_expenses(filters)` reused for CSV export (preferred) or dedicated export query.
- `monthly_totals()` (new): `month, total_amount` aggregation.

### 4) App bootstrap + security controls
- Module: `src/expense_tracker/app.py`

Responsibilities:
- Flask app creation.
- Config (including DB path default).
- Request restrictions:
  - Host allowlist (`localhost`, `127.0.0.1`).
  - Origin/Referer checks for unsafe methods.

Change:
- Relax Host validation to not fail due to **port mismatches** while still ensuring hostname is local.

## Data storage
- Default DB path: `data/expenses.db`.
- `data/` should be git-ignored. If needed for DX, keep `data/.gitkeep`.

## Architecture diagram (logical)

```mermaid
flowchart LR
  U[User Browser] -->|HTTP| W[Flask Web Layer\nweb.py + templates]
  W --> S[Service Layer\nservice.py]
  S --> R[Repository\nrepository.py]
  R -->|SQL| DB[(SQLite\n data/expenses.db)]

  subgraph Security
    A[app.py\nHost allowlist\nOrigin/Referer checks]
  end

  A -. applies to all requests .- W
```

## Request flows (high level)

### A) List expenses
1. Browser requests `GET /?category=&start=&end=`.
2. Web layer parses filters.
3. Service calls repository `list_expenses(filters)`.
4. Template renders list.

### B) Export CSV
1. Browser requests `GET /export.csv` with same query args.
2. Web layer calls service to fetch filtered rows.
3. Web layer generates CSV (`csv` module + `StringIO`).
4. Response includes `Content-Disposition: attachment`.

### C) Monthly summary
1. Browser requests `GET /summary`.
2. Service calls repository `monthly_totals()`.
3. Template renders month totals (and optional links to filtered list).

## Non-functional considerations
- **Security:** Maintain local-only protections; only relax port strictness.
- **Performance:** Monthly aggregation is O(n) in SQL grouping; expected small local dataset.
- **Compatibility:** Avoid IPv6 host parsing pitfalls where possible.
