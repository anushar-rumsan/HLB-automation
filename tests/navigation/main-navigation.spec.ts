// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Navigation and User Experience', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login before each test
    await authHelper.quickLogin();
  });

  test('Main Navigation Flow', async ({ page, dashboardPage }) => {
    // Verify initial state - Home tab should be active
    await dashboardPage.verifyPageLoaded();
    await dashboardPage.verifyMainNavigation();
    
    // 1. Test navigation between all main tabs
    
    // Navigate to Events
    await dashboardPage.navigateToEvents();
    await expect(page).toHaveURL(/.*tabs\/events/);
    // Verify via bottom-bar <a> tab links which reliably carry aria-selected
    await expect(page.locator('a[href="/tabs/events"]')).toHaveAttribute('aria-selected', 'true');
    
    // Navigate to Organization
    await dashboardPage.navigateToOrganizations();
    await expect(page).toHaveURL(/.*tabs\/organizations/);
    await expect(page.locator('a[href="/tabs/organizations"]')).toHaveAttribute('aria-selected', 'true');
    
    // Navigate to Donors
    await dashboardPage.navigateToDonors();
    await expect(page).toHaveURL(/.*tabs\/donors/);
    await expect(page.locator('a[href="/tabs/donors"]')).toHaveAttribute('aria-selected', 'true');
    
    // Navigate to Organizer
    await dashboardPage.navigateToOrganizers();
    await expect(page).toHaveURL(/.*tabs\/organizers/);
    await expect(page.locator('a[href="/tabs/organizers"]')).toHaveAttribute('aria-selected', 'true');
    
    // Navigate back to Home
    await dashboardPage.navigateToHome();
    await expect(page).toHaveURL(/.*tabs\/home/);
    await expect(page.locator('a[href="/tabs/home"]')).toHaveAttribute('aria-selected', 'true');
    
    // 2. Use browser back and forward buttons while navigating
    
    // Navigate to events, then use browser back
    await dashboardPage.navigateToEvents();
    await page.goBack();
    await expect(page).toHaveURL(/.*tabs\/home/);
    
    // Use browser forward
    await page.goForward();
    await expect(page).toHaveURL(/.*tabs\/events/);
    
    // Navigate through multiple tabs and test browser navigation
    await dashboardPage.navigateToDonors();
    await dashboardPage.navigateToOrganizations();
    
    // Go back twice
    await page.goBack();
    await expect(page).toHaveURL(/.*tabs\/donors/);
    await page.goBack();
    await expect(page).toHaveURL(/.*tabs\/events/);
    
    // Verify no broken states occur
    await dashboardPage.verifyMainNavigation();
  });
});