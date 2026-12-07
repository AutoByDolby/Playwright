const {test,expect} = require("@playwright/test");

test("@api Get request - fetch users",async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/users")
    expect(response.ok()).toBeTruthy()
    const body = await response.json()
    expect(body.length).toBeGreaterThan(0)
    console.log(body[0].name)
    expect(body[0].name).toBe("Leanne Graham")

})

test("@api POST request - create user",async({request})=>{
    const response = await request.post("https://jsonplaceholder.typicode.com/users",{
        data:{
            "name":"Dolby",
            "username":"dolbyuser",
            "email":"dolby@gmail.com"
        }
    })
    expect(response.status()).toBe(201)
    const response_body = await response.json()
    console.log(response_body.name)
    expect(response_body.name).toBe("Dolby")
})