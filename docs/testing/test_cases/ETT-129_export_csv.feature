Feature: Export expenses to CSV
  As a user
  I want to export expenses to CSV
  So that I can back up and analyze my expenses

  Background:
    Given the Expense Tracker app is running

  @ETT-129 @TC-001
  Scenario: Export CSV from the list page downloads a CSV with a header
    Given I am on the expense list page
    When I click the "Export CSV" link
    Then a CSV file download should start
    And the downloaded CSV should contain a header row "date,category,description,amount"

  @ETT-129 @TC-002
  Scenario: Export CSV includes newly created expense
    Given I am on the expense list page
    When I add an expense with date "2026-11-05" amount "12.34" category "Food" description "Lunch"
    And I click the "Export CSV" link
    Then the downloaded CSV should include a row with date "2026-11-05" amount "12.34" category "Food" description "Lunch"

  @ETT-129 @TC-003
  Scenario: Export CSV respects category filter
    Given I am on the expense list page
    And I have expenses in categories:
      | date       | amount | category | description |
      | 2026-11-01 | 10.00  | Food     | Groceries   |
      | 2026-11-02 | 20.00  | Travel   | Taxi        |
    When I filter the list by category "Food"
    And I click the "Export CSV" link
    Then the downloaded CSV should include a row with category "Food"
    And the downloaded CSV should not include any row with category "Travel"

  @ETT-129 @TC-004
  Scenario: Export CSV escapes commas and quotes in description
    Given I am on the expense list page
    When I add an expense with date "2026-11-06" amount "5.00" category "Other" description "Note with a comma, and a \"quote\""
    And I click the "Export CSV" link
    Then the downloaded CSV should include a row with description "Note with a comma, and a \"quote\""
