console.log("**************************** non parameterised function*******************************")
function display():void
{
    console.log("good morning")
}
display()

console.log("**************************** non parameterised function with return*******************************")
function show():string
{
    return "Hello"
}
console.log(show())

function show1():string
{
    return "Hai"
}
let sh:string = show1()
console.log(sh)

console.log("****************************  parameterised function*******************************")
function greet(name:string):void
{
    console.log(name)
}
greet("John")

console.log("****************************  parameterised function with return*******************************")
function add(a:number,b:number):number
{
    return a+b
}
console.log(add(2,4))

function vote(age:number):string
{
    if(age>=18)
    {
        return "eligible to vote"
    }
    else
    {
        return "not eligible to vote"
    }
}
console.log(vote(12))


//HomeWorks
//