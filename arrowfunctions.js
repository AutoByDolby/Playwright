/*

An arrow function is a shorter syntax or defining a function in js.
It was introduced in ES6 and uses the arrow symbol ( => ).

Two types:
1. Non parameterized arrow functions
    syntax:
    const functionName = () =>
    {
        
    }

*/
console.log("**********Non Parameterised arrow function**********")
const display = () =>
{
    console.log("Hello")
}
display()
console.log("**********Non Parameterised arrow function with return**********")

/*
syntax:
const functionName = () =>
{
    return value
}
*/

const show = () =>
{
    return "Hello Dolby"

}
console.log(show())

console.log("********** Parameterised arrow function**********")

/*
2. Parameterized arrow functions

syntax:
const functionName = (parameter1,parameter2) =>
{
    
}


*/

const details = (name1) =>
{
    console.log("Hello ",name1)
}

details("dolby")
console.log("********** Parameterised arrow function with return**********")

/*
syntax:
const functionName = (parameter1,parameter2) =>
{
    
    return value
}


*/
const add = (a,b) =>
{
    return a+b
}
console.log(add(1,2))


