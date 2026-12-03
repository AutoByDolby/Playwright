Feature: Ecommerce validation

@regression
Scenario: Placing order for a product in the shoping card application.
Given the username "standard_user" and password "secret_sauce" and click on login button.
When the dashboard is displayed and the product "Sauce Labs Backpack" is added to cart and click on the button to move to mycart.
Then the mycart is displayed and click on the checkout button.
When the shipping details are entered and continue button is clicked.
Then the summary page is displayed.
When the finishbutton is clicked
Then the product is ordered and to get a message - Thank you for your order!

@validation
Scenario Outline: Invalid login to shopping cart application
Given Login to shoping cart application using invalid username "<uname>" and password "<pass>"
Then verify the error message displayed

Examples:
    |uname        |pass        |
    |standarduser |secret_sauce|

