# Approved Requirements (Human Approved)

> Source: Human-approved enhancement proposals converted to Jira tickets.
> Jira project: expense_tracker_test (ETT)
> Approval: **Approved**

## Notes
- Jira project `ETT` supports issue types: **Task** and **Sub-task** only. (No Epic/Story types available in this project.)
- This document is append-only across approval batches; previous approved scope is preserved.

---

## Batch 1 (previously approved)

## ENH-001 — Reports/Dashboard (Monthly total + category breakdown)

### Jira Ticket (Task)
- **Jira**: `ETT-74` — Add expense reports dashboard (monthly total + category breakdown)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-74

### Description
Add a new Reports page to summarize expenses for better insights. Provide monthly total spending and breakdown by category, with optional date range filtering.

### Acceptance Criteria
- Given expenses exist, when I open **/reports**, then I see the **total amount** for the selected period.
- Given expenses exist, when I open **/reports**, then I see **spend by category** (at least a table).
- Given I set a **from/to** date range, when I refresh the report, then totals and category breakdown reflect the selected range.
- Given there are no expenses in the range, then the page shows a clear **“No data”** state (not an error).

### Priority
High

### Dependencies
None

---

## ENH-002 — CSV Export/Import

### Jira Ticket (Task)
- **Jira**: `ETT-75` — Add CSV export and import for expenses
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-75

### Description
Implement CSV export (download) and CSV import (upload) so users can back up and move data between machines or analyze in spreadsheets.

### Acceptance Criteria
- Given expenses exist, when I click **Export CSV**, then a CSV downloads containing expected columns (e.g., date, category, description, amount).
- Given I apply filters (date/category), when I export, then the CSV contains only filtered results.
- Given I upload a valid CSV, when I import, then expenses are created and a success message shows counts imported.
- Given I upload an invalid CSV (missing required columns or bad values), then import is rejected with a clear validation message and no partial import.

### Priority
Medium

### Dependencies
None

---

## Batch 2 (approved: CSRF + Reports)

## EPIC: ETT-EPIC-001 — Add CSRF protection (replace/augment Origin/Referer gating)

### Jira Ticket (Task)
- **Jira**: `ETT-88` — Add CSRF protection (replace/augment Origin/Referer gating)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-88

### Description
Implement standard CSRF token protection for all state-changing routes to reduce brittle header-based rejections and improve security.

Background: current POST protection rejects requests when `Origin`/`Referer` headers are missing, which can break legitimate form submissions in some environments.

Scope:
- Implement a CSRF token mechanism (Flask-WTF CSRF or lightweight session-based synchronizer token) for all state-changing endpoints.
- Retain the existing localhost Host allowlist as defense-in-depth.

### Acceptance criteria
- All state-changing endpoints validate a CSRF token.
- CSRF validation failures return HTTP 403 with a user-friendly error.
- Automated tests cover CSRF pass/fail flows.
- Existing host restriction remains in place.

### Priority
P1 / High

### Dependencies
- App must have a stable `SECRET_KEY` configured for sessions.

---

## STORY: ETT-001 — Add CSRF tokens to create/update/delete expense workflows

### Jira Ticket (Task)
- **Jira**: `ETT-89` — Add CSRF tokens to create/update/delete expense workflows
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-89

### Description
Introduce CSRF tokens and apply them to all POST forms and POST-handling routes, including:
- Create expense
- Edit/update expense
- Delete expense

### Acceptance criteria
1. CSRF token is generated (per session or per request) and included in all HTML forms that POST.
2. Server validates CSRF token on POST; missing/invalid token returns 403.
3. CSRF mechanism works with server-rendered templates.
4. Tests include:
   - Successful POST with valid token
   - Rejected POST with missing/invalid token

### Priority
P1 / High

### Dependencies
None

### Subtasks
- **Jira**: `ETT-90` — Decide CSRF approach (Flask-WTF vs custom session token) and update dependencies/docs
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-90
- **Jira**: `ETT-91` — Implement token generation + server-side validation middleware/helper
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-91
- **Jira**: `ETT-92` — Update templates to include CSRF hidden input for all POST forms
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-92
- **Jira**: `ETT-93` — Add/extend tests for CSRF validation behavior
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-93

---

## EPIC: ETT-EPIC-002 — Add lightweight Reports view (monthly totals + category breakdown)

### Jira Ticket (Task)
- **Jira**: `ETT-94` — Add lightweight Reports view (monthly totals + category breakdown)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-94

### Description
Add a simple reports page that aggregates expenses by month and category for quick insights.

Scope:
- Monthly totals (e.g., YYYY-MM)
- Category totals (optionally within a selected month)

Notes:
- This can be implemented via SQL `GROUP BY` queries without schema changes, and presented as a server-rendered page.

### Acceptance criteria
- Reports page is accessible from the main UI navigation.
- Monthly totals and category breakdown are displayed accurately.
- Unit/integration tests cover aggregation logic.

### Priority
P1 / High

### Dependencies
None

---

## STORY: ETT-002 — Implement monthly totals report

### Jira Ticket (Task)
- **Jira**: `ETT-95` — Implement monthly totals report
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-95

### Description
Add a report section showing totals grouped by month (e.g., based on `expense_date`), sorted newest-first.

### Acceptance criteria
1. Reports page displays a list/table of months and total amount per month.
2. Month grouping is correct (e.g., 2026-11 sums all expenses in November 2026).
3. Results are sorted descending by month.
4. If there are no expenses, the page shows an empty-state message.
5. Tests validate month-grouping query logic.

### Priority
P1 / High

### Dependencies
None

### Subtasks
- **Jira**: `ETT-96` — Add repository query for totals grouped by month
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-96
- **Jira**: `ETT-97` — Add service method(s) to shape report output
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-97
- **Jira**: `ETT-98` — Add route + template for the report page
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-98
- **Jira**: `ETT-99` — Add tests for report aggregation
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-99

---

## STORY: ETT-003 — Implement category breakdown report (overall or per selected month)

### Jira Ticket (Task)
- **Jira**: `ETT-100` — Implement category breakdown report (overall or per selected month)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-100

### Description
Extend the Reports page to display totals by category:
- Either overall totals by category, or
- Category totals for a selected month

### Acceptance criteria
1. Reports page displays totals grouped by category.
2. If a month filter is provided/selected, breakdown reflects that month; otherwise shows overall.
3. Categories with zero spend are not shown.
4. Tests validate category grouping query logic.

### Priority
P1 / High

### Dependencies
- Depends on ETT-95 (Reports page skeleton) if implemented as a single page.

### Subtasks
- **Jira**: `ETT-101` — Add repository query for totals grouped by category (optionally filtered by month)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-101
- **Jira**: `ETT-102` — Update service + route to support optional month selection
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-102
- **Jira**: `ETT-103` — Update template with category breakdown section
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-103
- **Jira**: `ETT-104` — Add tests for category aggregation (with/without month filter)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-104

---

## Batch 3 (approved: repo hygiene + export + summary reporting)

## EPIC: ETT-EPIC-001 — Repository hygiene — remove committed SQLite DB & standardize local data path

### Jira Ticket (Task)
- **Jira**: `ETT-105` — EPIC: Repository hygiene — remove committed SQLite DB & standardize local data path
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-105

### Description
Epic placeholder (project does not have an Epic issue type). Scope:
- Remove committed SQLite DB from version control.
- Standardize local data path and update documentation/config.

From approved drafts: ETT-EPIC-001 (P0).

### Priority
P0 / Highest

### Dependencies
None

---

## TASK: ETT-001 — Remove `src/data/expenses.db` from git tracking and add ignore rules

### Jira Ticket (Task)
- **Jira**: `ETT-106` — Remove src/data/expenses.db from git tracking and add ignore rules
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-106

### Description
From approved drafts: ETT-001 (P0)

### Acceptance Criteria
- `src/data/expenses.db` is removed from git tracking (history handling decision documented).
- `.gitignore` updated to prevent committing local DB files.
- App still runs locally and recreates DB as needed.

### Priority
P0 / Highest

### Dependencies
- Related to epic placeholder: ETT-105

---

## TASK: ETT-002 — Align README/config defaults with git-ignored DB location

### Jira Ticket (Task)
- **Jira**: `ETT-107` — Align README/config defaults with git-ignored DB location
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-107

### Description
From approved drafts: ETT-002 (P1)

### Acceptance Criteria
- README describes where the local DB is stored.
- Default configuration points to a git-ignored, user-writable path.
- Fresh clone + run works without manual DB setup.

### Priority
P1 / High

### Dependencies
- Related to epic placeholder: ETT-105

---

## EPIC: ETT-EPIC-002 — Export expenses to CSV/JSON

### Jira Ticket (Task)
- **Jira**: `ETT-108` — EPIC: Export expenses to CSV/JSON
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-108

### Description
Epic placeholder (project does not have an Epic issue type). Scope:
- Add export capabilities for expenses (CSV + JSON).

From approved drafts: ETT-EPIC-002 (P2).

### Priority
P2 / Medium

### Dependencies
None

---

## TASK: ETT-003 — CSV export endpoint

### Jira Ticket (Task)
- **Jira**: `ETT-109` — CSV export endpoint
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-109

### Description
From approved drafts: ETT-003 (P2)

### Acceptance Criteria
- Provide a way to export expenses to CSV.
- CSV includes headers and all relevant fields.
- Output is consistent and can be opened in Excel/Sheets.

### Priority
P2 / Medium

### Dependencies
- Related to epic placeholder: ETT-108

---

## TASK: ETT-004 — JSON export endpoint (optional)

### Jira Ticket (Task)
- **Jira**: `ETT-110` — JSON export endpoint (optional)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-110

### Description
From approved drafts: ETT-004 (P3)

### Acceptance Criteria
- Provide a way to export expenses to JSON.
- JSON schema is documented (keys/field names).

### Priority
P3 / Low

### Dependencies
- Related to epic placeholder: ETT-108

---

## EPIC: ETT-EPIC-003 — Summary reporting (totals by category and by month)

### Jira Ticket (Task)
- **Jira**: `ETT-111` — EPIC: Summary reporting (totals by category and by month)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-111

### Description
Epic placeholder (project does not have an Epic issue type). Scope:
- Add summary reporting for totals by category and by month.

From approved drafts: ETT-EPIC-003 (P2).

### Priority
P2 / Medium

### Dependencies
None

---

## TASK: ETT-005 — Total spend + category totals

### Jira Ticket (Task)
- **Jira**: `ETT-112` — Total spend + category totals
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-112

### Description
From approved drafts: ETT-005 (P2)

### Acceptance Criteria
- Provide total spend across all expenses.
- Provide totals grouped by category.
- Results match underlying stored expenses.

### Priority
P2 / Medium

### Dependencies
- Related to epic placeholder: ETT-111

---

## TASK: ETT-006 — Monthly totals

### Jira Ticket (Task)
- **Jira**: `ETT-113` — Monthly totals
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-113

### Description
From approved drafts: ETT-006 (P2)

### Acceptance Criteria
- Provide totals grouped by month.
- Month boundaries and timezone assumptions are documented.

### Priority
P2 / Medium

### Dependencies
- Related to epic placeholder: ETT-111

---

## Batch 4 (approved: repo hygiene + CI + CSRF + SQLite timeout)

## EPIC: ETT-EPIC-001 — Repository hygiene: remove committed SQLite database & standardize local data path

### Jira Ticket (Task)
- **Jira**: `ETT-114` — Repository hygiene: remove committed SQLite database & standardize local data path
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-114

### Description
Remove `src/data/expenses.db` from version control, add ignore rules, and ensure local DB lives in a git-ignored location.

Finding: **FND-001** — a SQLite database file appears committed at `src/data/expenses.db`.

### Acceptance criteria
- The SQLite DB file is not tracked in git.
- `.gitignore` prevents DB files from being committed in the future.
- App defaults/documentation clearly indicate where the DB file is created/used.
- Tests continue to run deterministically.

### Priority
P0 / Critical

### Dependencies
None

---

## TASK: ETT-001 — Remove `src/data/expenses.db` from git tracking and add ignore rules

### Jira Ticket (Task)
- **Jira**: `ETT-115` — Remove `src/data/expenses.db` from git tracking and add ignore rules
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-115

### Description
Stop tracking the committed SQLite database file and prevent reintroduction.

### Acceptance criteria
1. `src/data/expenses.db` is no longer tracked by git.
2. `.gitignore` prevents committing SQLite DB files in the intended data locations.
3. Repository still works when run from a fresh clone (DB created on first run).

### Priority
P0 / Critical

### Dependencies
None

---

## TASK: ETT-002 — Align README/config defaults with git-ignored DB location

### Jira Ticket (Task)
- **Jira**: `ETT-116` — Align README/config defaults with git-ignored DB location
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-116

### Description
Update README and any configuration defaults to ensure the DB path is outside `src/` and under a git-ignored directory (e.g., `./data/expenses.db`).

### Acceptance criteria
1. README describes the DB location and indicates it should not be committed.
2. Default DB path (if configurable) uses the git-ignored location.
3. A fresh run creates/uses the DB at the documented path.

### Priority
P1 / High

### Dependencies
- Depends on: `ETT-115`.

---

## EPIC: ETT-EPIC-002 — Developer productivity: reproducible tests and CI

### Jira Ticket (Task)
- **Jira**: `ETT-117` — Developer productivity: reproducible tests and CI
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-117

### Description
Make tests run reliably in a clean environment and in CI by installing dev dependencies and running `pytest` automatically.

Finding: **FND-002** — test execution failing in a clean environment due to missing `pytest`.

### Acceptance criteria
- CI runs `pytest` successfully on pull requests.
- Local docs provide a single command (or clearly documented steps) to run tests.
- CI uses pinned/declared dev dependencies (`requirements-dev.txt`).

### Priority
P1 / High

### Dependencies
None

---

## STORY: ETT-003 — Add CI workflow to install dev dependencies and run tests

### Jira Ticket (Task)
- **Jira**: `ETT-118` — Add CI workflow to install dev dependencies and run tests
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-118

### Description
Create a CI workflow (GitHub Actions or repository’s chosen CI) that:
- sets up Python version(s) used by the project,
- installs `requirements.txt` and `requirements-dev.txt`,
- runs `pytest`.

### Acceptance criteria
1. A CI workflow file exists in the repository (e.g., `.github/workflows/tests.yml`).
2. On push and PR, CI runs `pytest` and reports pass/fail.
3. Dependency installation uses `requirements-dev.txt` (and `requirements.txt` if separate).
4. CI run completes successfully on the default branch.

### Priority
P1 / High

### Dependencies
None

---

## TASK: ETT-004 — Add a single-command local test workflow (Makefile or documented script)

### Jira Ticket (Task)
- **Jira**: `ETT-119` — Add a single-command local test workflow (Makefile or documented script)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-119

### Description
Add either:
- a `Makefile` target (e.g., `make test`) and `make venv`/`make dev-install`, or
- a small script (e.g., `scripts/test.sh`) plus README instructions

so that a developer can run tests reproducibly without guessing dependencies.

### Acceptance criteria
1. README includes a “Run tests” section with a single command.
2. The command installs needed dev dependencies and runs `pytest`.
3. Command works on a fresh clone following documented steps.

### Priority
P2 / Medium

### Dependencies
- Can be done in parallel with: `ETT-118`.

---

## EPIC: ETT-EPIC-003 — Security/usability hardening: POST protection that won’t break clients

### Jira Ticket (Task)
- **Jira**: `ETT-120` — Security/usability hardening: POST protection that won’t break clients
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-120

### Description
Replace/adjust strict Origin/Referer enforcement so legitimate POST requests aren’t blocked while maintaining CSRF protections.

Finding: **FND-003** — `_origin_matches_host()` rejects POSTs when both `Origin` and `Referer` are absent.

### Acceptance criteria
- POST requests succeed in clients that omit Origin/Referer.
- CSRF risk is addressed with tokens or clearly documented mitigation.
- Automated tests cover the chosen behavior.

### Priority
P2 / Medium

### Dependencies
None

---

## STORY: ETT-005 — Implement CSRF token protection for POST routes

### Jira Ticket (Task)
- **Jira**: `ETT-121` — Implement CSRF token protection for POST routes
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-121

### Description
Add CSRF tokens to forms and validate them server-side.

If Flask-WTF is used:
- add CSRF config and secret key management,
- update templates to include CSRF token,
- remove/relax strict Origin/Referer requirement (or keep as defense-in-depth, but do not hard-fail when absent).

### Acceptance criteria
1. All form POSTs include a CSRF token and validate server-side.
2. When Origin/Referer headers are missing, POSTs still succeed if CSRF token is valid.
3. Invalid/missing CSRF token returns 403.
4. Tests cover:
   - valid POST with token
   - invalid/missing token
   - missing Origin/Referer but valid token

### Priority
P2 / Medium

### Dependencies
- May require adding a dependency (e.g., Flask-WTF).

---

## TASK: ETT-006 — SQLite busy timeout (and optional WAL) to reduce “database is locked” errors

### Jira Ticket (Task)
- **Jira**: `ETT-122` — SQLite busy timeout (and optional WAL) to reduce “database is locked” errors
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-122

### Description
Configure SQLite connections with a small timeout to reduce transient lock errors. Optionally enable WAL mode if compatible with the local-only model.

### Acceptance criteria
1. SQLite connections are created with a non-zero `timeout`.
2. (Optional) WAL mode is enabled and documented if chosen.
3. Add a regression test or documented manual reproduction steps confirming reduced lock failures.

### Priority
P3 / Low

### Dependencies
None

---

## Batch 5 (approved: analysis findings + 2 improvements)

## EPIC: ETT-EPIC-001 — Repository hygiene: remove committed SQLite database & standardize local data path

### Jira Ticket (Task)
- **Jira**: `ETT-123` — [EPIC] Repository hygiene: remove committed SQLite database & standardize local data path
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-123

### Description
Remove `src/data/expenses.db` from version control, add ignore rules, and ensure local DB lives in a git-ignored location.

Finding: **FND-001** — a SQLite database file appears committed at `src/data/expenses.db`.

### Acceptance criteria
- The SQLite DB file is not tracked in git.
- `.gitignore` prevents DB files from being committed in the future.
- App defaults/documentation clearly indicate where the DB file is created/used.
- Tests continue to run deterministically.

### Priority
P1 / High

### Dependencies
None

---

## TASK: Remove `src/data/expenses.db` from git tracking and add ignore rules

### Jira Ticket (Task)
- **Jira**: `ETT-124`
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-124

### Acceptance criteria
1. `src/data/expenses.db` is no longer tracked by git.
2. `.gitignore` prevents committing SQLite DB files in the intended data locations.
3. Repository still works when run from a fresh clone (DB created on first run).

### Priority
P1 / High

### Dependencies
None (tracked under `ETT-123` as related)

---

## TASK: Align README/config defaults with git-ignored DB location

### Jira Ticket (Task)
- **Jira**: `ETT-125`
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-125

### Acceptance criteria
1. README describes the DB location and indicates it should not be committed.
2. Default DB path (if configurable) uses the git-ignored location.
3. A fresh run creates/uses the DB at the documented path.

### Priority
P2 / Medium

### Dependencies
- Depends on: `ETT-124`

---

## EPIC: ETT-EPIC-002 — Local-only robustness: relax overly strict Host/port validation

### Jira Ticket (Task)
- **Jira**: `ETT-126` — [EPIC] Local-only robustness: relax overly strict Host/port validation
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-126

### Description
Finding: **FND-002** — `_host_is_allowed()` may reject legitimate local/proxied dev requests due to strict port equality checks.

### Acceptance criteria
- Local requests are allowed when hostname is allowed, even if port differs in common proxied/dev scenarios.
- The app remains local-only by policy (no accidental broadening of allowed hosts).
- Behavior is documented and covered by tests.

### Priority
P2 / Medium

### Dependencies
None

---

## STORY/TASK: Update `_host_is_allowed()` policy and add tests

### Jira Ticket (Task)
- **Jira**: `ETT-127`
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-127

### Acceptance criteria
1. Requests with `Host: localhost:<different_port>` are not rejected solely due to port mismatch.
2. Requests with non-local hostnames remain rejected.
3. Unit/integration tests cover allowed and rejected cases.
4. Documentation reflects the chosen policy.

### Priority
P2 / Medium

### Dependencies
None (tracked under `ETT-126` as related)

---

## EPIC: ETT-EPIC-003 — Feature: Export/Backup expenses (CSV)

### Jira Ticket (Task)
- **Jira**: `ETT-128` — [EPIC] Feature: Export/Backup expenses (CSV)
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-128

### Description
From improvement **IMP-001 (P1)**: add an endpoint/button to export filtered expenses as a downloadable CSV.

### Acceptance criteria
- Users can export expenses to CSV from the UI.
- Export respects existing filters.
- CSV output includes stable headers and proper escaping.

### Priority
P1 / High

### Dependencies
None

---

## STORY/TASK: Implement `GET /export.csv` for filtered expenses

### Jira Ticket (Task)
- **Jira**: `ETT-129`
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-129

### Acceptance criteria
1. Navigating to `/export.csv` downloads a CSV file.
2. CSV includes header row and one row per matching expense.
3. Export respects active filters (same as list view).
4. Special characters/commas/newlines in description are properly escaped.
5. Endpoint remains subject to the app’s local-only protections.

### Priority
P1 / High

### Dependencies
None (tracked under `ETT-128` as related)

---

## EPIC: ETT-EPIC-004 — Feature: Monthly totals summary view

### Jira Ticket (Task)
- **Jira**: `ETT-130` — [EPIC] Feature: Monthly totals summary view
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-130

### Description
From improvement **IMP-002 (P2)**: provide a summary view showing totals grouped by month (YYYY-MM) and optionally by category.

### Acceptance criteria
- Users can view monthly totals.
- Optional breakdown by category is available.
- Month rows can link to the filtered expense list.

### Priority
P2 / Medium

### Dependencies
None

---

## STORY/TASK: Add repository aggregation + UI page for monthly totals

### Jira Ticket (Task)
- **Jira**: `ETT-131`
  - URL: https://saagarchaudharidev302.atlassian.net/browse/ETT-131

### Acceptance criteria
1. `/summary` (or equivalent) renders monthly totals.
2. Totals match the sum of amounts in the database for each month.
3. Optional category breakdown either as separate table or nested rows.
4. Links from summary rows correctly filter the list view.
5. Tests cover aggregation correctness for at least two months and multiple categories.

### Priority
P2 / Medium

### Dependencies
None (tracked under `ETT-130` as related)
