import { test, expect } from '@playwright/test';
import { LoginPage } from "../../Pages/LoginPage";

test.describe('Kapruka Login Feature',() =>{
    test('Valid user should login successfully',async ({page})=>
    {
        const loginpage=new LoginPage(page);
         // Step 1: Navigate
        await loginpage.goto();

         // Step 2: Validate page loaded
        await loginpage.isLoaded();

        // Step 3: Login
    await loginpage.login(
      process.env.TEST_EMAIL || 'test@gmail.com',
      process.env.TEST_PASSWORD || 'Admin123');


    });
})

