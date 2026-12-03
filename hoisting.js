/*
Hoisting:
Hoisting is javascript behaviour where declarations are proccessed before execution of there scope.
var is inititialized to undefined, let and const remain inaccessable in the temporal dead zone,
 and function declaration can be called before they appear on the call
*/

console.log("***************** var - hoisting ***************")

console.log(a)
var a = "hello"
console.log(a)
/*
console.log("***************** let - Hoisting ***************")
console.log(b)
let b = "Happy"
console.log(b)


*/

console.log("***************** const - Hoisting ***************")
console.log(c)
let c = "Sad"
console.log(c)


