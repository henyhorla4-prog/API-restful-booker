Feature: Shadow DOM
  As a tester
  I want to interact with controls inside a shadow root
  So that the generated GUID can be validated

  Scenario: Generate and copy a GUID from the shadow DOM component
    Given I open the Shadow DOM page
    When I generate a new GUID
    And I copy the generated GUID
    Then the clipboard should match the generated GUID
