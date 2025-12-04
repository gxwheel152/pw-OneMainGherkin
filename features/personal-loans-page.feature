Feature: OneMain Financial Personal Loans Page

  As a user
  I want to visit the OneMain Financial Personal Loans Page
  So that I can see the content and navigation
  
  Scenario: Verify that the Personal Loans page loads with correct branding and titles
    Given I navigate to the OneMain Financial homepage
    When I click on the "Personal Loans" link in the navigation bar 
    Then I should see the OneMain Financial logo
    And the logo should link to the homepage
    Then I should see the text "personal-loans" in the URL
    And I should see the hero section with the "Personal Loans" heading and the "The money you need, as soon as one hour after loan closing1" subheading

  Scenario: Verify navigation bar links on the Personal Loans page
    Given I navigate to the OneMain Financial homepage
    When I click on the "Personal Loans" link in the navigation bar 
    Then I should see the NavBar with 4 links
    And The following NavBar links should be visible with correct hrefs
      | linkText       | href            |
      | Personal Loans | /personal-loans |
      | Credit Cards   | /credit-cards   |
      | Branches       | /branches       |
      | Resources      | /resources      |

