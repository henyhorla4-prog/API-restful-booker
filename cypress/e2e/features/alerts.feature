Feature: Alerts
  As a tester
  I want to handle alert, confirm, and prompt dialogs
  So that the dialog workflow is automated end to end

  Scenario: Accept all browser dialogs with a custom prompt value
    Given I open the Alerts page
    When I accept the alert dialog
    And I accept the confirm dialog
    And I submit the prompt dialog with "custom answer"
    Then the prompt result alert should mention "custom answer"
