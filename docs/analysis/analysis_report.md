# Simple Expense Tracker — Analysis Report

Repository: `C:\Users\SagarChaudhary\Documents\simple_expense_tracker`

## 1) Repository context (observed)

- Python package (`pyproject.toml`) using `src/` layout.
- Web app: Flask + SQLite, single-user local-only.
- Core modules:
  - `src/expense_tracker/app.py`: app factory, request checks, error handling, minimal logging.
  - `src/expense_tracker/repository.py`: SQLite schema + CRUD + filtered listing.
  - `src/expense_tracker/service.py`, `validation.py`, `web.py`: service layer, validation, HTTP routes/templates (not fully reviewed in this pass).
- Tests exist under `tests/` (unit + integration).

### Note on executing tests
Attempting to run tests in the current environment failed because `pytest` is not installed in the interpreter used by the tool:

```
python -m pytest -q
No module named pytest
```

This is an environment/setup issue rather than a code issue; the repo does declare `pytest` as a dev dependency.

## 2) Key observations

### Architecture / design positives (observed)
- Clear layering: routes (web) → service → repository.
- Defensive request checks:
  - Host header allowlist (`127.0.0.1`, `localhost`).
  - Simple Origin/Referer check for POST.
- Repository uses parameterized SQL for user-controlled values.
- Schema constraints applied in SQLite (`CHECK` on amount range; category allowed set).

## 3) Findings (gaps / bugs / technical issues)

### FND-001 — Database file appears committed in `src/data/expenses.db`
**Type:** Codebase hygiene / maintainability

**Observed:** `src/data/expenses.db` exists in the repository file list.

**Why it matters:**
- Shipping a real SQLite DB file in the source tree can:
  - inflate repo size over time,
  - introduce accidental sensitive data leakage,
  - cause confusing developer behavior (tests/dev run against a pre-existing DB),
  - conflict with README statement that DB is created on first start and default path is `data/expenses.db`.

**Impact:** Medium

**Priority:** P1

**Recommendation:**
- Remove the DB from version control and ensure it’s git-ignored (e.g., ignore `data/*.db`, `*.db`).
- Prefer an explicit `data/` directory at repo root (already referenced by `DEFAULT_DB_PATH`) rather than under `src/`.

### FND-002 — Host validation is stricter than necessary and may reject valid local setups
**Type:** Potential functional issue / deployability

**Observed:** `app.py::_host_is_allowed()` requires both:
- `hostname in {127.0.0.1, localhost}` AND
- `port == SERVER_PORT` (derived from `request.environ['SERVER_PORT']`).

**Why it matters:**
- In some proxy/dev setups the `Host` header may not match `SERVER_PORT` (e.g., reverse proxy, different forwarded port), causing unexpected 400 responses even though the app is still local-only.
- This can make local testing behind common dev tools harder.

**Impact:** Low–Medium (depends on how users run it)

**Priority:** P2

**Recommendation:**
- Keep hostname allowlist, but consider relaxing/removing the port equality check, or explicitly document the strictness and supported run modes.
- If you later allow proxied setups, consider using `ProxyFix` + a clear policy.

## 4) Suggested improvements (exactly 2)

### IMP-001 (P1) — Add “Export/Backup” feature (CSV)
**What:** Add an endpoint/button to export filtered expenses as a CSV file (download).

**Why:**
- High user value for a personal finance tracker: backups, analysis in Excel/Sheets, portability.

**Implementation sketch (no code changes made here):**
- Add a route like `GET /export.csv` that reuses the existing filter parsing.
- Stream CSV with headers (`date, category, description, amount`).
- Ensure values are escaped properly; keep local-only restrictions.

### IMP-002 (P2) — Add lightweight “Monthly totals” summary view
**What:** A summary page showing totals grouped by month and optionally by category.

**Why:**
- Turns raw entries into insight; minimal UI change with strong perceived value.

**Implementation sketch (no code changes made here):**
- Add a repository method that aggregates by `substr(expense_date, 1, 7)` (YYYY-MM) and `category`.
- Display in a simple table; optionally link month rows to filtered list.

## 5) Handoff for Human Approval Gate

- Report saved to: `docs/analysis/analysis_report.md`
- No application source files were modified.
- Next step: human review/approval of findings and the two proposed improvements.
