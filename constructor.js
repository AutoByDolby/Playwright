/*
Construct :
> Used to initialize an object.
> It is automatically called when using new.
> constructor name is always "constructor" inside a class.
> It can accept parameters.
> It is a special type of method/function.
> A class can have only one constructor.
> Javascript does not support constructor overloading.
> A constructor can contain statements and can call methods.
> If no constructor is written, javascript provide default constructor behaviour.

Types:
1. Non Parameterized constructor ( Default constructor )
    > A constructor that doesnot have any parameter.
    syntax:

    constructor()
    {
    
    }

2. Parameterized constructor
    syntax:

    constructor(parameter 1, parameter 2)
    {
    
    }

*/

console.log("***************** Non Parameterized constructor ***************")

class Student
{
    constructor()
    {
        console.log("new class started")

    }

}
let st = new Student()

console.log("***************** Parameterized constructor ***************")

class Person
{
    constructor(name,age)
    {
        this.name = name
        this.age = age

    }


}
let per = new Person("Jacob",24)
console.log(per.name)
console.log(per.age)

console.log("***************** Parameterized constructor - consturctor and method ***************")

class Employee
{
    constructor()
    {
        this.name = "Manu"
        this.age = 34
    }

    show()
    {
        console.log(this.name,this.age)
    }

}
let emp = new Employee()
emp.show()

console.log("***************** Parameterized constructor - method calling ***************")

class Student1
{
    constructor(name,age)
    {
        this.name = name
        this.age = age
        let a = "John"               // cannot be called outside this constructor.
        console.log(a)
        this.show()                 // calling method here

    }

    show()
    {
        console.log(this.name,this.age)

    }


}
let st1 = new Student1("Rahul", 44)
//st1.show()



