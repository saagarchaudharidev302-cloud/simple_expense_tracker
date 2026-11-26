Feature: Local-only host validation
  The application should only accept requests that resolve to local hostnames.

  @ETT-127 @TC-001
  Scenario: Allow localhost with any port
    Given the application is running
    When I request the home page with Host header "localhost:9999"
    Then the response status code should be 200

  @ETT-127 @TC-002
  Scenario: Allow 127.0.0.1 with any port
    Given the application is running
    When I request the home page with Host header "127.0.0.1:1234"
    Then the response status code should be 200

  @ETT-127 @TC-003
  Scenario: Reject non-local host
    Given the application is running
    When I request the home page with Host header "example.com"
    Then the response status code should be 400
