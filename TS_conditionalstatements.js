"use strict";
console.log("**************************** if *******************************");
let age = 20;
if (age >= 18) {
    console.log("eligible to vote");
}
console.log("**************************** if else*******************************");
let age1 = 6;
if (age1 >= 18) {
    console.log("eligible to vote");
}
else {
    console.log("not eligible");
}
console.log("**************************** if else if else*******************************");
let x = 5;
let y = 9;
if (x > y) {
    console.log("x is greater");
}
else if (x == y) {
    console.log("both are equal");
}
else {
    console.log("y is greater");
}
console.log("**************************** switch*******************************");
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("invalid data");
        break;
}
