Feature: Local-only host validation
  The application must remain local-only while avoiding false rejections for valid local Host headers.

  Background:
    Given the Simple Expense Tracker web app is running locally

  @JIRA_ETT-127 @TEST_TC-ETT-127-001
  Scenario: Allow localhost with a different port in Host header
    When I open the home page using a localhost Host header with a non-matching port
    Then the page should load successfully

  @JIRA_ETT-127 @TEST_TC-ETT-127-002
  Scenario: Allow 127.0.0.1 with a different port in Host header
    When I open the home page using a 127.0.0.1 Host header with a non-matching port
    Then the page should load successfully

  @JIRA_ETT-127 @TEST_TC-ETT-127-003
  Scenario: Reject non-local Host header
    When I open the home page using a non-local Host header
    Then I should see a 400 Bad Request response
