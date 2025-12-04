Feature: OneMain Financial Credit Cards Page

  As a user
  I want to visit the OneMain Financial Credit Cards Page
  So that I can see the content and navigation
  
  Scenario: Verify that the Credit Card page loads with correct branding and titles
    Given I navigate to the OneMain Financial homepage
    When I click on the "Credit Cards" link in the navigation bar 
    Then I should see the OneMain Financial logo
    And the logo should link to the homepage
    Then I should see the text "credit-cards" in the URL
    And I should see the hero section with the "Introducing the OneMain Financial BrightWay® credit card" heading and the "Turn your payments into progress." subheading

  Scenario: Verify navigation bar on the Credit Cards page has all required links
    Given I navigate to the OneMain Financial homepage
    When I click on the "Credit Cards" link in the navigation bar 
    Then I should see the NavBar with 4 links
    And The following NavBar links should be visible with correct hrefs
      | linkText       | href            |
      | Personal Loans | /personal-loans |
      | Credit Cards   | /credit-cards   |
      | Branches       | /branches       |
      | Resources      | /resources      |
