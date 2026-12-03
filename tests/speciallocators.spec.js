/*
Special locators in pR are build-in locator methods such as getByRole(), getByText(), getByLabel() and getByPlaceholder 
that help as locate elements using user facing properties and accessablilty information. They make automation scripts more 
readable and maintainable.
special locators:
1. getByRole()
2. getByText()
3. getByLabel()
4. getByPlaceholder()
5. getByAltText()
6. getByTitle()
7. getByTestId()

*/
import{test,expect} from '@playwright/test'

test('getByRole',async({page})=>{
    //It is a special locator in pR used to locate a web element based on its accessable role.
    //  page.getByRole('role')
    //  page.getByRole('role',{name:'accessable name'})
    const show_message = page.getByRole('button',{name:'Show Message'})

})

test('getByText',async({page})=>{
    // getByText() is a special locator in pR used to locate an element based on the visible text
    // desplayed on the web page
    // page.getByText('text')
    const gettotal = page.getByText('Get Total')

})

test('getByLabel',async({page})=>{
    /*
    getByLabel() is a special locator used to locate form elements such as input field, checkbox
     and radio buttons using their associated label text.

     page.getByLabel('Label text')
    */
     const enter_message = page.getByLabel('Enter Message')

})

test('getByPlaceholder',async({page})=>{
    /*
    getByPlaceholder is a special locater in pR used to locate an input element using its placeholder value.

            page.getByPlaceholder('placeholder value')
    */
   const place_holder = page.getByPlaceholder('Message')
    
})

test('getByAltText',async({page})=>{
    /*
        getByAltText is a special locator in pR used to locate an element using its Alt attribute.

                page.getByAltText('alt text')

    */
   const logo = page.getByAltText('logo')
})

test('getByTitle',async({page})=>{
    /*
       it is a special locator in pR used to locate an element using its title attribute

            page.getByTitle('title attribute')
    
            eg: <button title="close'> show</button>
    */
   const title = page.getByTitle('close')
   
})

test('getByTestId',async({page})=>{
    /*
      its is a special locator in pR used to locate an element using a testId

            page.getByTestId('test-id')

        eg    <button data-testid="login-button">Login</button>
    */
   const testid = page.getByTestId('login-button')
   
   
})
