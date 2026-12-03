// Jumping statements are statements that change the normal flow of execution in a program
// 3 types - break, continue and return

//break - break is used to immediatly stop a loop or a switch statement

console.log("*************************** print numbers from 1 to 5 using break  ***************************")
for(let i=1; i<=5; i++)
{
    if(i==3)
    {
        break
    }
    console.log(i)
}



//continue - continue is used to skip the current iteration and move to the next iteration

console.log("*************************** print numbers from 1 to 5 using continue  ***************************")
for(let i=1; i<=5; i++)
{
    if(i==3)
    {
        continue
    }
    console.log(i)
}

// return - return is used mainly inside a function to return a value and stop execution of that program.
