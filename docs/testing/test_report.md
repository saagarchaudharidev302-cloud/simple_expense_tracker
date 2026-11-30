# Test Report

Date: 2026-11-26  
Branch: `development`

## Scope
Validation of implemented stories/features as described in:
- `docs/analysis/jira_drafts.md`
- `docs/plan/implementation_plan.md`
- `docs/design/`

Primary feature areas covered by existing automated tests:
- Repository path/initialization behavior and errors
- Validation logic (inputs, filtering)
- Web routes and security/error handling
- Export/reporting behaviors (where present in integration suite)

## Test execution

### Automated tests (pytest)
Command:
```bash
.venv\Scripts\python -m pytest -q
```
Result:
- **243 passed**
- Duration: **2.22s**

Raw output:
```
243 passed in 2.22s
```

## Acceptance-level scenarios (Gherkin)
These scenarios are used as QA acceptance checks (mapped to existing integration/unit coverage where possible).

### Feature: Data storage path
- Scenario: Uses default SQLite DB in project directory when no override is provided
  - Given the app is started with no DB path environment/config override
  - When the repository is initialized
  - Then the database file is created/used under the project directory

- Scenario: Uses configured DB path when provided
  - Given a valid DB path is configured
  - When the app initializes
  - Then it uses that path and creates the DB if missing

### Feature: Host validation
- Scenario: Accepts common local development hosts
  - Given the user runs the app on localhost or 127.0.0.1
  - When the app validates the host
  - Then it allows the request

- Scenario: Rejects invalid Host header values
  - Given a request with an invalid Host header
  - When host validation runs
  - Then the request is rejected with an error

### Feature: CSV export
- Scenario: Export returns CSV with correct headers
  - Given there are expenses stored
  - When the user requests CSV export
  - Then the response is `text/csv` and includes expected columns

### Feature: Monthly summary
- Scenario: Monthly summary shows totals grouped by month
  - Given multiple expenses across different months
  - When the user views the monthly summary
  - Then totals are grouped by month and summed correctly

## Notes / gaps
- This repo currently relies on pytest unit/integration tests. There is no Playwright/E2E harness present.
- If browser-level testing is required, add Playwright as a separate approved change (not introduced here to avoid new dependencies).
