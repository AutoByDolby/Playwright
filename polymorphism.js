/*
Polymorphism:
    Polymorphism is a oops concept that means one method can have multiple forms or behaviour.
In Javascript, it is commonly achived through method overriding, where child classes provide there own implementation of a parent class method.

*/
console.log("***************** Method Overriding ***************")

class Animal
{
    sound()
    {
        console.log("Animal sounds")
    }
}
class Dog extends Animal
{
    sound()
    {   
        super.sound()
        console.log("Dog bark")
    }
    
}
let dg = new Dog()
dg.sound()