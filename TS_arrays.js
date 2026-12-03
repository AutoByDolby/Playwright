"use strict";
//Using Array <type>
let num1 = [5, 7, 9, 3];
let a = ["name", "age", "place"];
console.log(num1);
console.log(a);
// Using type[] - most common
let b = [2, 4, 6, 8];
console.log(b);
let c = ["Dolby", "Don"];
console.log(c);
//Array with multiple types. (union types)
let value = [1, 2, 4, "Dolby", "Don"];
console.log(value);
let x = [1, 8, 7, "place", "age", true];
console.log(x);
//array methods
//Push
let fruit = ["apple", "orange"];
fruit.push("grapes");
console.log(fruit);
//Pop
let fruit1 = ["apple", "orange", "grape"];
fruit1.pop();
console.log(fruit1);
//unshift
let fruit2 = ["apple", "orange", "grape"];
fruit2.unshift("mango");
console.log(fruit2);
//shift
let fruit3 = ["apple", "orange", "grape"];
fruit3.shift();
console.log(fruit3);
