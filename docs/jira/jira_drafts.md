# Jira Drafts (Proposed)

> Note: These are **drafts only** for human approval. No Jira project key/issue IDs are assumed.
> Enhancement IDs used for traceability:
> - **ENH-001** Monthly Summary / Reports Dashboard
> - **ENH-002** CSV Export / Import

---

## EPIC: ENH-001 — Monthly Summary / Reports Dashboard

### Summary
Add a monthly reporting dashboard that summarizes spending and breaks it down by category.

### Business objective
Help users quickly understand where money is going each month (totals + category distribution) without exporting data.

### Description
Create a new Reports page that defaults to the current month and shows:
- Total spend for the selected month
- Category breakdown (sorted by spend)
- Handles “Uncategorized” consistently

### Expected business value
Improves budgeting insight and makes the application more actionable than a simple list.

---

### USER STORY (ENH-001-S1): Add Reports page entry point
**Summary:** Reports page is accessible from navigation

**User story:**
As a user,
I want to open a Reports page,
So that I can view summaries of my spending.

**Description:**
Add a new route and template for reports and link it in the base navigation.

**Acceptance criteria (G/W/T):**
- Given I am on any page, when I click “Reports”, then I see the Reports page.
- Given the Reports page loads, then it defaults to the current month.
- Given there are no expenses in the selected month, then the page shows “0” totals and an empty breakdown state (no errors).

**Priority:** High

**Tasks:**
- TASK: Add `/reports` route handler in `web.py`.
- TASK: Create `templates/reports.html` and update `base.html` navigation.

---

### USER STORY (ENH-001-S2): Month selector for reports
**Summary:** User can select month/year to view summaries

**User story:**
As a user,
I want to choose a month/year on the Reports page,
So that I can see spending summaries for any period.

**Acceptance criteria (G/W/T):**
- Given I am on Reports, when I choose a different month/year and submit, then totals and breakdown reflect the selected month.
- Given I provide an invalid month/year, when I submit, then I see a validation error message and no server error.

**Priority:** Medium

**Tasks:**
- TASK: Add validation for month/year query parameters (or form inputs) in `validation.py`.
- TASK: Update reports route to accept and persist selection.

---

### USER STORY (ENH-001-S3): Monthly total spend
**Summary:** Show total spend for selected month

**User story:**
As a user,
I want to see my total spending for the selected month,
So that I can track my overall budget.

**Acceptance criteria (G/W/T):**
- Given expenses exist in the selected month, when I open Reports, then I see the sum of amounts for that month.
- Given expenses include different categories, when I open Reports, then the monthly total equals the sum of all categories.

**Priority:** High

**Tasks:**
- TASK: Add service method `get_month_total(...)` in `service.py`.
- TASK: Add repository query in `repository.py` using SQL aggregation.

---

### USER STORY (ENH-001-S4): Category breakdown
**Summary:** Show spend grouped by category

**User story:**
As a user,
I want to see spending grouped by category for the selected month,
So that I can understand where money is going.

**Acceptance criteria (G/W/T):**
- Given expenses exist, when I open Reports, then I see a list/table of categories with totals.
- Given some expenses have a blank/NULL category, when I open Reports, then those amounts appear under “Uncategorized”.
- Given multiple categories exist, when I open Reports, then categories are sorted by total spend descending.

**Priority:** High

**Tasks:**
- TASK: Add repository query to group by category with Uncategorized handling.
- TASK: Add service method returning data structure suitable for template rendering.
- TASK: Render breakdown on `reports.html`.

---

### USER STORY (ENH-001-S5): Add tests for reports
**Summary:** Automated tests cover report calculations and edge cases

**User story:**
As a maintainer,
I want automated tests for reports,
So that changes do not break monthly summaries.

**Acceptance criteria (G/W/T):**
- Given test data across multiple months, when tests run, then monthly totals match expected sums.
- Given Uncategorized cases, when tests run, then Uncategorized totals are correct.
- Given empty month, when tests run, then reports return zero/empty structures without errors.

**Priority:** Medium

**Tasks:**
- TASK: Add unit tests for repository/service aggregation.
- TASK: Add integration test for `/reports` response status and content.

---

## EPIC: ENH-002 — CSV Export / Import (Data Portability)

### Summary
Enable exporting expenses to CSV and importing expenses from CSV with validation.

### Business objective
Allow users to back up data, move between machines, and work with spreadsheet tools.

### Description
Add:
- CSV export endpoint to download expenses
- CSV import flow that accepts a CSV file and imports **valid rows while skipping invalid rows** (partial import), returning a clear row-level error report.

### Expected business value
Improves trust, portability, and integration with Excel/Google Sheets.

---

### USER STORY (ENH-002-S1): Export expenses to CSV
**Summary:** Download expenses as CSV

**User story:**
As a user,
I want to export my expenses as a CSV file,
So that I can back up and analyze them externally.

**Acceptance criteria (G/W/T):**
- Given I am on the expense list page, when I click “Export CSV”, then my browser downloads a `.csv` file.
- Given filters are applied on the list page, when I export, then the CSV contains only the filtered results (if implemented as “export current view”).
- Given the CSV is downloaded, then it includes a header row and consistent columns (e.g., date, amount, category, description).

**Priority:** High

**Tasks:**
- TASK: Add export route (e.g., `/export.csv`) in `web.py`.
- TASK: Add service method to produce CSV content from a list of expenses.
- TASK: Add UI link/button on list page.

---

### USER STORY (ENH-002-S2): Import expenses from CSV (partial import)
**Summary:** Upload CSV to import expenses; valid rows imported, invalid rows reported

**User story:**
As a user,
I want to import expenses from a CSV file,
So that I can restore or migrate my data.

**Description:**
Import behavior is **partial import**:
- Valid rows are imported.
- Invalid rows are skipped.
- User receives a summary: imported count, skipped count, and row-numbered errors.

**Acceptance criteria (G/W/T):**
- Given I upload a well-formed CSV, when I submit import, then all rows are added as expenses.
- Given the CSV has some invalid rows (bad date/amount), when I import, then valid rows are imported and invalid rows are skipped.
- Given invalid rows exist, when import completes, then I see row numbers and error reasons for each skipped row.
- Given the CSV is missing required columns, when I import, then no rows are imported and I see a clear error message.

**Priority:** High

**Tasks:**
- TASK: Add import form page (e.g., `/import`) with file upload.
- TASK: Add CSV parsing + validation in `service.py`/`validation.py`.
- TASK: Add repository insert calls for imported rows (batch where feasible).
- TASK: Add tests covering partial import behavior.

