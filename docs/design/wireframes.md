# Wireframes & Interaction Flows

These are text wireframes for the two user-facing features: **Export CSV** and **Monthly Summary**.

## 1) List page (existing) — with Export CSV

### 1.1 Wireframe

```text
+-----------------------------------------------------------+
| Simple Expense Tracker                         [Summary]  |
+-----------------------------------------------------------+
| Filters:  Category [________]  Start [YYYY-MM-DD]         |
|           End      [YYYY-MM-DD]  [Apply]  [Clear]         |
|                                                           |
|                          [Export CSV]                     |
|                 (exports the current filtered list)       |
|                                                           |
| +------+------------+----------------------+------------+ |
| | Date | Category   | Description          | Amount     | |
| +------+------------+----------------------+------------+ |
| | ...  | ...        | ...                  | ...        | |
| +------+------------+----------------------+------------+ |
|                                                           |
| [Add Expense]                                              |
+-----------------------------------------------------------+
```

### 1.2 Interaction flow — Export CSV
1. User optionally sets filters (Category/Start/End) and clicks **Apply**.
2. User clicks **Export CSV**.
3. Browser downloads `expenses.csv`.
4. Export includes the same filtered rows shown on the page.

### 1.3 Notes
- Export link preserves current query string.
- Empty result exports header-only CSV.

---

## 2) Monthly Summary page (new)

### 2.1 Wireframe

```text
+-----------------------------------------------------------+
| Simple Expense Tracker                   [Expenses / List]|
+-----------------------------------------------------------+
| Monthly Summary                                            |
|                                                           |
| +----------+--------------+------------------------------+ |
| | Month    | Total        | Actions                      | |
| +----------+--------------+------------------------------+ |
| | 2026-11  |  1,234.56    | [View expenses]              | |
| | 2026-10  |    987.00    | [View expenses]              | |
| +----------+--------------+------------------------------+ |
|                                                           |
| (If no data) "No expenses yet. Add an expense to begin."   |
+-----------------------------------------------------------+
```

### 2.2 Interaction flow — View month details
1. User clicks **Summary** in the top navigation.
2. User sees totals grouped by month.
3. User clicks **View expenses** on a month row.
4. App navigates to list page with `start` and `end` set for that month.

---

## 3) Navigation changes
- Add a `Summary` link in the base layout (visible on all pages).
- On Summary page, include an `Expenses/List` link to return.

## 4) Accessibility / UX considerations
- Buttons/links have clear text labels.
- Export is a link (GET) so it is accessible and bookmarkable.
- Summary table uses standard `<table>` semantics.
