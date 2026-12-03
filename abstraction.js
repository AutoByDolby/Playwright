/*
Abstraction:
Abstraction is an oops concept that hides the internal implementation details and 
shows only the neccessary functionality to the user.

*/

class Car
{
    start()
    {
        this.checkEngine()
        console.log("Car started")
    }
    checkEngine()
    {
        console.log("checking engine")
    }
}
let cr = new Car()
cr.start()

//HW - 
console.log("***************** HW- Network and calling phone number - Abstraction ***************")
class PhoneCall
{
    phNum
    makeCall(phoneNumber)
    {
        this.phNum = phoneNumber
        this.connectNetwork()
        console.log("Calling ", this.phNum)
    }
    connectNetwork()
    {
        console.log("Connecting to the network")
    }
}
let ph = new PhoneCall()
ph.makeCall("7012254211")

console.log("***************** Washing Machine - Abstraction ***************")

class WashingMachine
{
    start()
    {
        this.fillWater()
        this.washCloths()
        console.log("washing completed")
    }
    fillWater()
    {
        console.log("filling water")
    }
    washCloths()
    {
        console.log("washing cloths")
    }
}
let wash = new WashingMachine()
wash.start()

console.log("***************** user validation - Abstraction ***************")
class Login
{

    loginUser(username,password)
    {
        this.validateUser(username,password)
        console.log("Login successfull")

    }
    validateUser(username,password)
    {
        if(username=="admin"&& password == "1234abc")
        {
            console.log("User validated")
        }

    }
}
let log = new Login()
log.loginUser("admin","1234abc")