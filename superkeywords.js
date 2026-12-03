/*
super: 
> super keyword is used in a child class to access the parent class properties
> super is used to call the parent class constructor or access the parent class methods.

super() - Calls the parent constructor
super.methodName() - calls the parent methods

*/

class Animal
{
    eat()
    {
        console.log("eating")
    }
}
class Dog extends Animal
{
    walk()
    {
              
        console.log("Walking")
        super.eat()     // invoke parent class method
        
    }

}
let dg = new Dog()
dg.walk()
//dg.eat()
console.log("***************** Vehicle - super keyword ***************")

class Vehicle
{
    types()
    {
        console.log("2 types of vehicle")
    }
}
class Car extends Vehicle
{
    wheels()
    {
        super.types()
        console.log("four wheel vehicle")
    }
}
let cr = new Car()
cr.wheels()
