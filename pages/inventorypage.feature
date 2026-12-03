Feature: Inventory page

Scenario: Verify inventory items count for different users

Given user is on application login page
When user logs in with username "<username>" and password "<password>"
Then user should see "<results>"
And inventory item count should be "<count>"

Examples:
    | username                  | password      | results         | count |
    | standard_user             | secret_sauce  | Inventory page  | 6     |
    | locked_out_user           | secret_sauce  | error message   | 0     |
    | performance_glitch_user   | secret_sauce  | Inventory page  | 6     |