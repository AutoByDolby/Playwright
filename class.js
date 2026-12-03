/*
syntax:

class ClassName
{

}

*/

class Student
{
    display()
    {
        console.log("Hello Student")
    }
}

let obj = new Student()
obj.display()

/*
syntax:
let objectName = new ClassName()
*/

console.log("***************** class with properties ***************")

class Employee
{
    empName = "John"
    empAge = 45

    display()
    {
        console.log(this.empName, this.empAge)
    }
}

let emp = new Employee()
emp.display()