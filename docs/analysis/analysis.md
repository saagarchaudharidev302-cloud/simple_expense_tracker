# Repository analysis (brownfield)

## App summary
**simple-expense-tracker** is a single-user, local-only Flask web app for recording, listing, filtering, editing and deleting expenses. Persistence is a local SQLite database (path configurable via `EXPENSE_DB_PATH`).

## Tech stack
- Language: Python (>=3.10) (`pyproject.toml`)
- Web: Flask (`pyproject.toml`, `requirements.txt`)
- DB: SQLite (`src/expense_tracker/repository.py`)
- Tests: pytest (`requirements-dev.txt`, `tests/`)

## Findings (2 requested)

| ID | Title | Category | Evidence (file) | Value | Effort | Risk |
|---|---|---|---|---|---|---|
| AN-001 | Add CSV export for the currently filtered expense list | Feature / UX | `src/expense_tracker/web.py`, `src/expense_tracker/service.py`, `src/expense_tracker/repository.py`, `src/expense_tracker/templates/list.html` | High (users can analyze/share data) | Medium | Low |
| AN-002 | Add backup/restore workflow for the SQLite DB path | Feature / Reliability | README mentions `EXPENSE_DB_PATH`: `README.md`; DB access via `ExpenseRepository`: `src/expense_tracker/repository.py` | High (prevents data loss) | Medium | Medium |
