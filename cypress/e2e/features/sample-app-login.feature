Feature: Sample App login
  As a tester
  I want to validate the sample app login form
  So that authentication behaviour is covered with BDD tests

  Background:
    Given I open the Sample App page

  Scenario: Successful login with valid credentials
    When I log in with username "demoUser" and password "pwd"
    Then I should see the login status "Welcome, demoUser!"

  Scenario: Failed login with an invalid password
    When I log in with username "demoUser" and password "bad-password"
    Then I should see the login status "Invalid username/password"
