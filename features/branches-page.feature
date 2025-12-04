Feature: OneMain Financial Branches Page

  As a user
  I want to visit the OneMain Financial Branches Page
  So that I can see the content and navigation
  
  Scenario: Verify that the Branches page loads with correct branding and titles
    Given I navigate to the OneMain Financial homepage
    When I click on the "Branches" link in the navigation bar 
    Then I should see the OneMain Financial logo
    And the logo should link to the homepage
    Then I should see the text "branches" in the URL
    And I should see the hero section with the "Branches" heading and the "Find one of our 1,300 nationwide branches near you" subheading

  Scenario: Verify navigation bar on the Branches page has all required links
    Given I navigate to the OneMain Financial homepage
    When I click on the "Branches" link in the navigation bar 
    Then I should see the NavBar with 4 links
    And The following NavBar links should be visible with correct hrefs
      | linkText       | href            |
      | Personal Loans | /personal-loans |
      | Credit Cards   | /credit-cards   |
      | Branches       | /branches       |
      | Resources      | /resources      |
