/*
Closure:
A closure is a function that remembers variable from its outer function after the outer function has finished the execution.
*/

function outer()
{
    let name = "Dolby"
    function inner()
    {
        console.log(name)
    }
    return inner
}

const x = outer()
x()