"use strict";
/*
An anonymous function in typescript is a function without a function name. it is usually assigned to a variable.

*/
console.log("*********************anonymous function - non parameterised*********************");
let show = function () {
    console.log("good afternoon");
};
show();
console.log("*********************anonymous function - non parameterised - with return*********************");
let display = function () {
    return "good morning";
};
console.log(display());
