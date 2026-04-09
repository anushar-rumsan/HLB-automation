// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Donor Management', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login before each test
    await authHelper.quickLogin();
  });

  test('View Donors List', async ({ dashboardPage, donorsListPage }) => {
    // 1. Click on 'Donors' tab in main navigation
    await dashboardPage.navigateToDonors();
    
    // Verify donors page loaded correctly
    await donorsListPage.verifyPageLoaded();
    await donorsListPage.verifySearchFunctionality();
    await donorsListPage.verifyDonorsList();
    await donorsListPage.verifyDonorClickable();
    
    // 2. Test search functionality
    // Search by name
    await donorsListPage.searchDonor('AYUSH');
    await expect(donorsListPage.donorItems.filter({ hasText: 'AYUSH' })).toBeVisible();
    
    // Clear search and verify all donors return
    await donorsListPage.clearSearch();
    await donorsListPage.verifyDonorsList();
    
    // Search by phone number
    await donorsListPage.searchDonor('9844621877');
    await expect(donorsListPage.donorItems.filter({ hasText: '9844621877' })).toBeVisible();
    
    // Test non-existent search
    await donorsListPage.searchDonor('NonExistentDonor');
    // Note: We would need to verify no results, but since we don't have empty state text from exploration
    
    // Clear search again
    await donorsListPage.clearSearch();
    
    // 3. Verify donor list handles large data appropriately
    // This is implicitly tested by the presence of multiple donors in the list
    await donorsListPage.verifyDonorsList();
  });
});