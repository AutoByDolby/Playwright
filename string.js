// string is a primitive datatype used to store text of sequence of char

let name = "Dolby";
let a = 'Hello'

console.log(name)
console.log(name,a)

// toUpperCase - converts string to upper case
let me = "dOlBy V"
console.log(me.toUpperCase())

//toLowerCase - converts string to lower case
console.log(me.toLowerCase())

//charAt - returns the charactor at a particular index
console.log(me.charAt(0))

//indexof - Find position of a charactor or string
console.log(me.indexOf("V"))

//includes - search whether string contain particular text
console.log(me.includes('V'))

//replace - replaces a part of the string
console.log(me.replace('v','u'))
console.log(me.replace('V','U'))

//trim - removes space from the begining and end

let value = " Australia "
console.log(value.trim())