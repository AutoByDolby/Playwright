"use strict";
console.log("**************************** non parameterised function*******************************");
function display() {
    console.log("good morning");
}
display();
console.log("**************************** non parameterised function with return*******************************");
function show() {
    return "Hello";
}
console.log(show());
function show1() {
    return "Hai";
}
let sh = show1();
console.log(sh);
console.log("****************************  parameterised function*******************************");
function greet(name) {
    console.log(name);
}
greet("John");
console.log("****************************  parameterised function with return*******************************");
function add(a, b) {
    return a + b;
}
console.log(add(2, 4));
function vote(age) {
    if (age >= 18) {
        return "eligible to vote";
    }
    else {
        return "not eligible to vote";
    }
}
console.log(vote(12));
