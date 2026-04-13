import { test } from "@playwright/test";
import { Uploadpage } from "Pages/UploadPage";

test.describe('file upload feature',() =>{
    test('User should upload file successfully',async({page})=>{
    
        const upload=new Uploadpage(page);
        await upload.goto()
        await upload.isLoaded();
        await upload.fileUpload('sample.pdf');
        await upload.verifyUpload('sample.pdf');


    })

    

})
