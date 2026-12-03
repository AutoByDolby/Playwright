//Using Array <type>
let num1:Array<number> = [5,7,9,3]

let a:Array<string> = ["name","age","place"]

console.log(num1)
console.log(a)

// Using type[] - most common
let b:number[]=[2,4,6,8]
console.log(b)

let c:string[] = ["Dolby","Don"]
console.log(c)

//Array with multiple types. (union types)
let value:(string|number)[]=[1,2,4,"Dolby","Don"]
console.log(value)

let x:(string|number|boolean)[]=[1,8,7,"place","age",true]
console.log(x)

//array methods

//Push
let fruit:string[]=["apple","orange"]
fruit.push("grapes")
console.log(fruit)

//Pop
let fruit1:string[]=["apple","orange","grape"]
fruit1.pop()
console.log(fruit1)

//unshift
let fruit2:string[]=["apple","orange","grape"]
fruit2.unshift("mango")
console.log(fruit2)

//shift
let fruit3:string[]=["apple","orange","grape"]
fruit3.shift()
console.log(fruit3)



