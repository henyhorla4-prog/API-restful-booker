Feature: Client Side Delay
  As a tester
  I want the framework to wait for delayed client-side content
  So that the test remains stable

  Scenario: Reveal and click the delayed success message
    Given I open the Client Side Delay page
    When I trigger the client-side delay
    Then the delayed message should be displayed
