Feature: OneMain Financial Resources Page

  As a user
  I want to visit the OneMain Financial Resources Page
  So that I can see the content and navigation
  
  Scenario: Verify that the Resources page loads with correct branding and titles
    Given I navigate to the OneMain Financial homepage
    When I click on the "Resources" link in the navigation bar 
    Then I should see the OneMain Financial logo
    And the logo should link to the homepage
    Then I should see the text "resources" in the URL
    And I should see the hero section with the "Educational Resources" heading and the "Personal finance made easy" subheading

  Scenario: Verify navigation bar on the Resources page has all required links
    Given I navigate to the OneMain Financial homepage
    When I click on the "Resources" link in the navigation bar 
    Then I should see the NavBar with 4 links
    And The following NavBar links should be visible with correct hrefs
      | linkText       | href            |
      | Personal Loans | /personal-loans |
      | Credit Cards   | /credit-cards   |
      | Branches       | /branches       |
      | Resources      | /resources      |
