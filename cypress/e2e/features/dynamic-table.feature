Feature: Dynamic Table
  As a tester
  I want to compare table and summary values
  So that the dynamic table is validated reliably

  Scenario: Chrome CPU value matches the warning label
    Given I open the Dynamic Table page
    Then the Chrome CPU values should match
