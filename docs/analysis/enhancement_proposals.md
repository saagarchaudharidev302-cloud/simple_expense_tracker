# Enhancement Proposals — Simple Expense Tracker

> Scope: Evidence-based proposals for the local-only Flask + SQLite expense tracker under `C:\Users\SagarChaudhary\Documents\simple_expense_tracker`.
>
> Note: These proposals intentionally avoid multi-user/auth complexity because the README explicitly positions the app as **single-user local-only**.

## Summary
This document proposes **2 improvements** that provide strong end-user value while keeping the application small and local:
1) Reporting (monthly summary + category breakdown)
2) CSV Import/Export (data portability + backup)

---

## ENH-001 — Reporting: Monthly summary + category breakdown

### Problem / limitation
The app supports listing and filtering expenses, but users cannot easily answer common questions like:
- “How much did I spend this month?”
- “What categories am I spending most on?”

### Proposed solution
Add a simple **Reports** page:
- Default view: **current month**
- Month selector: `YYYY-MM`
- Summary metrics:
  - Total spend for selected month
  - (Optional) total number of expenses
- Category breakdown:
  - Table grouped by category, including **Uncategorized** (if applicable)

### Business value
- Converts raw transactions into actionable insights
- Improves retention and perceived usefulness without introducing new data collection

### Affected components
- `src/expense_tracker/web.py` (routes, navigation)
- `src/expense_tracker/service.py` (reporting orchestration)
- `src/expense_tracker/repository.py` (aggregation SQL)
- Templates under `src/expense_tracker/templates/`
- Tests under `tests/`

### Priority / Complexity
- **Priority:** High
- **Complexity:** Medium

### Dependencies / assumptions / risks
- Assumes `expense_date` is stored as ISO date text and can be grouped by month via SQL/string operations.
- Risk: SQLite date functions behave differently depending on stored format; keep format consistent and test.
- Assumes minimal logging policy remains (avoid leaking amounts/desc in logs).

---

## ENH-002 — Data portability: CSV export + CSV import

### Problem / limitation
There is no built-in way to:
- Back up data
- Migrate to another machine
- Bulk-enter historical expenses

### Proposed solution
Implement CSV export and import:
- **Export**: Download a CSV of expenses from the UI.
- **Import**: Upload CSV, validate rows, and insert valid expenses.
  - Provide clear row-level validation errors (row number + field) without logging sensitive values.

### Business value
- Prevents data loss and reduces lock-in to a single DB file
- Speeds up onboarding by importing past data

### Affected components
- `src/expense_tracker/web.py` (new export route; import form + POST)
- `src/expense_tracker/service.py` (CSV parsing + validation flow)
- `src/expense_tracker/repository.py` (bulk insert support)
- Templates under `src/expense_tracker/templates/`
- Tests under `tests/`

### Priority / Complexity
- **Priority:** High
- **Complexity:** Medium

### Dependencies / assumptions / risks
- Assumes file uploads are acceptable for a local-only app.
- Risk: CSV format ambiguity; mitigate by publishing a fixed header format and offering a sample.
- Risk: Duplicate imports; decide on behavior (allow duplicates vs attempt de-dupe). Recommend: **allow duplicates** for simplicity; document it.

