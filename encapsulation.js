/*
encapsulation:
encapsulation is the proccess of wrapping data and methods together inside a class and restricting direct access to the data.
In Javascript, encapsulation can be achived using private fields and getter and setter methods.
encapsulation - Data hiding + control access

getter(get) - Used to get or read a value.
setter(set) - Use to set or change a value.

*/
console.log("***************** Encapsulation ***************")

class Student
{
    #name = "Dolby"         //private field (#)

    getName()           // getter method
    {
        return this.#name
    }
}
let st = new Student()
console.log(st.getName())
//console.log(st.name)       // not possible

console.log("***************** employee - Encapsulation ***************")

class Employee
{
    #name

    constructor(name)
    {
        this.#name = name
    }

    getName()
    {
        return this.#name
    }
}

let emp = new Employee("Markus")
console.log(emp.getName())

console.log("***************** getter and setter - Encapsulation ***************")

class Person
{
    #name
    constructor(name)
    {
        this.#name = name
    }
    getName()
    {
        return this.#name
    }
    setName(newName)
    {
        this.#name = newName
    }

}
let pr = new Person("John")
console.log(pr.getName())
pr.setName("Arjun")
console.log(pr.getName())

console.log("***************** getter and setter - Encapsulation ***************")

class Person1
{
    #name
    setName(name)
    {
        this.#name = name
    }
    getName()
    {
        return this.#name
    }

}
let p1 = new Person1()
p1.setName("Jacob")
console.log(p1.getName())

console.log("***************** employee details using getter & setter - Encapsulation ***************")

class employee1
{

    #name
    #salary
    setDetails(name,salary)
    {
        this.#name = name
        this.#salary = salary
    }

    getDetails()
    {
        return [this.#name, this.#salary]
        
    }
}
let e1 = new employee1()
e1.setDetails("Don",55000)
console.log(e1.getDetails())




