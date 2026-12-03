//Playwright
/*
playwright is an open source automation testing framework developed by Microsoft.
It is mainly used to automate and test web application
Playwright can automate: web browsers, mouse actions(click,hover,rightclick, drag and drop etc),
     forms and input field, multiple windows or tabs, alerts or dialogues, frames, assertions,
     API testing, visual testing

 Browsers: Chromium, firefox, webkit
 Languages: JavaScript, TypeScript, Java, Python, .net

 playwright.config.js
    playwright.config.js is the central configuration file of the playwright project.
    It is used to manage settings such as test directory, browser, timeout, screenshot, videos,
    report and other test execution options.


feature                     Selenium                            playwright
                    browser automation tool              modern browser automation framework
Languages       Java,Python,C#,Javascript,Ruby              jS,tS,java,Python,.net
browsers            chrome,firefox,edge,safari              chromium,firefox,webkit
speed                           slower                             generally faster
auto waiting        not build-in for all operations         Build - in operations
wait handling       explicit,implicit,fluent wait         automatic waiting + explicit wait when require
locators            id,name,classname,css,xpath etc        general locators + special locators
Screenshot            requires additional setup                   Build-in setup
video recording       require additional setup                    Build-in setup

12/11/2026
POM - it is a page design pattern used in playwright automation testing to organize code,reduse duplication,
and to make test script easier to maintain.
Q. why do we use POM?
    Suppose we are testing the sourse demo website,
    we need to test login with valid credentials, invalid credentials etc.
    without POM, we might write same locators and login steps repeatedly in every test cases.
    with POM, we write the locators and reusable methods in one page class and call them from multiple testcases.

    advantages:
    > code reusablility
    > less code duplication
    > easy maintanance
    
> Page design technique we use is POM(Page Object Model) - 

eg:Login
    loginpage.js - Page contains locators and reusable methods.
    login.spec.js - test class contains test cases and validations.




*/