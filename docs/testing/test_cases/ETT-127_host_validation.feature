Feature: Local-only host validation
  As a maintainer
  I want host validation to allow localhost on any port
  So that local development works reliably while remaining local-only

  Background:
    Given the Expense Tracker app is running

  @ETT-127 @TC-009
  Scenario: Requests with Host localhost and arbitrary port are allowed
    When I request the expense list page with Host header "localhost:1234"
    Then the response status should be 200

  @ETT-127 @TC-010
  Scenario: Requests with Host 127.0.0.1 and arbitrary port are allowed
    When I request the expense list page with Host header "127.0.0.1:9999"
    Then the response status should be 200

  @ETT-127 @TC-011
  Scenario: Requests with non-local Host are rejected
    When I request the expense list page with Host header "example.com"
    Then the response status should be 400
