# Code Review Report — development branch

Date: 2026-11-26

Scope: Review changes on `development` (current HEAD) against approved requirements and plan.

Approved references:
- Jira drafts: `docs/analysis/jira_drafts.md`
- Implementation plan: `docs/plan/implementation_plan.md`
- Design docs: `docs/design/*`

## Review baseline
- Branch: `development`
- HEAD commit: `c2160fe` — `ETT-127 Rework: robust Host parsing incl IPv6; restore SQLite thread safety`

## What changed since last review
This review focuses on verifying the rework addressing prior High findings:
- **HIGH-1** (Host parsing robustness + IPv6 handling)
- **HIGH-2** (SQLite `check_same_thread=False`)

## Verification
- Automated tests:
  - `python -m pytest -q`
  - Result (per implementation report): **257 passed**

## Requirements/plan alignment (targeted)
### ETT-127 — Host validation policy and tests
- Plan/LLD intent: hostname allowlist is primary control; do not reject solely due to port mismatch.
- Current implementation:
  - Added `_extract_hostname()` supporting `host`, `host:port`, `[ipv6]`, `[ipv6]:port`.
  - Allowed hostnames include `localhost`, `127.0.0.1`, and IPv6 loopback `::1`.
  - `_host_is_allowed()` uses extracted hostname and rejects invalid host formats.
- Tests added for:
  - IPv4/localhost allow
  - bracketed IPv6 loopback allow
  - non-local deny

### SQLite thread safety
- Plan intent: avoid cross-thread connection sharing.
- Current implementation: uses SQLite default `check_same_thread=True` (by removing `check_same_thread=False`).

## Findings

### Critical (0)
None.

### High (0)
None.

### Medium (1)

#### MED-1 — `_host_is_allowed()` contains redundant/unreachable logic (minor maintainability)
**Files:**
- `src/expense_tracker/app.py`

**What:**
After checking `hostname in ALLOWED_HOSTNAMES`, the function performs:
```python
if ":" not in hostname and not _HOST_RE.fullmatch(hostname):
    return False
return False
```
The final `return False` makes the regex block redundant for correctness; and because non-local hostnames return False anyway, this block currently does not change behavior.

**Impact:**
- Low runtime risk; but increases cognitive load and may confuse future edits.

**Recommendation:**
- Simplify to:
  - `return hostname in ALLOWED_HOSTNAMES`
  - If you want malformed host rejection, enforce it before allowlist checks (and add tests).

### Low (2)

#### LOW-1 — Unit tests import private functions from app module
**Files:**
- `tests/unit/test_request_security.py`

**What:**
Tests import `_extract_hostname` and `_host_is_allowed` (private by convention).

**Impact:**
- Acceptable for unit tests, but can make refactors noisier.

**Recommendation:**
- Keep as-is if intentional; alternatively, test via request handling behavior (integration) if you want to decouple.

---

#### LOW-2 — IPv6 support decision should be mentioned in docs (if not already)
**Files:**
- `README.md` (potential)

**What:**
Implementation now explicitly supports IPv6 loopback `::1`.

**Impact:**
- Minor: users might not realize IPv6 loopback works or is supported.

**Recommendation:**
- Add a short note in local-only security section if one exists.

## Overall assessment
- **Approved for Human Approval Gate** for the previously blocking issues.
- No remaining High/Critical findings.
