/*
A call-back function is a function passed into another function as an argumrnt,
and it is invoked after a specific task is completed.

*/

function display()      //callback function
{
    console.log("Item is displayed")
}

function show(callback)
{
    console.log("showcase the product")
    callback()
}
show(display)   

console.log("***************** call-back ***************")


function cook(callback)
{
    console.log("cooking chicken")
    callback()
}
function serve()
{
    console.log("food is ready to serve")
}
cook(serve)

console.log("***************** callback - Cooking2  ***************")


function cook1(callback,food)
{
    //this.food = food
    console.log("cooking ",food)
    callback()
}
function serve1()
{
        console.log("food is ready to serve")
}
cook1(serve1,"chicken")

console.log("***************** callback - addition  ***************")


function add(callback,a,b)
{
    let sum = a+b
    callback(sum)
}
function displayResult(sum)
{
    console.log(sum)
}
add(displayResult,3,5)


//HW
console.log("***************** callback - employee  ***************")

function empDetails(callback,name,salary)
{
    console.log("name: ",name+" salary: ",salary)
    callback()
}
function welcome()
{
    console.log("Welcome! Have a nice day..")
}
empDetails(welcome,"James",36000)

/*
Callback hell:
callback hell happens when we have many callbacks nested inside other callbacks,
making the code difficult to read, understand and maintain. 
it is also called the pyramid of doom because the code starts looking like a pyramid.
*/