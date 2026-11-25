# Implementation Plan — Simple Expense Tracker

Plan is based on **approved Jira work items** (ETT project) derived from `docs/analysis/jira_drafts.md`.

> Note on Jira hierarchy: Project **ETT** supports only **Task** and **Sub-task** issue types. Items labeled `[EPIC]` are implemented as Tasks used as grouping placeholders.

## 0) Scope & traceability

### In-scope Jira issues
- **ETT-123** — `[EPIC] Repository hygiene: remove committed SQLite database & standardize local data path`
  - **ETT-124** — Remove `src/data/expenses.db` from git tracking and add ignore rules
  - **ETT-125** — Align README/config defaults with git-ignored DB location
- **ETT-126** — `[EPIC] Local-only robustness: relax overly strict Host/port validation`
  - **ETT-127** — Update `_host_is_allowed()` policy and add tests
- **ETT-128** — `[EPIC] Feature: Export/Backup expenses (CSV)`
  - **ETT-129** — Implement `GET /export.csv` for filtered expenses
- **ETT-130** — `[EPIC] Feature: Monthly totals summary view`
  - **ETT-131** — Add repository aggregation + UI page for monthly totals

### Out of scope
- Any multi-user authentication/authorization.
- Moving to a different database engine.
- Major UI redesign.
- Non-local deployments (beyond preserving existing local-only protections).

## 1) Architecture & codebase touchpoints (current)

- Flask app factory and request protections: `src/expense_tracker/app.py`
  - `DEFAULT_DB_PATH = "data/expenses.db"` (already root-level `data/` directory)
  - `_host_is_allowed()` currently checks hostname allowlist **and** port equality
- Web routes/templates: `src/expense_tracker/web.py`, `src/expense_tracker/templates/*.html`
  - Existing list filters: query args `category`, `start`, `end`
- Business logic: `src/expense_tracker/service.py`
- Persistence: `src/expense_tracker/repository.py` (SQLite)
- Tests: `tests/unit/*`, `tests/integration/*`

## 2) Dependencies / prerequisites

- Python environment with dev deps installed (for tests):
  - `pip install -r requirements-dev.txt` (or equivalent)
- No DB migration framework used; schema initialized via repository init.

## 3) Implementation sequence (recommended)

1. **Repo hygiene first** (ETT-124, ETT-125)
   - Prevents accidental data leaks and stabilizes developer experience.
2. **Host validation policy** (ETT-127)
   - Small change, reduces friction and lowers risk for upcoming endpoint additions.
3. **CSV export feature** (ETT-129)
   - Adds new route + UI affordance.
4. **Monthly summary view** (ETT-131)
   - Adds aggregation query + new page.

## 4) Detailed plan by Jira issue

### 4.1 ETT-124 — Remove `src/data/expenses.db` from git tracking and add ignore rules

#### Scope
- Ensure no SQLite DB file is tracked in git.
- Ensure future DB artifacts aren’t reintroduced.

#### Code/file changes
- `.gitignore`
  - Add ignores for DB artifacts. Prefer scoped patterns such as:
    - `/data/*.db`, `/data/*.sqlite`, `/data/*.sqlite3`
    - (optionally) `*.db` if the repo never needs DB files committed anywhere.
- Remove tracked DB file from git index:
  - `src/data/expenses.db` should be removed from version control history going forward (at minimum removed from current HEAD).
- (Optional) add placeholder directory file:
  - `data/.gitkeep` if the `data/` directory must exist in a fresh clone before first run.

#### Acceptance criteria mapping
- DB file no longer tracked ✅ via git index check.
- `.gitignore` prevents re-commit ✅.
- Fresh clone run creates DB ✅ (validated by running app/tests).

#### Testing
- Run unit + integration tests.
- Quick manual: start app, confirm DB created at configured location.

---

### 4.2 ETT-125 — Align README/config defaults with git-ignored DB location

#### Scope
- Documentation and runtime defaults agree on DB path.

#### Code/file changes
- `README.md`
  - Confirm and document default DB path: `data/expenses.db`.
  - Add explicit note: DB is **local state** and must not be committed.
  - Document override via `EXPENSE_DB_PATH`.
- `.env.example` (if it includes DB path)
  - Ensure example points to `data/expenses.db`.

#### Notes
- `src/expense_tracker/app.py` already defaults to `data/expenses.db`. If README claims otherwise, update README; avoid moving DB back under `src/`.

#### Testing
- None beyond doc checks, but re-run smoke test (app start) to ensure no drift.

---

### 4.3 ETT-127 — Update `_host_is_allowed()` policy and add tests

#### Scope
- Preserve **local-only** restriction while reducing false 400 errors due to port mismatches.

#### Proposed policy
- Allow request when **hostname** is in `{"127.0.0.1", "localhost"}` regardless of port.
- Continue rejecting any non-local hostname.

> If you want to keep port strictness, make it configurable (env var) and default to relaxed behavior. This plan assumes **relaxed-by-default**.

#### Code/file changes
- `src/expense_tracker/app.py`
  - Update `_host_is_allowed()` to remove (or conditionally apply) the `port == SERVER_PORT` check.
  - Keep hostname parsing robust for IPv6 (optional improvement): consider `request.host.split(':', 1)` pitfalls; Werkzeug has `request.host.split(':')` issues with IPv6. If IPv6 support matters, prefer `request.host.split(':')` with bracket handling. Minimum change: keep current but only check hostname allowlist.
- Tests
  - `tests/unit/test_validation.py` or add a new unit test module (preferred): `tests/unit/test_request_security.py`
  - Add tests using Flask test client asserting:
    - `Host: localhost:1234` accepted
    - `Host: 127.0.0.1:9999` accepted
    - `Host: example.com` rejected with 400

#### Acceptance criteria mapping
- Port mismatch no longer causes rejection ✅.
- Non-local hostnames rejected ✅.
- Tests updated ✅.
- Docs updated (optional small README note) ✅.

---

### 4.4 ETT-129 — Implement `GET /export.csv` for filtered expenses

#### Scope
- Add CSV export endpoint that respects existing list filters.
- Add UI link/button to trigger export.

#### Backend changes
- `src/expense_tracker/web.py`
  - Add a new GET route: `/export.csv`.
  - Parse filters using the same `_FILTER_KEYS` approach used by `/`.
  - Call a service method to fetch the filtered expense rows.
  - Return a response with:
    - `Content-Type: text/csv; charset=utf-8`
    - `Content-Disposition: attachment; filename="expenses.csv"`
- `src/expense_tracker/service.py`
  - Add `export_expenses(raw_filters)` (or reuse existing `list_expenses` return structure) that yields normalized rows for export.
- `src/expense_tracker/repository.py`
  - If existing list query already returns all needed fields, reuse it.
  - Otherwise, add a method that returns rows with: `expense_date, category, description, amount`.

#### CSV generation
- Use Python `csv` module with `io.StringIO`.
- Ensure newline handling is consistent: `newline=""` in `StringIO`.

#### Frontend/template changes
- `src/expense_tracker/templates/list.html`
  - Add an “Export CSV” link/button pointing to `/export.csv` and preserving active filters:
    - `url_for('web.export_csv', **filters)` (route endpoint name to be defined)

#### Testing
- Add integration test: `tests/integration/test_export_csv.py`
  - Create expenses, call `/export.csv`, assert:
    - status 200
    - headers include `text/csv`
    - first line equals header `date,category,description,amount`
    - body includes created entries
  - Filtering test: set `?category=...&start=...&end=...` and verify only matching rows included.

#### Acceptance criteria mapping
- Download works ✅.
- Header row + per-expense rows ✅.
- Filters respected ✅.
- CSV escaping ✅ (add a test with commas/newlines in description).
- Local-only protections still apply ✅ (request checks happen globally).

---

### 4.5 ETT-131 — Add repository aggregation + UI page for monthly totals

#### Scope
- Add a summary page that shows totals grouped by month (YYYY-MM).
- Optional: breakdown by category.

#### Backend changes
- `src/expense_tracker/repository.py`
  - Add method e.g. `monthly_totals()` returning rows like:
    - `month` (YYYY-MM), `total_amount`
  - SQL sketch:
    - `SELECT substr(expense_date, 1, 7) AS month, SUM(amount) AS total FROM expenses GROUP BY month ORDER BY month DESC;`
  - If category breakdown included:
    - `GROUP BY month, category`
- `src/expense_tracker/service.py`
  - Add method `get_monthly_summary()` mapping repository rows to a view model.
- `src/expense_tracker/web.py`
  - Add `GET /summary` route that renders a template with monthly totals.
  - Add links from a month row to list view with `start`/`end` prefilled for that month (or a new `month=YYYY-MM` filter if desired).

#### Frontend/template changes
- Add `src/expense_tracker/templates/summary.html` (new)
  - Simple table: Month | Total
  - Optional second table: Month | Category | Total
- Update `src/expense_tracker/templates/base.html` navigation to include “Summary” link.

#### Testing
- Unit test repository aggregation: `tests/unit/test_repository_summary.py` (new)
  - Insert expenses across two months, assert totals.
- Integration test route renders expected values: `tests/integration/test_summary_page.py` (new)

#### Acceptance criteria mapping
- `/summary` renders ✅.
- Totals correct ✅.
- Links filter list view ✅.
- Tests cover ≥2 months and multiple categories ✅.

## 5) Database changes

- **No schema changes required** for these stories.
- Only new queries/methods added (export listing reuse; monthly aggregation).

## 6) QA / verification checklist

- `python -m pytest` passes.
- Manual smoke:
  - Start app, add/edit/delete expense.
  - Verify Export CSV downloads and respects filters.
  - Verify Summary page totals match list totals for a month.
- Security regression:
  - Requests with non-local `Host` rejected.
  - POST without matching Origin/Referer still rejected.

## 7) Deliverables

- Updated `.gitignore`, README, and any placeholder `data/` directory file.
- New/updated Flask routes for `/export.csv` and `/summary`.
- New template(s): export link on list, `summary.html` page, optional nav.
- New/updated tests for host validation, export, and summary aggregation.
