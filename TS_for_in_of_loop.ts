//For in loop
// It is used to access the property name(keys) of an object or the index of an array.

//for of loop
//it is used to access the value of a iterable such as array or string.

console.log("*********************for-in loop*********************")
let fruit:string[] = ["apple","orange","grapes"]
for(let index in fruit)
{
    console.log(index)
}

console.log("*********************for-of loop*********************")
let flowers:string[] = ["jasmin","rose","sunflower"]
for(let flower of flowers)
{
    console.log(flower)
}

