
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const directions = [
    'Start at Southbank Centre (Upper Ground). Head towards the bridge ramp. 120m',
    'Cross Waterloo Bridge (Pedestrian Walkway). 350m',
    'Cross the Strand intersection to enter Somerset House. 100m'
];

async function expectDirectionsInOrder(page) {
    const steps = page.locator('#directions-list > li');
    await expect(steps).toHaveCount(3);

    for (const [index, direction] of directions.entries()) {
        await expect(steps.nth(index)).toContainText(direction);
    }
}

async function expectMapToBeUnavailable(page) {
    await expect(page.locator('#map-section')).toBeHidden();
    await expect(page.locator('#map')).toBeHidden();
    await expect(page.locator('#skip-map')).toBeHidden();
    await expect(page.locator('.step-btn')).toHaveCount(0);

    for (let index = 0; index < 6; index += 1) {
        await page.keyboard.press('Tab');
        const focusIsInsideMap = await page.evaluate(() => (
            document.activeElement?.closest('#map-section') !== null
        ));
        expect(focusIsInsideMap).toBe(false);
    }
}

test.describe('Recipe 04: Accessible Directions', () => {

    test('should pass automated accessibility check', async ({ page }) => {
        await page.goto('/recipes/04-directions.html');
        const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
        expect(accessibilityScanResults.violations).toEqual([]);
    });

    test('should display visual map and text directions', async ({ page }) => {
        await page.goto('/recipes/04-directions.html');

        // The initial list is enhanced in place rather than duplicated.
        await expectDirectionsInOrder(page);
        await expect(page.locator('.direction-step')).toHaveCount(3);

        const steps = page.locator('.step-btn');
        await expect(steps).toHaveCount(3);
        await expect(steps.first()).toContainText('Start at Southbank Centre (Upper Ground)');

        // Check map
        await expect(page.locator('#map')).toBeVisible();
    });

    test('should show the full directions when JavaScript is disabled', async ({ browser, baseURL }) => {
        const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
        const page = await context.newPage();

        try {
            await page.goto('/recipes/04-directions.html');
            await expectDirectionsInOrder(page);
            await expectMapToBeUnavailable(page);
        } finally {
            await context.close();
        }
    });

    test('should keep directions available when the Leaflet script is blocked', async ({ page }) => {
        const pageErrors = [];
        page.on('pageerror', (error) => pageErrors.push(error.message));
        await page.route('**/leaflet@1.9.4/dist/leaflet.js', (route) => route.abort());

        await page.goto('/recipes/04-directions.html');

        await expectDirectionsInOrder(page);
        await expectMapToBeUnavailable(page);
        await expect(page.locator('.leaflet-control')).toHaveCount(0);
        expect(pageErrors).toEqual([]);
    });

    test('keyboard navigation should activate steps and update map', async ({ page }) => {
        await page.goto('/recipes/04-directions.html');

        // 1. Tab into first step, accounting for the skip link and navigation
        await page.keyboard.press('Tab'); // Skip map
        const skipLink = page.locator('#skip-map');
        await expect(skipLink).toBeFocused();
        await expect(skipLink).toBeVisible();

        await page.keyboard.press('Tab'); // Nav link
        await page.keyboard.press('Tab'); // First step

        const firstStep = page.locator('.step-btn').nth(0);
        await expect(firstStep).toBeFocused();
        await expect(firstStep).toHaveCSS('outline-style', 'solid');
        await expect(firstStep).toHaveCSS('outline-width', '3px');

        // 2. Activate with Enter
        await page.keyboard.press('Enter');
        await expect(firstStep).toHaveAttribute('aria-current', 'true');

        // 3. Tab to second step
        await page.keyboard.press('Tab');
        const secondStep = page.locator('.step-btn').nth(1);
        await expect(secondStep).toBeFocused();
        await expect(secondStep).toHaveCSS('outline-style', 'solid');

        // 4. Activate second step
        await page.keyboard.press('Enter');
        await expect(secondStep).toHaveAttribute('aria-current', 'true');
        await expect(firstStep).not.toHaveAttribute('aria-current'); // Sync check
    });

});
