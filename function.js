//  function/method - In javascript, functions are used to create reusable blocks

// Advantages - code reusablity, Avoid code duplication, accept input using parameters, easy to understand and maintain
// Types - non parametrised functions, Parametrised function
/*
non parametrised function
syntax:

function functionName()
{

}

Non parametrised function is a function that does not accept any parameters

*/

function display()
{
    console.log("Hello world")
}

display()

//function - keyword used to create a function
//display - function name
// () - parentheses
// { } - function body
//display() - function call

function sampleProgram()
{
    console.log("Hello world")
}

sampleProgram()
sampleProgram()

console.log("****************** print personal details using non parameterized function**************")

function personalDetails()
{
    console.log("name : Dolby")
    console.log("course : Playwright")
    console.log("institute: Obsqura")
}

personalDetails()


console.log("****************** Add two numbers using function**************")

function addition()
{
    let a = 2
    let b = 5
    console.log("sum is ",a+b)
}

addition()

//HW
//check even or odd 
//find square of a number

console.log("****************** check even or odd using function**************")

//HW - check even or odd 
function evenOrOdd()
{
    let num = 9
    if(num % 2 ==0)
    {
        console.log("Number is even")
    }
    else
    {
        console.log("Number is odd")
    }
}

evenOrOdd()

//HW - find square of a number
console.log("****************** find the square of a number using function**************")

function findSquare()
{
    let num = 3
    console.log("square of the number is ",num*num)
}

findSquare()




// Non parameterized function with return - It can also return a value
/*
function functionName()
{
    return value
}

*/
console.log("****************** sample pgm using Non parameterized function with return **************")
function getName()
{
    let name = "Dolby"
    return name
}

let result = getName()
console.log(result)

console.log("****************** return a greeting message **************")
function greetingMessage()
{
    let msg = "Good day! Welcome to Obsqura"
    return msg
}

let greeting = greetingMessage()
console.log(greeting)

console.log("****************** sun two numbers and return result **************")

function sumCalc()
{
    let a = 3
    let b =6
    let sum = a+b;
    return sum
}

let r =  sumCalc()
console.log(r)

//console.log(sumCalc())    // t5his can be also used

console.log("****************** check number is even or odd using return **************")

function oddEven()
{
    let num = 5
    if(num % 2 ==0) 
    {
        return "Even"
    }
    else
    {
        return "Odd"
    }
}
let re = oddEven()
console.log(re)

/*
Parameterized method - 
A Parameterised function is a function that accept one or more parameters as arguments
parameters are written inside the parentheses

syntax:

function functionName(parameter 1, parameter 2)
{

}
functionName(argument 1, argument 2)



*/

console.log("****************** show name with para  **************")

function show(name)
{

    console.log(name)
}
show("Dolby")

console.log("****************** show name with para  **************")

function add(a1,a2)
{
    sum = a1 + a2
    console.log(sum)
}
add(5,6)

console.log("************************* area of a rectangle  ***********************")

function area(length, breadth)
{
    console.log(length * breadth)
}
area(12,6)

//HW - even or odd using para
//HW - 



/*
Parameterized function with return


syntax: 

function functionName(parameter 1, parameter 2)
{
  return value
}
let result = functionName(argument 1, argument 2)

*/
console.log("************************* return student name - Parameterized function with return  ***********************")

function studentName(name)
{
    return name
}

let s = studentName("John")
console.log(s)

console.log("************************* get and returnm marks Parameterized function with return  ***********************")

function getMarks(mark1,mark2,mark3)
{
    total = mark1+mark2+mark3
    return total
}
console.log(getMarks(4,6,7))

console.log("************************* find the square - Parameterized function with return  ***********************")
function sqre(num1)
{
    let sq = num1 * num1
    return sq
}
console.log(sqre(4))

//HW - Even or Odd using Parameterized function

console.log("************************* odd or even - Parameterized function   ***********************")
function odEv(num1)
{
    if(num1%2 ==0)
    {
        console.log("even")
    }
    else{
        console.log("odd")
    }

}
odEv(3)

//HW - Find largest of two numbers using Parameterized function
console.log("************************* find largest of two - Parameterized function   ***********************")
function largNum(num1,num2)
{
    if(num1>num2)
    {
        console.log("num1 is largest")
    }
    else{
        console.log("num 2 is largest")
    }

}
largNum(3,6)


// HW - Print details of student using Parameterized function
console.log("************************* Details of student - Parameterized function   ***********************")
function stud(name,age,rollNum)
{
    console.log("name : ",name)
    console.log("age : ",age)
    console.log("roll number : ",rollNum)

}
stud("Dolby",28,3)


//HW - Largest of two numbers using Parameterized function with return 

console.log("************************* Largest of two number - Parameterized function with return   ***********************")
function largN(num1,num2)
{
    if(num1>num2)
    {
        return "num1 is largest"
    }
    else{
        return "num 2 is largest"
    }

}
console.log(largN(7,6))


//HW - Multiply three numbers using Parameterized function with return 
console.log("************************* Multiply 3 numbers - Parameterized function with return   ***********************")
function multiThree(num1,num2,num3)
{
   multiply = num1*num2*num3
   return multiply

}
console.log(multiThree(2,3,4))
