/*
Module:
A Module is a javascript file that contains variables, functions and classes that can be exported and imported into another files.

CommonJS and ESmodules are two different module systems in js use to organise and share code.
CommonJS uses require() and module.exports, while ESmodules use import and export.
ESmodules are the standardized modern javascript module system and are commonly used in modern application and Playwright projects.

CommonJS: Its a older module system.

math.js
function add(a,b)
{
    return a+b
}
module.exports = add

test.js
const sum = require("./math")
console.log(add(2,4))

ESmodule

math.js
export function add(a,b)
{
    return a+b
}

test.js
import {add} from "./math.js"
console.log(add(1,2))

console.log(******************************************)
loginPage.js
class LoginPage
{
    login(username,password)
    {
        console.log(username)
        console.log(password)
    }

    logOut()
    {
     console.log("Log out")
    }
}
module.exports = LoginPage

test.js
const LoginPage = require("./LoginPage")
const lp = new LoginPage()
lp.login("admin","abc123")
lp.logOut()

ESmodule:
loginPage.js
export class LoginPage
{
    login(username,password)
    {
        console.log(username)
        console.log(password)
    }

    logOut()
    {
     console.log("Log out")
    }
}

test.js
import {LoginPage} from "./LoginPage.js"
const lp = new LoginPage()
lp.login("admin","abc123")
lp.logOut()




*/
