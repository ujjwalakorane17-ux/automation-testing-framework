import { test,expect } from "@playwright/test";
import { SameDayDeliveryPage } from "../../Pages/SameDayDeliveryPage";


test.describe('Dynamic Table Conents',()=>{

test('Print the Dynamic table products', async({page})=>{

const products=new SameDayDeliveryPage(page);

products.goto();
products.isLoaded();


//Print all the products in the table
products.printTable();
products.validateProductPrice('Marble Butter Cake','3010');


});

})