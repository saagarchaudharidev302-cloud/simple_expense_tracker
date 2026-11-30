# Jira Issue Drafts — expense_tracker_test (ETT)

> Source: `docs/analysis/analysis_report.md`
>
> Note: Drafts only (not published/transitioned).

---

## EPIC: ETT-EPIC-001 — Repository hygiene: remove committed SQLite database & standardize local data path

### Summary
Remove `src/data/expenses.db` from version control, add ignore rules, and ensure local DB lives in a git-ignored location.

### Description
Analysis finding **FND-001** identified that a SQLite database file appears committed at `src/data/expenses.db`.

This epic removes the DB artifact from the repository, adds `.gitignore` protections, and updates documentation/config defaults so developers run with a clean, local DB under a git-ignored `data/` directory.

### Business value
- Avoid accidental leakage of personal expense data.
- Improve reproducibility across dev/test environments.
- Reduce merge conflicts and repo bloat.

### Acceptance criteria (epic)
- The SQLite DB file is not tracked in git.
- `.gitignore` prevents DB files from being committed in the future.
- App defaults/documentation clearly indicate where the DB file is created/used.
- Tests continue to run deterministically.

### Priority
P1 / High

### Dependencies
None

---

## TASK: ETT-001 — Remove `src/data/expenses.db` from git tracking and add ignore rules

### Summary
Stop tracking the committed SQLite database file and prevent reintroduction.

### Description
- Remove `src/data/expenses.db` from git tracking (do not delete local developer DBs).
- Add `.gitignore` entries for `*.db` (scoped appropriately) and/or `data/`.
- If the folder must exist, add `.gitkeep`.

### Business value
Prevents data leakage and makes environments reproducible.

### Acceptance criteria
1. `src/data/expenses.db` is no longer tracked by git.
2. `.gitignore` prevents committing SQLite DB files in the intended data locations.
3. Repository still works when run from a fresh clone (DB created on first run).

### Priority
P1 / High

### Dependencies
None

#### Subtasks
- **ETT-001a:** Update `.gitignore` to ignore DB artifacts (`*.db` and/or `data/` directory)
- **ETT-001b:** Remove tracked DB file from git index (keep local file if needed)
- **ETT-001c:** Add `data/.gitkeep` (or similar) if directory presence is required

---

## TASK: ETT-002 — Align README/config defaults with git-ignored DB location

### Summary
Ensure docs and defaults point to a local, git-ignored database path.

### Description
Update README and any configuration defaults to ensure the DB path is outside `src/` and under a git-ignored directory (e.g., `./data/expenses.db`).

### Business value
Reduces confusion for contributors and prevents reintroducing the DB artifact under source directories.

### Acceptance criteria
1. README describes the DB location and indicates it should not be committed.
2. Default DB path (if configurable) uses the git-ignored location.
3. A fresh run creates/uses the DB at the documented path.

### Priority
P2 / Medium

### Dependencies
- Depends on ETT-001.

---

## EPIC: ETT-EPIC-002 — Local-only robustness: relax overly strict Host/port validation

### Summary
Adjust Host validation to avoid rejecting legitimate local run modes while preserving local-only safety.

### Description
Analysis finding **FND-002** observed `app.py::_host_is_allowed()` requires both:
- `hostname in {127.0.0.1, localhost}` AND
- `port == SERVER_PORT` (derived from `request.environ['SERVER_PORT']`).

In some proxy/dev setups the `Host` header may not match `SERVER_PORT`, causing unexpected 400 responses.

This epic relaxes/removes the port equality check (or documents it clearly) while keeping the hostname allowlist.

### Business value
- Fewer surprising 400 errors during local development.
- Better compatibility with common dev tooling (reverse proxy, IDE run configs).

### Acceptance criteria (epic)
- Local requests are allowed when hostname is allowed, even if port differs in common proxied/dev scenarios.
- The app remains local-only by policy (no accidental broadening of allowed hosts).
- Behavior is documented and covered by tests.

### Priority
P2 / Medium

### Dependencies
None

---

## STORY: ETT-003 — Update `_host_is_allowed()` policy and add tests

### Summary
As a developer, I want local requests to be accepted across common local configurations without weakening the local-only restriction.

### Description
- Modify host validation so it does not hard-require `Host` port to equal `SERVER_PORT`, or make the check conditional/configurable.
- Keep `localhost`/`127.0.0.1` allowlist as the primary control.
- Add/adjust automated tests for the updated behavior.
- Update README (or a SECURITY section) to explain supported run modes.

### Business value
Reduces false negatives that block normal usage.

### Acceptance criteria
1. Requests with `Host: localhost:<different_port>` are not rejected solely due to port mismatch.
2. Requests with non-local hostnames remain rejected.
3. Unit/integration tests cover allowed and rejected cases.
4. Documentation reflects the chosen policy.

### Priority
P2 / Medium

### Dependencies
None

#### Subtasks
- **ETT-003a:** Decide policy (remove port check vs make configurable)
- **ETT-003b:** Implement policy change in `app.py`
- **ETT-003c:** Add tests covering host validation cases
- **ETT-003d:** Update documentation (README/SECURITY) describing supported local-only modes

---

## EPIC: ETT-EPIC-003 — Feature: Export/Backup expenses (CSV)

### Summary
Add a CSV export endpoint/button for backing up or analyzing expenses externally.

### Description
From improvement **IMP-001 (P1)**: add an endpoint/button to export filtered expenses as a downloadable CSV.

### Business value
- Enables easy backups.
- Allows analysis in Excel/Google Sheets.
- Improves portability for users.

### Acceptance criteria (epic)
- Users can export expenses to CSV from the UI.
- Export respects existing filters (date range/category/search if present).
- CSV output includes stable headers and proper escaping.

### Priority
P1 / High

### Dependencies
- May depend on clarifying filter parsing reuse in `web.py`/service layer.

---

## STORY: ETT-004 — Implement `GET /export.csv` for filtered expenses

### Summary
As a user, I want to download my expenses as a CSV file so I can back them up or analyze them.

### Description
- Add route `GET /export.csv`.
- Reuse the existing filter parsing used by the list page.
- Produce a CSV with headers: `date,category,description,amount`.
- Ensure correct content type and download filename.

### Business value
High-value user feature with minimal UI complexity.

### Acceptance criteria
1. Navigating to `/export.csv` downloads a CSV file.
2. CSV includes header row and one row per matching expense.
3. Export respects active filters (same as list view).
4. Special characters/commas/newlines in description are properly escaped.
5. Endpoint remains subject to the app’s local-only protections.

### Priority
P1 / High

### Dependencies
None

#### Subtasks
- **ETT-004a:** Add repository/service method to fetch filtered data for export (or reuse existing listing)
- **ETT-004b:** Implement CSV streaming response in Flask
- **ETT-004c:** Add tests for CSV export content and filtering
- **ETT-004d:** Add UI link/button for export on list page

---

## EPIC: ETT-EPIC-004 — Feature: Monthly totals summary view

### Summary
Add a monthly totals (and optional category breakdown) summary page.

### Description
From improvement **IMP-002 (P2)**: provide a summary view showing totals grouped by month (YYYY-MM) and optionally by category.

### Business value
- Converts raw entries into actionable insights.
- Encourages continued usage with minimal added complexity.

### Acceptance criteria (epic)
- Users can view monthly totals.
- Optional breakdown by category is available.
- Month rows can link to the filtered expense list.

### Priority
P2 / Medium

### Dependencies
- None (can be implemented independently of export).

---

## STORY: ETT-005 — Add repository aggregation + UI page for monthly totals

### Summary
As a user, I want to see totals per month (and by category) so I can track spending trends.

### Description
- Add repository method aggregating totals by month using `substr(expense_date, 1, 7)` (YYYY-MM).
- Optionally also group by `category`.
- Add a new route/view (e.g., `/summary`) rendering a simple table.
- Add links from a month (or month+category) row to the existing list view with filters applied.

### Business value
Provides immediate insight without requiring external tools.

### Acceptance criteria
1. `/summary` (or equivalent) renders monthly totals.
2. Totals match the sum of amounts in the database for each month.
3. Optional category breakdown either as separate table or nested rows.
4. Links from summary rows correctly filter the list view.
5. Tests cover aggregation correctness for at least two months and multiple categories.

### Priority
P2 / Medium

### Dependencies
None

#### Subtasks
- **ETT-005a:** Add repository query for monthly totals (and by-category totals if included)
- **ETT-005b:** Add service method and route/controller
- **ETT-005c:** Add template for summary page
- **ETT-005d:** Add tests for aggregation and navigation links
