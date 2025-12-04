Feature: OneMain Financial Homepage

  As a user
  I want to visit the OneMain Financial homepage
  So that I can see the main content and navigation

  Scenario: Verify homepage loads with correct branding and title
    Given I navigate to the OneMain Financial homepage
    Then I should see the OneMain Financial logo
    And the logo should link to the homepage
    Then I should see the "Money today" heading

  Scenario: Verify navigation bar has all required links
    Given I navigate to the OneMain Financial homepage
    Then I should see the NavBar with 4 links
    And The following NavBar links should be visible with correct hrefs
      | linkText       | href            |
      | Personal Loans | /personal-loans |
      | Credit Cards   | /credit-cards   |
      | Branches       | /branches       |
      | Resources      | /resources      |

  Scenario: Verify homepage sub-titles are displayed
    Given I navigate to the OneMain Financial homepage
    Then I should see the "Clear and easy from start to finish" subheading
    Then I should see the "In your corner" subheading
    Then I should see the "Get ahead and stay ahead" subheading
    Then I should see the "Get the money you need to move you forward" subheading

