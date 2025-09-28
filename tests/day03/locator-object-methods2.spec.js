import { test } from '@playwright/test';

test.describe('Test Group', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://practice.cydeo.com/");
    });

    test('innerText(): retrieves visible text of the element', async ({ page }) => {

        let headerElement = page.locator("//span[@class='h1y']");
        let actualText = await headerElement.innerText();
        console.log(actualText);

    });

    test('inputValue(): only works with <input>, <textarea>, <select>, retrieves the input value', async ({ page }) => {
    
        let inputsLink = page.getByText('Inputs');
        await inputsLink.click();
        let inputBox = page.locator("//input[@type='number']");

        await page.waitForTimeout(3000);

        inputBox.fill("123");

        await page. waitForTimeout(3000);

        let actualInput = await inputBox.inputValue();
        console.log(actualInput);


    });

    test('getAttribute(): retrieves the value of a specific attribute of the element', async ({ page }) => {
        
        let abtestingLink = page.locator("text='A/B Testing'");
        let hrefLink = await abtestingLink.getAttribute("href");
        console.log(hrefLink);



    });

});