
# EPMCDMETST-71369: Expense Tracker web app (create, list, filter, edit, delete)

## Summary
Adds a single-user, local-only expense tracker built with Python, Flask and SQLite. Users can record, list, filter, edit and delete personal expenses. The app binds to `127.0.0.1` only, with debug off. It also includes the SDLC workflow documents (requirements, architecture, ADRs, plan, reviews, verification report).

## Jira reference
EPMCDMETST-71369 (workflow `WF-EPMCDMETST-71369-20261116`). Story text: `docs/user-story.md`.

## Requirements / ACs addressed
AC-001 to AC-016 and REQ-NFR-001 to REQ-NFR-004 (see `docs/requirements.md`). All pass in `docs/verification-report.md`:
- Create with validation and confirmation: AC-001 to AC-005
- List, newest date first, empty-state message: AC-006 to AC-009
- Update and delete with confirmation: AC-010, AC-011
- Filters (category, date range, combined) and clear filters: AC-012, AC-013
- Hidden unique IDs; operations only on existing records; graceful errors: AC-014 to AC-016
- NFRs: no sensitive information exposed, data integrity, meaningful messages, unit and integration tests

## Implementation details
- Layers under `src/expense_tracker/`: `validation.py`, `repository.py` (SQLite, parameterized queries), `service.py`, `web.py` (routes), `app.py` (app factory, error handling, Host/Origin checks), `__main__.py` (loopback-only launcher), plus Jinja templates.
- Create, update and delete use POST with redirect-after-POST. Delete needs a confirmation page.
- Security: Host allowlist (localhost and 127.0.0.1, port checked), Origin/Referer check on state-changing requests, escaped output, whitelisted `msg` values, generic 500 page, minimal log policy (operation name and exception class only; ADR 0004).
- Decisions: `docs/decisions/0001` to `0004` (platform and stack, SQLite persistence, layering/ordering/validation, log content policy). Architecture: `docs/architecture.md` (rev 2).
- Dependencies are pinned: Flask in `requirements.txt`; pytest and pip-audit in `requirements-dev.txt`.
- `.gitignore` now ignores `data/` (the default database location).
- Run and test instructions are in `README.md`.

## Testing
Verification Pass at code commit `0503174` (`docs/verification-report.md`):
- `python -m pytest -v` exit 0: `244 passed in 2.71s` (0 failed, 0 skipped)
- `python -m pytest -q` (second run) exit 0: `244 passed in 2.55s`
- `python -m pytest --collect-only -q tests/integration`: 87 integration tests (so 157 unit)
- Live run with curl on a temporary database: bound to `127.0.0.1:8765` only, create returned 303, list order and filters correct, `Host: evil.example` returned 400, unknown ID returned 404 with no trace or path in body or log.
- Dependency audit: the verification agent's `pip-audit` run did not complete (`Failed to upgrade pip` in its temporary venv). The Orchestrator then ran `python -m pip_audit -r requirements.txt` on 2026-11-17 and reported "No known vulnerabilities found". This result is recorded in `docs/workflow-state.md`, not in the verification report.

Currency: HEAD is `047938f`; commits `d9e2d93`, `e4a61e1` and `047938f` are docs-only on top of the verified `0503174`. No file under `src/`, `tests/`, `requirements*.txt`, `pytest.ini` or `README.md` changed between the two.

## Review summary
- Design review: round 2 Approve (0 Blocker/Major).
- Code review: round 2 Approve (`docs/code-review.md`). The Minor findings FND-016 (HTTP error status/headers), FND-017 (repository-failure web tests) and FND-018 (rename `list` to `list_expenses`) were fixed in `0503174`. FND-012 to FND-014 were confirmed addressed.
- Gates: G1 requirements approved 2026-11-16; G2 architecture re-approved 2026-11-16 (rev 2). G3 (this PR) approved by the user 2026-11-17 ("Approve push and PR").

## Known limitations and follow-ups
- FND-019 (Info, open): the error page back link is hard-coded to `/` rather than `url_for`. Harmless today.
- FND-021 (Info, won't fix): Origin/Referer is compared to the Host as an exact string, so it fails closed on case or default-port differences. Browsers send normalized values.
- Live checks used curl, not a browser. The delete confirmation and cancel flow was verified only by integration tests.
- No lint, type-check or build command is configured. No performance, accessibility or browser-compatibility checks were run (none required).
- "Today" for rejecting future dates is the server's local date; there is no time zone handling.
- Logs are intentionally minimal (ADR 0004), so diagnosing failures may need a reproduction.
- Single user with no authentication. Do not expose the port beyond the local machine.

## Checklist
- [x] Source `development`, target `main`; no merge performed by agents
- [x] Requirements (G1) and architecture (G2) approved
- [x] Code review Approve with no open Blocker/Major
- [x] Verification Pass; 244 tests passed at `0503174` (later commit is docs-only)
- [x] Dependency audit clean (run by Orchestrator, 2026-11-17)
- [x] No secrets, `.env` files or build outputs in the diff
- [x] G3: user approval to push and create the PR (2026-11-17, HEAD `047938f`)
- [ ] User reviews and merges

🤖 Generated with [Claude Code](https://claude.com/claude-code)
