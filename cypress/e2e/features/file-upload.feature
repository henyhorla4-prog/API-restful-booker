Feature: File Upload
  As a tester
  I want to validate upload interactions in the embedded upload app
  So that both browse and drag-drop flows are covered

  Background:
    Given I open the File Upload page

  Scenario: Upload a file using the browse control
    When I upload "sample-upload.txt" using the browse control
    Then "sample-upload.txt" should appear in the uploaded file list

  Scenario: Upload a file using drag and drop
    When I upload "sample-upload.txt" using drag and drop
    Then "sample-upload.txt" should appear in the uploaded file list
