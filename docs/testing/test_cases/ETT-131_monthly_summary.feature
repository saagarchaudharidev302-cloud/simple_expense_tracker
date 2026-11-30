Feature: Monthly totals summary
  Users can view monthly totals and navigate to filtered expense lists.

  Background:
    Given the Simple Expense Tracker web app is running locally

  @JIRA_ETT-131 @TEST_TC-ETT-131-001
  Scenario: Summary page shows totals for at least two months
    Given I have added expenses across two different months
    When I open the summary page
    Then I should see monthly totals for both months

  @JIRA_ETT-131 @TEST_TC-ETT-131-002
  Scenario: Summary totals match the sum of expenses
    Given I have added multiple expenses within the same month
    When I open the summary page
    Then the total for that month should equal the sum of the expense amounts

  @JIRA_ETT-131 @TEST_TC-ETT-131-003
  Scenario: Summary month link filters the list page
    Given I have added expenses within a month
    When I click the month link from the summary page
    Then the expense list should be filtered to that month
