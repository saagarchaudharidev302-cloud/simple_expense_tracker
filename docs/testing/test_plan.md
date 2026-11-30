# Test Plan — Simple Expense Tracker Enhancements

Status: IMPLEMENTED (Testing phase)

## Scope
This test plan validates the approved enhancements implemented in the Development phase:

1. Relaxed Host validation
2. CSV export endpoint (`GET /export.csv`)
3. Monthly summary page (`GET /summary`)
4. Repository hygiene / standardized DB path behavior (sanity)

Out of scope: new features not included in approved plan/design; CSV import.

## Test Levels
- Unit tests (pytest)
- Integration tests (Flask test client)
- Manual/smoke checks where automation is not present

## Environments
- Local Windows dev environment
- Python environment managed by existing project tooling

## Entry Criteria
- Development work merged to local `development` branch
- Planning and Design approvals are recorded as approved (per workflow)

## Exit Criteria
- All automated tests in scope pass
- New/updated tests cover the new endpoints/behaviors
- Test report and results recorded in `docs/testing/`

## Test Cases (high-level)
### Host validation
- Requests from `localhost` and `127.0.0.1` are accepted even if port differs
- Requests from invalid Host headers are rejected (unchanged security posture)

### CSV export
- `GET /export.csv` returns `text/csv`
- Response includes header row and expected columns
- Filters (date range/category, etc. if supported) are respected

### Monthly summary
- `GET /summary` renders successfully
- Totals per month are correct for seeded data
- Handles empty dataset gracefully

### DB path/repo hygiene (sanity)
- App can start with local DB under configured path
- DB file is not required to be committed
