/*
BDD - Behaviour driven development
BDD in pR is an approach of writing test in a business readable format, usually using gherkin syntax such as given, when, then.

Cucumber - Its a BDD framework or tool use to write testcase in a simple,humaan readable language called gherkin.
Main keywords in cucumber:
    > Feature - functionality being tested
    > Scenario - individual test case
    > Given - Pre condition
    > When - Action
    > Then - expected result
    > And - additional step

Feature: Login functionality
Scenario: Login with valid credential
Given user is on the login page.
When user enters valid username and password
And user clicks the login button
Then user should see the home page.

Folder Name - features
 File Name - login.feature

 login.feature - It is a feature file, it contains test scenarios, written in BDD format, using keywords like
 Feature, Scenario, When, Given, Then. It is written in simple english. Even non -technical users can understand.
 It describes application behaviour: It explains how login fn should work.

Folder name - Step definition
 file name - login.steps.js
    login.step.js is called the step definition file, it contains the actual automation code for the each steps return inside the feature file.


difference between login.feature and login.steps.js

                       login.feature                               login.step.js
                contains test scenarios                          contains automation code
                written in english                                 written in js
            easy for business users                            easy for automation testers
            uses Given, When, Then etc                      uses playwright + cucumber code.


Cucumber Hooks
BeforeAll - runs only one before all scenarios.
AfterAll - executes one time all the scenarios are completed
Before - This hook execute before each scenario.
After - This hook execute after each scenario
BeforeStep - This hook execute before every step in a scenario
AfterStep - This hook execute after every step in a scenario.

*/