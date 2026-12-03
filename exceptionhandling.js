/*
An exception is an unexpected error that occures while a js program is running.

Exception handling - means handling errors that occure while a js program is running so that the program doesnot stop suddenly

Js mainly uses try, catch, finally and throw

try: contains code that may cause error.
syntax

try   
{
        code that may cause an exception
}

catch: Handles the exceptions.

catch(error)
{
    code to handle the exception
}



finally: executes whether an exception occure or not.
syntax:

try
{

}
catch(error)
{

}
finally
{

}

throw: Manually creates or throws an exception.
syntax:

throw new Error("error message")

*/

/*
console.log("********** try - catch**********")

try
{
    display()
}

catch(error)
{
    console.log(error.message)
}

*/
/*
try 
{
    let a = 2+4
    console.log(a)
}

catch(error)
{
    console.log(error.message)
}

*/
/*
try
{
    let name = null
    console.log(name.length)

}
catch(error)
{
    console.log(error.message)
}

*/
console.log("********** try - catch - finally**********")
try
{
    console.log("try block")
}
catch(error)
{
    console.log(error.message)
}
finally
{
    console.log("finally block")
}

/*

try
{
    let name = null
    console.log(name.length)

}
catch(error)
{
    console.log(error.message)
}
finally
{
    console.log("finally block")
}



try
{
    let number = 100
    console.log(number.toUpperCase())
}
catch(error)
{
    console.log(error.message)
}
finally
{
    console.log("always execute")
}
   

try{
let age = 15
if (age<18)
{
    throw new Error("not eligible")
}
console.log("eligible")

}
catch(error)
{
    console.log(error.message)
}
    

try
{
    let number = 5
    if(number<0)
    {
        throw new Error("not valid")
    }
    console.log("valid number")
}
catch(error)
{
    console.log(error.message)
}

 */
/*

try{
let password = "abc5"
if (password.length<6)
{
    throw new Error("password must contain atleast 6 char")
}
console.log("Password is valid")

}
catch(error)
{
    console.log(error.message)
}

*/