//conditional statements or Dicision making
// conditional statements are used to execute different block of code based on the condition.
//Types - If, if else, if else if else, switch

//if statements
//Used when we want to execute the code only when the condition is true.
//Syntax
/*
if(condition)
{
   line of codes;
}

*/

console.log("****check whether number is positive****")
let num = 10
if(num > 0)
{
    console.log(num,"is a positive number")
}

console.log("****check whether a person is eligible to vote****")
let age = 18
if(age>=18)
{
    console.log("eligible for vote")
}

console.log("****check username****")
let username = "Admin"
if(username == "Admin")
{
    console.log("Welcome Admin")
}

console.log("****check salary****")
let salary = 54333
if(salary>30000)
{
    console.log("Eligible for loan")
}

console.log("****check even number****")
let a = 4
if(a % 2 == 0)
{
    console.log("Number is even")
}


/*
if-else:
used when we have two possible decisions
if the condition is true - if block 
if the condition is false - else

    syntax

if(condition)
{
 condition is true
}
else
{
   Condition is false 
}
*/

console.log("**********************chech even or odd*******************************")
let num1 = 5
if(num1%2==0)
{
    console.log("Number is even")
}
else
{
    console.log("Number is odd")
}



console.log("**********************check username*******************************")
let uname = "Admin"
if(uname == "Admin")
{
    
console.log("Welcome Admin")
}
else
{
    console.log("invalid username")
}


console.log("**********************check greater number*******************************")

let a1 = 6
let a2 = 9
if(a1>a2)
{
    console.log("a1 is greater")
}
else
{
    console.log("a2 is greater")
}


/*
if-else if-else
is used when we have multiple conditions to be checked.
javascript chwcks each conditions one by one.
when iut finds the first true condition, it executesthat one and skip the rest

Syntax

if(condition)
{
    body 1
}
else if(condition2)
{
    body 2
}
else if(condition3)
{
    body 3
}
else
{
    
}


*/

console.log("**********************check whether number is positive, negetive or zero*******************************")
let x = 0
if(x > 0)
{
    console.log("x is positive")
}
else if(x < 0)
{
    console.log("x is negetive")
}
else
{
    console.log("x is zero")
}

console.log("**********************check which role logged in*******************************")
let role = "Student"
if(role == "Admin")
{
    console.log("Admin logged in")
}
else if(role == "Student")
{
    console.log("Student logged in")
}
else
{
    console.log("Guest logged in")
}


console.log("**********************Check the day type*******************************")
let day1 = "sunday"
if(day1 == "saturday"|| day1 =="sunday")
{
    console.log("Weekend")
}
else if(day1 == "monday"||day1 == "tuesday"||day1 == "wednesday"||day1 == "thursday"||day1 == "friday")
{
    console.log("Weekdays")
}
else
{
    console.log("wrong day")
}

console.log("**********************Largest of two numbers*******************************")
let y = 8
let z = 9
if(x>y)
{
    console.log("y is greater")
}
else if(x==y)
{
    console.log("both are equal")
}
else
{
    console.log("z is greater")
}


//Switch
/*
switch(expression)
{
case value 1:  statement
break
case value 2: statement
break
case value 3: statement
break
default
}

switch is a conditional statement in javascript used to execute one block of code
 from multiple possible cases based on the value of an expression.
*/

console.log("**********************Print day name*******************************")
let day = 8
switch(day)
{
    case 1: console.log("monday")
    break
    case 2: console.log("tuesday")
    break
    case 3: console.log("wednesday")
    break
    case 4: console.log("thursday")
    break
    case 5: console.log("friday")
    break
    default: console.log("Invalid day")
}

console.log("**********************grade program*******************************")
let grade = "A"
switch(grade)
{
    case "A": console.log("Excellent")
    break
    case "B": console.log("Good")
    break
    case "C": console.log("Pass")
    break
    case "D": console.log("Fail")
    break
    default: console.log("Absent")
}

console.log("**********************User role program*******************************")
let user = "Student"
switch(user)
{
    case "Student": console.log("Welcome Student")
    break
    case "Teacher": console.log("Welcome Teacher")
    break
    case "Admin": console.log("Welcome Admin")
    break
    default: console.log("Welcome Guest")

}

//trafic signal 
//menu selection

console.log("**********************Calculator*******************************")
let n1 = 4
let n2 = 7
let operator = "/"
switch(operator)
{
    case "+": console.log(n1 + n2)
    break
    case "-": console.log(n1 - n2)
    break
    case "/": console.log(n1 / n2)
    break
    case "*": console.log(n1 * n2)
    break
    default: console.log("Invalid operator")
}

//HW - Traffic Signal
console.log("**********************Traffic Signal program*******************************")
let signal = "Green"
switch(signal)
{
    case "Red": console.log("Stop vehicle")
    break
    case "Yellow": console.log("Prepare to stop")
    break
    case "Green": console.log("You can go")
    break
    default: console.log("Invalid Signal")
}


//HW - Menu selection
console.log("**********************Menu selection pgm*******************************")
let itemNumber = 4
switch(itemNumber)
{
    case 1: console.log("Pizza")
    break
    case 2: console.log("Sandwich")
    break
    case 3: console.log("Biryani")
    break
    case 4: console.log("pepsi")
    break
    default: console.log("Invalid selection")

}


