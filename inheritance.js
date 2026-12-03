/*
Inheritance
Inheritance is an oops concept where one class can acquire the properties and methods of another class.
Types:
> Single Inheritance - One chile class inherits from one parant class.
syntax:
    class Parent
    {
        //properties and methods
    }

    class Child extends Parent
    {
    
    }

> Multilevel Inheritance - Multilevel inheritance happens through multiple level(one class inherts from another class, and a third class inherits from the second class)
syntax:

    class GrandParent
    {
    
    }
    class Parent extends GrandParent
    {
    
    }
    class Child extends Parent
    {
    
    }

> Hirarchical Inheritance - Hierarchical Inheritance means multiple child classes inherit from the same parent class.
syntax:
    class Parent
    {
    
    }
    class Child1 extends Parent
    {
    
    }
    class Child2 extends Parent
    {
    
    }

> Multiple Inheritance

*/

class Parent     // also called as Super class or Base class
{
    hair()
    {
        console.log("black")
    }
}

class Child extends Parent   // also called as Sub class or Derived class
{
    eyes()
    {
        console.log("brown colour eyes")
    }
}

let ch = new Child()
ch.eyes()
ch.hair()

console.log("***************** Inheritance ***************")

class Car
{
    start()
    {
        console.log("Car started")
    }
}
class Bike extends Car
{
    horn()
    {
        console.log("press horn")
    }
}

let bk = new Bike()
bk.start()
bk.horn()


console.log("***************** Inheritance ***************")

class Person
{
    constructor(name)
    {
        this.name = name
    }
    displayName()
    {
        console.log("name: ",this.name)
    }

}
class Employee extends Person
{
    displayJob()
    {
        console.log("Job : Software tester")
    }

}

let emp = new Employee("Mathew")
emp.displayJob()
emp.displayName()

console.log("*****************Multilevel Inheritance ***************")
class Animal
{
    eat()
    {
        console.log("eating")
    }
}
class Dog extends Animal
{
    bark()
    {
        console.log("barking")
    }
}
class Puppy extends Dog
{
    play()
    {
        console.log("Playing")
    }
}
let pp = new Puppy()
pp.play()
pp.bark()
pp.eat()
console.log("*****************Tree Flower and Fruit - Multilevel Inheritance ***************")

class Tree
{
    branch()
    {
        console.log("long branches")
    }
}
class Flower extends Tree
{
    smell()
    {
        console.log("sweet smell")
    }
}
class Fruit extends Flower
{
    taste()
    {
        console.log("sweet")
    }
    
}
let frt = new Fruit()
frt.branch()
frt.smell()
frt.taste()


//HW
console.log("*****************Using constructor - Multilevel Inheritance ***************")

class Company
{
    constructor(empName,empRole)
    {
        this.empName = empName
        this.empRole = empRole
    }
    details()
    {
        console.log("Name: ",this.empName)
        console.log("Job role: ",this.empRole)
    }
}
class HumanResourse extends Company
{
    interviewResult()
    {
        console.log("Interview passed")
    }
}
class employee1 extends HumanResourse
{
    offerDetails()
    {
        console.log("Test Analyst role with better salary")
    }
}
let emp1 = new employee1("Derrik","Test Analyst")
emp1.details()
emp1.interviewResult()
emp1.offerDetails()


console.log("***************** Hirarchical Inheritance ***************")
class Collage
{
    liberary()
    {
        console.log("College Library")
    }
}
class ComputerDept extends Collage
{
    compLab()
    {
        console.log("Computer Lab")
    }
}
class MechanicalDept extends Collage
{
    MechLab()
    {
        console.log("Mechanical Lab")
    }
}
let ml = new MechanicalDept()
ml.MechLab()
ml.liberary()
let cl = new ComputerDept()
cl.compLab()
cl.liberary()

class Animal1
{
    forest()
    {
        console.log("Wild animals")
    }
}
class Dog1 extends Animal1
{
    bark()
    {
        console.log("barking sound")

    }
}
class Cat1 extends Animal1
{
    meow()
    {
        console.log(" cat sounds meow")
    }
}
let ct = new Cat1()
ct.meow()
ct.forest()

let dg = new Dog1()
dg.bark()
dg.forest()


