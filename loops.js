//Loops
/*

A loop in Javascrip is a control structure that repetedly executes -
a block of code as long as a specified condition is satisfied.

Types:
for loop
while loop
do while

for loop:
for(initialization; condition; increment/decrement)
{

}
*/
console.log("*************************** print Hello world ***************************")
for(let i=1; i<=10; i++)
{
    console.log("Hello World")
}

console.log("*************************** print 1 to 10 ***************************")
for(let i=1; i<=10; i++)
{
    console.log(i)
}

console.log("*************************** print 25 to 35 ***************************")
for(let i=25; i<=35; i++)
{
    console.log(i)
}

console.log("*************************** print even numbers from 1 to 10 ***************************")
for(let i=1; i<=10; i++)
{
    if(i%2==0)
    {
        console.log(i)
    }
}

//HW - sum of 1 to 10
console.log("*************************** print sum of 1 to 10 ***************************")
let j = 0
for(let i=1; i<=10; i++)
{
    j=j+i
    //console.log(j)
}
console.log(j)

//HW - sum of even numbers from 1 to 10
console.log("*************************** print sum of even numbers from 1 to 10 ***************************")
let k = 0
for(let i=1; i<=10; i++)
{
    if(i%2==0)
    {
        k=k+i
    }
}
console.log(k)

// While Loop

/*

While(condition)
{
    code
}


*/

console.log("*************************** print numbers from 1 to 5 using while**********")
let a = 1
while(a<=5)
{
    console.log(a)
    a++
}

// do while
/*

do
{
    code
}
while(condition)

*/

console.log("*************************** print numbers from 1 to 5 using do while ***************************")
let b = 1
do
{
 console.log(b)
 b++
}
while(b<=5)


//Feature                     For                      while                        do while
//condition check           before execution        before execution           after execution
// minimum execution         0 times                 0 times                     1 time
//initialization            inside the loop         before the loop             before the loop
//increment                inside the loop          inside loop body             inside loop body
//                           declaration    