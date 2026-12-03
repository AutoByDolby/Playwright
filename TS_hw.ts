console.log("********************* sum of numberas from 1 to 10 *********************")

function sum():number
{
    let s:number=0
    for(let i:number =1; i<=10;i++)
    {
        s = s+i
    }
    return s
}
console.log(sum())

console.log("********************* Print even number *********************")
function even():void
{
    for(let i:number = 1; i<=10; i++)
    {
        if(i%2==0)
        {
            console.log(i)
        }
        
    }
}

even()

console.log("********************* Print Odd number *********************")
function odd():void
{
    for(let i:number = 1; i<=10; i++)
    {
        if(i%2!=0)
        {
            console.log(i)
        }
        
    }
}

odd()

console.log("********************* print array element using loop *********************")
let fruits:string[]= ["apple","orange","grape","mango"]
for(let i:number= 0;i<fruits.length; i++)
{
    console.log(fruits[i])
}

console.log("********************* find length of an array *********************")
let friends:string[]= ["Arjun","William","Amal","Sagar"]
console.log(friends.length)

console.log("********************* find first element of  array *********************")
let veg:string[] = ["tomato","cucumber","carrot"]
console.log(veg[0])

console.log("********************* find sum of elements in array *********************")

let num:number[]= [2,7,9,5,6]
let t:number = 0
for(let i:number= 0;i<num.length; i++)
{
    t = t+num[i]

}
console.log(t)

console.log("********************* find even number*********************")
let array1:number[]= [2,7,9,5,6,4]
for(let i:number= 0;i<array1.length; i++)
{
    if(array1[i]%2==0)
    {
        console.log(array1[i])
    }
}

console.log("*********************find whether an element exist*********************")
let array2:any[]= [2,7,"fruits","places","animals"]
function find(element:any):void
{
    if(array2.includes(element))
    {
        console.log("element exist in the array")
    }
    else
    {
        console.log("element not existing")
    }
}

find("fruits")
find(7)
find(8)





