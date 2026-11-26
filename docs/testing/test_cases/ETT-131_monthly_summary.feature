Feature: Monthly totals summary

  @ETT-131 @TC-008
  Scenario: Summary page loads
    Given the application is running
    When I open the monthly summary page
    Then the response status code should be 200
    And I should see the page title containing "Summary"

  @ETT-131 @TC-009
  Scenario: Summary shows totals for multiple months
    Given the application is running
    And I have created an expense with date "2026-10-15" amount "10.00" category "Food" description "Oct"
    And I have created an expense with date "2026-10-20" amount "5.00" category "Travel" description "Oct2"
    And I have created an expense with date "2026-11-01" amount "7.00" category "Food" description "Nov"
    When I open the monthly summary page
    Then I should see month "2026-10" with total "15.00"
    And I should see month "2026-11" with total "7.00"

  @ETT-131 @TC-010
  Scenario: Summary month links navigate to filtered list
    Given the application is running
    And I have created an expense with date "2026-11-05" amount "3.00" category "Food" description "LinkTest"
    When I click the summary link for month "2026-11"
    Then I should be on the expense list page
    And the page URL should include "start=2026-11-01"
