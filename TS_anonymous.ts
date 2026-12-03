/*
An anonymous function in typescript is a function without a function name. it is usually assigned to a variable. 

*/
console.log("*********************anonymous function - non parameterised*********************")
let show = function():void
{
    console.log("good afternoon")
}
show()

console.log("*********************anonymous function - non parameterised - with return*********************")
let display = function():string
{
    return "good morning"
}
console.log(display())

console.log("*****Anon parametrised fn****************")
let add = function(a:number, b:number):void{
    let sum:number = a+b;
    console.log("The sum is: " , sum);
}
add(2,5);
console.log("*******Anon parametrised fn with return*************")
let add1 = function(p:number, q:number): number{
    return p + q ;
};
let result1: number = add1(10,20);
console.log(result1);
