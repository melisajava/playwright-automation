import { test } from '@playwright/test';

test('', async ({ page }) => {
    // navigate to https://www.google.com

    await page.goto('https://www.google.com');
    // wait for 3 seconds
    await page.waitForTimeout(3000);

    //let searchBox = await page.$$("//textarea[@class = 'gLFyf']"); // if you wanna use this you need to give await for the elements to load

    let searchBox = page.locator("textarea[name='q']"); // this method is the best method to locate the web element, it already has wait for the element to load

    //await searchBox.type("CYDEO"); it writes one by one

    await searchBox.fill("CYDEO"); // this method will fill the text in the search box

    await page.waitForTimeout(3000);

    await searchBox.press('Enter'); // press enter to search

    await page.waitForTimeout(3000);




});

/*
<textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" aria-owns="Alh6id" autofocus="" title="Search" 
value="" aria-label="Search" placeholder="" aria-autocomplete="both" aria-expanded="false" aria-haspopup="false" 
autocapitalize="off" autocomplete="off" autocorrect="off" id="APjFqb" maxlength="2048" name="q" role="combobox"
 rows="1" spellcheck="false" data-ved="0ahUKEwjRveeAldGPAxXjlmoFHUo2NTwQ39UDCA8"></textarea>
*/

//textarea[@class = 'gLFyf']


