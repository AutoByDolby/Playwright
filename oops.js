// OOPs - stands for Object Oriented Programming System. It is a programming approch where we organise our program using objects and classes.
//class - A class is a template or blueprint use to create object.
//Object - An object in javascript is a collection of properties and methods stored as key value pairs.

//const { Component } = require("react")

//Object literals: An object literal is an object created directly using curly brackets
//syntax
/*
let objectName = {
key1: value 1,
key2: value 2}

*/

let student = {
    name: "Dolby",
    age: 28
}
console.log(student.name)
console.log(student.age)

// student - Object
// name & age - properties
// dolby &28 - property values
//{ } - defines the object literals
// objectName.propertyName -  to access the property value inside the class.

console.log("******************** object literal with function ****************************")
/*
Normal
syntax: 
methodName: function()
{

}

short-hand

syntax:
methodName()   
{

}

*/
let employee = {
    name : "john",
    
    display:function()
    {
        console.log("employee name is ",this.name)
    }

}
employee.display()

console.log("******************** Calculator - object literal with multiple function ****************************")
let calculator = {
    add:function(a,b)
    {
        return a+b
    },

    subtract:function(a,b)
    {
        return a-b
    },

    multiply:function(a,b)
    {
        return a*b
    }
}

console.log(calculator.add(3,5))
console.log(calculator.subtract(8,7))
console.log(calculator.multiply(7,2))

console.log("******************** Short-hand method ****************************")
let person ={
    name: "Alan",
    age: 23,

    details()
    {
        console.log("details are ", this.name+" "+this.age)
    }
}
person.details()


//HW - printing first name and last name together
console.log("******************** HW - print first name and last name using function inside object ****************************")

let printName = {
    firstName: "John",
    lastName: "Jacob",

    fullName()
    {
        console.log(this.firstName+" "+this.lastName)
    }
}
printName.fullName()




console.log("******************** modify object property ****************************")
let student1 = {
    name: "Maria",
    age: 32
}
console.log(student1.name)
console.log(student1.age)

student1.age = 36                   // Modify
console.log(student1.age)

student1.course = "playwright"     // Add a new property
console.log(student1)

delete student1.age                // Delete a property
console.log(student1)







