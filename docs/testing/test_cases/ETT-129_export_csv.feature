Feature: Export expenses as CSV
  Users can export filtered expenses as a downloadable CSV.

  Background:
    Given the Simple Expense Tracker web app is running locally

  @JIRA_ETT-129 @TEST_TC-ETT-129-001
  Scenario: Export CSV downloads with correct headers
    Given I have added at least one expense
    When I download the CSV export
    Then the response should be a CSV file with header "date,category,description,amount"

  @JIRA_ETT-129 @TEST_TC-ETT-129-002
  Scenario: Export respects category filter
    Given I have added expenses in categories "Food" and "Travel"
    When I download the CSV export filtered by category "Food"
    Then the CSV should include only the "Food" expenses

  @JIRA_ETT-129 @TEST_TC-ETT-129-003
  Scenario: Export properly escapes commas and newlines
    Given I have added an expense with a description containing commas and a newline
    When I download the CSV export
    Then the CSV should preserve the description content via CSV escaping
