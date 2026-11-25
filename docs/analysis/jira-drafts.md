# Jira drafts (2)

- **ID:** AN-001
- **Type:** Story
- **Summary:** Add export of expenses to CSV (respects current filters)
- **Description:** Users need a simple way to export their recorded expenses for reporting and sharing. Add a CSV export of the expense list that respects the same filter parameters as the list page.
- **Acceptance criteria:**
  - From the expenses list page, the user can trigger an “Export CSV” action.
  - The exported CSV includes headers and one row per expense: `expense_date`, `amount`, `category`, `description`.
  - Export respects current filters (category/start/end) and ordering matches the list view.
  - Export returns a downloadable file response and does not error for at least 1,000 rows.
- **Priority:** Medium

- **ID:** AN-002
- **Type:** Story
- **Summary:** Add backup and restore for the local SQLite expense database
- **Description:** The app is local-only and stores data in a SQLite file. Provide a simple backup and restore workflow so users can protect their data and move it between machines.
- **Acceptance criteria:**
  - User can initiate a database backup and receive a backup file (or copy) without exposing sensitive data in logs.
  - User can restore from a backup file into the configured `EXPENSE_DB_PATH` and the app continues to function.
  - Restore is safe: invalid/corrupt backup is rejected with a user-friendly error.
  - Add at least one automated test covering successful backup/restore (happy path).
- **Priority:** Medium
