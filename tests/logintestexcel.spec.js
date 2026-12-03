import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import { getData } from "../utils/excelreader";

const credential = getData();

test('login page test', async ({page}) => {
  for(const data of credential) {
    const loginPage = new LoginPage(page);
    await loginPage.openApplication();
    await loginPage.login(data.username, data.password);
    //await loginPage.login('standard_user','secret_sauce');
    await page.waitForTimeout(2000)

}
})