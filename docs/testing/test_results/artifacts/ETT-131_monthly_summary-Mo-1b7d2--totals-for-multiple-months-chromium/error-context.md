# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ETT-131_monthly_summary.spec.ts >> Monthly Summary >> TC-006 @ETT-131 Summary page includes totals for multiple months
- Location: tests\ETT-131_monthly_summary.spec.ts:15:3

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f5e1]:
  - navigation [ref=f5e2]:
    - link "Expenses" [ref=f5e3] [cursor=pointer]:
      - /url: /
    - link "Add expense" [ref=f5e4] [cursor=pointer]:
      - /url: /expenses/new
    - link "Summary" [ref=f5e5] [cursor=pointer]:
      - /url: /summary
  - main [ref=f5e6]:
    - heading "Add expense" [level=1] [ref=f5e7]
    - generic [ref=f5e8]:
      - paragraph [ref=f5e9]:
        - generic [ref=f5e10]:
          - text: Amount
          - textbox "Amount" [active] [ref=f5e11]: "20.00"
      - paragraph [ref=f5e12]:
        - generic [ref=f5e13]:
          - text: Category
          - combobox "Category" [ref=f5e14]:
            - option "Select a category" [selected]
            - option "Food"
            - option "Transport"
            - option "Housing"
            - option "Utilities"
            - option "Entertainment"
            - option "Health"
            - option "Shopping"
            - option "Other"
      - paragraph [ref=f5e15]:
        - generic [ref=f5e16]:
          - text: Description
          - textbox "Description" [ref=f5e17]
      - paragraph [ref=f5e18]:
        - generic [ref=f5e19]:
          - text: Date
          - textbox "Date" [ref=f5e20]
      - generic [ref=f5e21]:
        - button "Save" [ref=f5e22] [cursor=pointer]
        - link "Cancel" [ref=f5e23] [cursor=pointer]:
          - /url: /
```