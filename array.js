/*
Array
An array is a collection of multiple values stored in a single variable.

let a = "apple"
let b = "mango"
let c = "grape"

let fruits = ["apple", "mango", "grape"]

There are two common ways to declare an array in javascript

1. Using array literal []

syntax:
let arrayname = [value 1, value 2, value 3]
*/
 let fruits = ["apple", "mango", "grape"]
console.log(fruits)

//2. Using array constructor
let fruits1 = new Array("apple","orange","banana")
console.log(fruits1)

//Types of array
// In javascript, arrays are generally classified based on the type of value they contain.

//1. Homogeneous array: An array containing values of the same datatype.
let num = [2,4,6,8]
console.log(num)

//2. Heterogeneous array : An array containing values of different datatypes
let data = ["dolby",65, true, 3.78]
console.log(data)

//Array Methods

//push
console.log("********************* Push *********************")
//adds an element at the end
let fruit2 = ["apple","banana"]
fruit2.push("Orange")
console.log(fruit2)

//pop
console.log("********************* pop *********************")
//removes the last element
let fruit3 = ["apple","banana","orange"]
fruit3.pop()
console.log(fruit3)

//unshift
console.log("********************* unshift *********************")
// adds an element at the begining
let fruit4 = ["banana","Orange"]
fruit4.unshift("grape")
console.log(fruit4)

//shift
console.log("********************* shift *********************")
// removes the first element
let fruit5 = ["apple","banana","Orange"]
fruit5.shift()
console.log(fruit5)

//includes
console.log("********************* includes *********************")
// checks whether a value exist.
let fruit6 = ["apple","banana","Orange"]
console.log(fruit6.includes("Orange"))   //case sensitive

//indexof
console.log("********************* indexof *********************")
//returns the index of an element
let fruit7 = ["apple","banana","Orange"]
console.log(fruit7.indexOf("banana"))

//slice
console.log("********************* slice *********************")
//extracts path of the array without modifing the original array
let fruit8 = ["apple","banana","Orange","Mango"]
let r = fruit8.slice(1,3)
console.log(r) 

//splice
console.log("********************* splice *********************")
//used to add/remove/replace elements
let fruit9 = ["apple","banana","Orange","Mango"]
fruit9.splice(1,1)    //(starting index 1 , remove 1 element)
console.log(fruit9)
//remove multiple elements
let fruit10 = ["apple","banana","Orange","Mango"]
fruit10.splice(1,2)
console.log(fruit10)
//add an element using splice
let fruit11 = ["apple","orange"]
fruit11.splice(1,0,"banana")
console.log(fruit11)
//add multiple elements
let fruit12 = ["apple","mango"]
fruit12.splice(1,0,"banana","orange")
console.log(fruit12)
//replace single element
let fruit13 = ["apple","banana","orange"]
fruit13.splice(1,1,"Mango")
console.log(fruit13)
//replace multiple element
let fruit14 = ["apple","banana","orange","mango"]
fruit14.splice(1,2,"grape","pineapple")
console.log(fruit14)

