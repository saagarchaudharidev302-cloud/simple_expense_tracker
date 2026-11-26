Feature: Monthly summary page
  As a user
  I want to view monthly totals
  So that I can understand spending per month

  Background:
    Given the Expense Tracker app is running

  @ETT-131 @TC-005
  Scenario: Summary page shows a monthly totals table
    Given I am on the summary page
    Then I should see a heading "Monthly Summary"
    And I should see a table of monthly totals

  @ETT-131 @TC-006
  Scenario: Summary page includes totals for multiple months
    Given I have expenses across multiple months:
      | date       | amount | category | description |
      | 2026-10-31 | 10.00  | Food     | October     |
      | 2026-11-01 | 20.00  | Travel   | November    |
    When I am on the summary page
    Then I should see a month row for "2026-11" with total "20.00"
    And I should see a month row for "2026-10" with total "10.00"

  @ETT-131 @TC-007
  Scenario: Summary page month links navigate to the filtered list view
    Given I have an expense with date "2026-11-15" amount "7.00" category "Food" description "Mid-month"
    When I click the month link for "2026-11" on the summary page
    Then I should be on the expense list page
    And the date filter should include expenses within the selected month

  @ETT-131 @TC-008
  Scenario: Summary page handles no expenses without errors
    Given there are no expenses
    When I am on the summary page
    Then I should see a message indicating there is no summary data
    And I should not see an error
