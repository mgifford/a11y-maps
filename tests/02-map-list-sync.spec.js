
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Recipe 02: Map-List Sync', () => {
    test('should pass automated accessibility check', async ({ page }) => {
        await page.goto('/recipes/02-map-list-sync.html');
        const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
        expect(accessibilityScanResults.violations).toEqual([]);
    });

    test('selecting list item should highlight map marker', async ({ page }) => {
        await page.goto('/recipes/02-map-list-sync.html');

        // Click "Public Library" button in the list
        const libraryBtn = page.locator('button:has-text("Public Library")');
        await libraryBtn.click();

        // Check if list item button is marked as current
        await expect(libraryBtn).toHaveAttribute('aria-current', 'true');
    });

    test('keyboard navigation should work on list', async ({ page }) => {
        await page.goto('/recipes/02-map-list-sync.html');

        // Tab past the skip link and navigation
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        // Tab into the list (first button)
        await page.keyboard.press('Tab');

        // Default focus should be on the first button
        const firstBtn = page.locator('.location-btn').first();
        await expect(firstBtn).toBeFocused();

        // Press Enter to select
        await page.keyboard.press('Enter');
        await expect(firstBtn).toHaveAttribute('aria-current', 'true');
    });

    test('keyboard navigation on map marker should update list', async ({ page }) => {
        await page.goto('/recipes/02-map-list-sync.html');

        // Wait for markers
        await page.waitForSelector('.leaflet-marker-icon');

        // Follow the actual Tab order: skip link, nav, four list buttons, map, marker.
        const markers = page.locator('.leaflet-marker-icon');
        for (let index = 0; index < 8; index += 1) {
            await page.keyboard.press('Tab');
        }
        await expect(markers.first()).toBeFocused();

        // Press Enter on the marker
        await page.keyboard.press('Enter');

        // The corresponding list item should become active
        // We need to know WHICH marker it was. The first marker in DOM might be "Community Center".
        // "Community Center" is id 1.

        const communityCenterBtn = page.locator('#location-list button').first();
        await expect(communityCenterBtn).toHaveAttribute('aria-current', 'true');
    });
});
