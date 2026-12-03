/*
scopechain:
scopechain is the mechanism used by js to resolve variables.
When js cannot find a variable in the current scope, it searches the parent scope and continues towards the global scope until the variable is found.

*/
let name = "mathew"
function outer()
    {
        let age = 28
        function inner()
        {
            let city = "Bangalore"
            console.log(name)
            console.log(age)
            console.log(city)
        }
        inner()

    }

outer()
