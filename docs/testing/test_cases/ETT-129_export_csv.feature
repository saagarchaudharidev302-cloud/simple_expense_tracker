Feature: Export expenses to CSV

  @ETT-129 @TC-004
  Scenario: Download CSV with header row
    Given the application is running
    When I download the CSV export
    Then the response status code should be 200
    And the response content type should include "text/csv"
    And the first CSV row should be the header "date,amount,category,description"

  @ETT-129 @TC-005
  Scenario: Export includes a newly created expense
    Given the application is running
    And I have created an expense with date "2026-11-01" amount "12.34" category "Food" description "Lunch"
    When I download the CSV export
    Then the CSV should contain a row for date "2026-11-01" amount "12.34" category "Food" description "Lunch"

  @ETT-129 @TC-006
  Scenario: Export respects category filter
    Given the application is running
    And I have created an expense with date "2026-11-02" amount "10.00" category "Food" description "Snack"
    And I have created an expense with date "2026-11-02" amount "20.00" category "Travel" description "Taxi"
    When I download the CSV export filtered by category "Food"
    Then the CSV should contain a row for category "Food"
    And the CSV should not contain a row for category "Travel"

  @ETT-129 @TC-007
  Scenario: Export escapes commas and quotes in description
    Given the application is running
    And I have created an expense with date "2026-11-03" amount "1.23" category "Misc" description "He said, \"hello\""
    When I download the CSV export
    Then the CSV should include a quoted description field
