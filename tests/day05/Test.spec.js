import { test, expect } from '@playwright/test';

test('Verify all links under ul tag are displayed and enabled', async ({ page }) => {
    // Step 1: Open Chrome browser (handled by Playwright)
    // Step 2: Navigate to the page
    await page.goto('https://practice.cydeo.com/');

    // Step 3: URL should contain "practice.cydeo"
    await expect(page).toHaveURL(/.*practice.cydeo.*/);

    // Step 4: The title should be "Practice"
    await expect(page).toHaveTitle('Practice');

    // Step 5: All links under the ul tag should be visible and enabled
    const links = page.locator("//li[@class='list-group-item']/a");
    const count = await links.count();

    for (let i = 0; i < count; i++) {
        const link = links.nth(i);
        await expect(link).toBeVisible();
        await expect(link).toBeEnabled();
    }
});
