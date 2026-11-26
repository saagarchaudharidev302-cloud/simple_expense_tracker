# Code Review Report — development branch

Date: 2026-11-26

Scope: Review changes on `development` (current HEAD) against approved requirements and plan.

Approved references:
- Jira drafts: `docs/analysis/jira_drafts.md`
- Approved requirements: `docs/requirements/approved_requirements.md`
- Implementation plan: `docs/plan/implementation_plan.md`
- Design docs: `docs/design/*`

## Scope notes
- `development` HEAD commit: `dcec392` — documentation only (`docs/implementation/*`).
- Functional stories (ETT-124/125/127/129/131) were implemented in earlier commits on the branch and are included in this review as part of the branch state.

## Verification
- Automated tests executed in repo venv:
  - `C:\Users\SagarChaudhary\Documents\simple_expense_tracker\.venv\Scripts\python -m pytest -q`
  - Result: **243 passed in 2.16s**

## Requirements/plan alignment (high level)
- ETT-124/125 (DB path + repo hygiene): Present on branch per plan; docs indicate default DB path is `data/expenses.db`.
- ETT-127 (relax Host/port validation): Implemented per plan intent (hostname allowlist primary; port mismatch no longer blocks typical local usage). Remaining concern: parsing robustness for IPv6/bracketed hosts.
- ETT-129 (CSV export): `/export.csv` exists and is covered by tests (per previous report); remaining concerns relate to streaming/charset (non-blocking unless required).
- ETT-131 (Monthly summary): `/summary` exists with aggregation; verify UX details (month→list links) match acceptance criteria.

## Findings

### Critical (0)
None.

### High (2)

#### HIGH-1 — Host validation is not robust for IPv6 / bracketed hosts and can mis-parse hostname
**Files:**
- `src/expense_tracker/app.py`

**What:**
Host parsing logic uses string splitting that is fragile for IPv6 literals and bracketed host formats (e.g., `Host: [::1]:5000`) and any host containing multiple `:` characters.

**Impact:**
- Legitimate local requests over IPv6 loopback may be rejected.
- Ambiguous parsing can lead to inconsistent allow/deny behavior on malformed Host headers.

**Recommendation:**
- Make hostname extraction explicit and safe:
  - If host starts with `[`, extract up to `]`.
  - Else split from the right on a single `:` to remove port.
- Decide policy for IPv6:
  - Either support loopback (`::1`) explicitly and test it, or explicitly reject IPv6 hosts and document that restriction.
- Add tests for bracketed IPv6 host cases aligned with the chosen policy.

---

#### HIGH-2 — SQLite connection created with `check_same_thread=False` increases risk of cross-thread misuse
**Files:**
- `src/expense_tracker/repository.py`

**What:**
SQLite connections are created with `check_same_thread=False`.

**Impact:**
- If a repository/connection is accidentally shared across threads (common with threaded Flask dev server or WSGI), this can lead to concurrency bugs and potential data corruption.
- Removes SQLite’s built-in protection that would fail fast.

**Recommendation:**
- Prefer `check_same_thread=True` and ensure connection lifecycle is per-request/per-operation.
- If this setting is only needed for shared-cache in-memory tests, confine it to tests or document and enforce non-shared repository usage.

### Medium (4)

#### MED-1 — IPv6 scope comment/policy not enforced and not covered by tests
**Files:**
- `src/expense_tracker/app.py`
- `tests/*` (security/host tests)

**What:**
IPv6 behavior is implicitly determined by parsing rather than explicitly supported or explicitly rejected.

**Impact:**
Risk of regressions and unclear local-only security policy.

**Recommendation:**
Add explicit handling + tests aligned to the security posture.

---

#### MED-2 — CSV export builds full CSV in memory (non-streaming)
**Files:**
- `src/expense_tracker/web.py`

**What:**
CSV is generated into `StringIO` then returned as a complete response body.

**Impact:**
Potential memory spike for unusually large local datasets.

**Recommendation:**
Consider streaming via a generator + `Response(stream_with_context(...))`, or document that exports are intended for small local datasets.

---

#### MED-3 — Security/logging regression risk: reduced coverage for error-path logging/sanitization
**Files:**
- `tests/integration/test_errors_and_security.py`

**What:**
Some previously broader coverage for error handling/logging appears reduced (per earlier review notes).

**Impact:**
If approved requirements include explicit logging/sanitization guarantees, reduced tests may allow regressions.

**Recommendation:**
Cross-check against `docs/requirements/approved_requirements.md`; if still required, reintroduce minimal targeted tests for:
- no traceback leakage to client
- safe error messages

---

#### MED-4 — Minor-units currency assumption not explicitly documented
**Files:**
- `src/expense_tracker/service.py`
- `src/expense_tracker/repository.py`

**What:**
Aggregation uses minor units (good), but the assumption that amounts are 2-decimal currencies is implicit.

**Impact:**
Low near-term; potential confusion if extending to other currencies.

**Recommendation:**
Add a short comment/doc note stating the assumption.

### Low (4)

#### LOW-1 — Multiple Jira draft files may cause confusion
**Files:**
- `docs/analysis/jira-drafts.md`
- `docs/analysis/jira_drafts.md`
- `docs/jira/jira_drafts.md`

**Impact:**
Reviewers may reference the wrong source of truth.

**Recommendation:**
Consolidate or add a single canonical doc with links.

---

#### LOW-2 — `.gitignore` build ignore specificity
**Files:**
- `.gitignore`

**What:**
`/build/` vs `build/` behavior can be surprising if tools emit nested build directories.

**Recommendation:**
Ensure `dist/`, `*.egg-info/`, and any tool-specific outputs are ignored as intended.

---

#### LOW-3 — CSV response charset not explicit
**Files:**
- `src/expense_tracker/web.py`

**Impact:**
Some clients may misinterpret non-ASCII text.

**Recommendation:**
Set `Content-Type: text/csv; charset=utf-8`.

---

#### LOW-4 — Summary page month rows may not link back to filtered list view (UX/AC drift)
**Files:**
- `src/expense_tracker/templates/summary.html`
- `src/expense_tracker/web.py`

**Impact:**
Minor deviation from ETT-131 acceptance criteria if navigation links are required.

**Recommendation:**
Add links from month rows to list view with appropriate `start`/`end` query params.

## Overall assessment
- Test suite is green.
- Branch largely aligns to the approved plan.
- **Not ready for approval** until High severity items are addressed or explicitly accepted (notably host parsing robustness and SQLite thread-safety configuration).
