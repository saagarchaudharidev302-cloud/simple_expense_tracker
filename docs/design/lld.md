# Low-Level Design (LLD)

This LLD specifies concrete route contracts, internal method signatures, SQL sketches, and template changes for the approved scope.

## 1) Repository hygiene (ETT-124, ETT-125)

### 1.1 `.gitignore`
Add scoped ignores (preferred):
- `/data/*.db`
- `/data/*.sqlite`
- `/data/*.sqlite3`

Optional (if DBs should never be committed anywhere):
- `*.db`

### 1.2 Tracked DB removal
- Ensure `src/data/expenses.db` is not tracked.

### 1.3 Default DB path
- Confirm `src/expense_tracker/app.py` default uses `data/expenses.db`.
- Ensure `README.md` and `.env.example` match.

## 2) Host validation relaxation (ETT-127)

### 2.1 Current behavior (from plan)
- `_host_is_allowed()` checks hostname allowlist and port equality.

### 2.2 Target behavior
- Parse request host.
- Allow when hostname is in `{ "localhost", "127.0.0.1" }`.
- Ignore port for allow/deny decision.

### 2.3 Implementation sketch (Python)
Location: `src/expense_tracker/app.py`

Pseudo-code:
```python
def _host_is_allowed(host_header: str) -> bool:
    # handle e.g. "localhost:5000"; keep current parsing approach minimal
    hostname = host_header
    if host_header.startswith('['):
        # bracketed IPv6 like [::1]:5000 (optional)
        hostname = host_header.split(']')[0].lstrip('[')
    else:
        hostname = host_header.split(':', 1)[0]

    return hostname in {"localhost", "127.0.0.1"}
```

Notes:
- If the code currently relies on `SERVER_PORT`, remove that coupling.
- Keep existing origin/referer logic unchanged.

### 2.4 Tests
Add/extend unit tests to validate:
- `Host: localhost:1234` → allowed
- `Host: 127.0.0.1:9999` → allowed
- `Host: example.com` → rejected

## 3) CSV export (ETT-129)

### 3.1 Route contract
- Method: `GET`
- Path: `/export.csv`
- Query params: `category`, `start`, `end` (same as list)
- Response:
  - Status: `200 OK`
  - Headers:
    - `Content-Type: text/csv; charset=utf-8`
    - `Content-Disposition: attachment; filename="expenses.csv"`
  - Body: CSV

CSV format:
- Header row: `date,category,description,amount`
- Each expense row:
  - date in `YYYY-MM-DD`
  - category as stored
  - description as stored (CSV-escaped)
  - amount as stored/normalized

### 3.2 Web layer changes
Location: `src/expense_tracker/web.py`

- Add route function (endpoint name example):
  - `export_csv()`
- Reuse the same filter extraction used by list route.

Implementation detail:
- Use `csv.writer` writing into `io.StringIO(newline="")`.

Pseudo-code:
```python
@bp.get("/export.csv")
def export_csv():
    filters = _parse_filters(request.args)
    rows = service.export_expenses(filters)

    buf = io.StringIO(newline="")
    writer = csv.writer(buf)
    writer.writerow(["date", "category", "description", "amount"])
    for r in rows:
        writer.writerow([r.date, r.category, r.description, r.amount])

    return Response(
        buf.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=expenses.csv"},
    )
```

### 3.3 Service method
Location: `src/expense_tracker/service.py`

Option A (minimal):
- Reuse existing `list_expenses(filters)` and map to export rows.

Option B:
- Add a dedicated method:
  - `export_expenses(filters) -> list[Expense]` (or list of dicts)

### 3.4 Repository reuse
Location: `src/expense_tracker/repository.py`
- Prefer reuse of existing list query to avoid duplication.
- Ensure list query returns fields needed for CSV.

### 3.5 UI changes
Location: `src/expense_tracker/templates/list.html`
- Add link/button near filters:
  - Label: `Export CSV`
  - Href: `/export.csv` with current query string preserved.

Implementation approach:
- In template, build link using `url_for` and pass active filter values.

### 3.6 Tests
Add `tests/integration/test_export_csv.py`:
- Create two expenses.
- Request `/export.csv`.
- Assert headers and CSV content.
- Add filter scenario verifying subset.
- Add description containing comma/newline to verify CSV escaping.

## 4) Monthly summary view (ETT-131)

### 4.1 Route contract
- Method: `GET`
- Path: `/summary`
- Response: HTML

### 4.2 Repository method: monthly totals
Location: `src/expense_tracker/repository.py`

Signature suggestion:
- `def monthly_totals(self) -> list[tuple[str, float]]:`
  - returns `[ ("2026-11", 1234.56), ... ]`

SQL sketch (assuming `expense_date` stored as `YYYY-MM-DD` text):
```sql
SELECT substr(expense_date, 1, 7) AS month,
       SUM(amount) AS total
FROM expenses
GROUP BY month
ORDER BY month DESC;
```

### 4.3 Service method
Location: `src/expense_tracker/service.py`

- `def get_monthly_summary(self) -> list[dict]:`
  - e.g. `[{"month": "2026-11", "total": 123.45}, ...]`

### 4.4 Web route
Location: `src/expense_tracker/web.py`

- `@bp.get("/summary")`
- Calls `service.get_monthly_summary()`
- Renders `summary.html` with `rows`.

### 4.5 Template: `summary.html`
Location: `src/expense_tracker/templates/summary.html`

Elements:
- Heading: `Monthly Summary`
- Table:
  - Month | Total | (optional) View link

Month drill-down link:
- For month `YYYY-MM`, compute `start=YYYY-MM-01` and `end=YYYY-MM-lastDay`.
- LLD choice: do it server-side in route (less template logic).
  - Route can enrich rows with `start` and `end`.

### 4.6 Navigation update
Location: `src/expense_tracker/templates/base.html`
- Add nav link: `Summary` → `/summary`

### 4.7 Tests
- Unit: `tests/unit/test_repository_summary.py`
  - Insert expenses across multiple months; assert aggregation.
- Integration: `tests/integration/test_summary_page.py`
  - Assert HTML includes expected totals/month labels.

## 5) Edge cases
- No expenses:
  - `/export.csv` returns header-only CSV.
  - `/summary` renders empty-state message.
- Date storage:
  - Aggregation depends on `expense_date` string format `YYYY-MM-DD`.
  - If stored differently, adjust SQL to use SQLite date functions.

## 6) Compatibility constraints
- Jira project supports Task/Sub-task only; internal grouping is via `[EPIC]` prefixed Tasks.
