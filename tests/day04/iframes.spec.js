import {test, expect} from '@playwright/test';

test('iframes test', async ({page}) => {
 await page.goto("https://practice.cydeo.com/iframe");

    let myFrame = page.frameLocator("//iframe[@id='mce_0_ifr']");

    let elementInsideTheFrame = myFrame.locator("//body[@id='tinymce']");

    //await page.waitForTimeout(3000);

    await elementInsideTheFrame.clear();
    //await elementInsideTheFrame.press('Control+A', "Backspace");

    // await page.waitForTimeout(3000);

    await elementInsideTheFrame.fill("I love programming");

    //await page.waitForTimeout(3000);

    await expect(elementInsideTheFrame).toContainText("I love programming");

    




});