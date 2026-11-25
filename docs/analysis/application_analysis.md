# Application Analysis — Simple Expense Tracker (local repo)

> Evidence-based review from local working tree under `C:\Users\SagarChaudhary\Documents\simple_expense_tracker`.

## 1) Overview
**Product:** Single-user, local-only expense tracker web app.

**Primary use case:** Record personal expenses and manage them via a simple web UI (create, list, filter, edit, delete).

**Key constraint:** The app is intended to run only on the local machine (`127.0.0.1`) and is **not** designed for multi-user or internet exposure.

## 2) Technology & stack (verified)
- **Language:** Python
- **Web framework:** Flask (runtime dependency per `requirements.txt`)
- **Data store:** SQLite file DB
- **Templates:** Server-rendered HTML templates (Jinja2 via Flask)
- **Testing:** pytest (via `requirements-dev.txt`)

## 3) Architecture (verified)
The code is layered and intentionally small:

- `src/expense_tracker/web.py` — HTTP routes and controller logic (Flask `Blueprint`).
- `src/expense_tracker/service.py` — Application/service layer (business rules & orchestration).
- `src/expense_tracker/repository.py` — SQLite persistence + schema + queries.
- `src/expense_tracker/validation.py` — Validation rules and constants (categories, limits).
- Templates under `src/expense_tracker/templates/`.

### Request lifecycle (high level)
1. Route receives user input (query params for list, form fields for create/update).
2. Service validates inputs.
3. Repository executes SQL and returns domain objects.
4. UI renders server-side templates.

## 4) Current features (verified)
- **Create expense**: `/expenses/new` (GET), `/expenses` (POST)
- **List expenses**: `/` (GET)
  - Filter support: category, start date, end date (see `_FILTER_KEYS` in `web.py`)
- **Edit expense**: `/expenses/<id>/edit` (GET), `/expenses/<id>` (POST)
- **Delete expense**: confirmation page + delete POST

### UX patterns present
- Success messages handled by whitelist-only `msg` query parameter mapping in `web.py` (`_FLASH_MESSAGES`).

### Data model (verified)
SQLite table `expenses` (see `repository.py`):
- `id` (PK)
- `amount_minor` (integer, checked between 1 and `MAX_AMOUNT_MINOR`)
- `category` (TEXT, checked against a fixed allowlist)
- `description` (TEXT)
- `expense_date` (TEXT stored as ISO date)

Index:
- `idx_expenses_expense_date` on `expense_date`.

## 5) Security & reliability posture (verified + observed)
- Host header is restricted to localhost per README (intended to prevent remote use).
- Logging is intentionally minimal (README references decision doc). This reduces leakage of sensitive info but can hinder debugging.
- SQL access uses parameterized queries for dynamic values; categories come from an allowlist.

## 6) Key limitations / gaps (verified)
- **No data portability features**: no export/import/backup/restore in the web UI.
- **No budgeting controls**: no budgets or proactive alerts when spending approaches limits.
- **Timezone handling not supported** (explicit in README).
- **Single-user, no authentication** (explicit in README; likely by design).

## 7) Observations for enhancement selection
Given the app’s local-only, single-user design, the highest-value enhancements tend to be:
- Protecting and moving data safely (export/backup/import).
- Increasing decision-support features (budgets / thresholds) without adding multi-user complexity.

